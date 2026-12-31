const uploadIcon='<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 16a4.5 4.5 0 0 1-.5-8.9A7.2 7.2 0 0 1 18.3 8a4 4 0 0 1 .7 8M12 21V10m-4 4 4-4 4 4"/></svg>'
let generation=null
const creating=()=>!st.plans.length||page==='new'
function builderHeader(){
 const dark=document.documentElement.dataset.theme==='dark'
 return '<div class="wrap head"><div class="brand"><img src="mark.svg" width="36" alt="">Daybook</div><div class="headActions">'+
 practiceButton()+(st.plans.length?B('page','My plans','home','btn sm'):B('help',I('info',16)+'How it works','','link help'))+
 ic('theme',dark?'sun':'moon',dark?'Light mode':'Dark mode','','icon',20)+ic('settings','gear','Settings','','icon',20)+'</div></div>'
}
function builder(){
 return '<div class="builder card"><section class="hero"><div class="heroInner"><h1>Build your study roadmap</h1><p>From your syllabus to a day-by-day plan.</p>'+(!st.plans.length?B('demo',I('play',16)+'Explore a sample plan','','btn glass demoLink'):'')+'</div></section>'+
 '<form id="builderForm"><div class="inputs"><div class="lookup"><label for="examEntry">Exam name</label><div class="combo">'+I('search',19)+'<input id="examEntry" autocomplete="off" role="combobox" aria-controls="matches" aria-autocomplete="list" aria-expanded="false" required maxlength="100" placeholder="Search '+examsList.length+' exams or type your own">'+ic('showExams','down','Browse exam names')+'</div><div id="matches" role="listbox" hidden></div></div>'+
 '<label>Exam date<input type="date" id="examDay" min="'+add(now,1)+'" max="'+add(now,3652)+'" required></label></div>'+
 '<div class="examples"><span>Try</span>'+['UPSC CSE','NEET UG','SSC CGL','GATE','CAT','AMUEEE'].map((n,i)=>B('selectExam',n,i?n:'UPSC Civil Services Examination (CSE)','chip')).join('')+'</div>'+
 '<div class="syllLabel">'+row('<strong>Your syllabus</strong>','<div class="segments">'+B('source',I('save',15)+'Upload file','upload','seg selected')+B('source',I('note',15)+'Paste text','paste','seg')+'</div>')+'</div>'+
 '<div id="uploadArea"><input type="file" id="syllabusFile" hidden accept=".pdf,.txt,.md,.docx,.csv,.png,.jpg,.jpeg,.webp">'+B('browse','<span class="cloud">'+uploadIcon+'</span><span><strong>Choose a file</strong> or drag and drop here</span><small>PDF, DOCX, TXT, CSV or image · Up to 20 MB</small>','','drop')+'</div>'+
 '<div id="reading" role="status" hidden></div>'+
 '<div id="extract" hidden><div class="fileData" id="fileLabel"></div><label for="raw" id="editorLabel">Check the extracted topics</label><textarea id="raw" rows="6" maxlength="300000" placeholder="Economics: Demand, Supply, Elasticity&#10;English: Grammar, Comprehension&#10;&#10;Or paste a chapter list, one topic per line."></textarea><div id="parseStats" aria-live="polite" class="hint"></div></div>'+
 '<details id="options"><summary>'+I('gear',18)+'<b>Study preferences</b><span id="defaults"></span>'+I('down',17)+'</summary><div class="preferences">'+
 pair(select('passes','Syllabus passes',[[0,'Automatic · up to 2'],[1,'1 · Learn'],[2,'2 · Learn & revise'],[3,'3 · Add practice'],[4,'4 · Add recall']],0),select('buffer','Clear days before exam',[['auto','Automatic · up to 5'],...[0,1,2,3,4,5,6,7,10,14].map(n=>[n,n+' days'])],'auto'))+
 (st.plans.length?text('Study time is shared across exams. Edit your week under Availability.'):pair(num('weekday','Minutes per weekday',st.week[0],0,900,5),num('weekend','Minutes per weekend day',st.week[6],0,900,5)))+
 cb('reviews','Add short practice on spare study days',true)+(!st.plans.length&&!st.blocks.length?cb('campus','Include a campus routine',false)+text('Adds weekday classes, meals, gym and one hour each for programming and semester revision. Edit all times under Tools.'):'')+'</div></details>'+
 '<p id="buildError" role="alert" class="err"></p><div id="previewText" class="hint"></div>'+
 '<div class="buildFoot"><span>'+I('check',17)+'Your syllabus stays on this device</span><button id="generate" class="btn primary" type="submit">'+I('map')+'Generate roadmap</button></div></form></div>'
}
function toSubjects(groups){
 return groups.map((g,i)=>makeSubject(g.name,i,g.topics))
}
function autoSet(s,x,n,passes,buffer){
 const dayCount=gap(now,x.exam)
 ensure(dayCount>0,'Choose a future exam date.')
 x.buffer=buffer==='auto'?Math.min(5,Math.floor(dayCount/6)):+buffer
 ensure(dayCount>x.buffer,'Choose fewer clear days or a later exam date.')
 const a=allocate(s,now)
 let free=0,max=0
 for(let d=now;d<=cutoff(x);d=add(d,1)){
  const v=a.get(d)
  free+=v.left
  for(const [l,r] of v.f)max=Math.max(max,Math.min(v.left,r-l))
 }
 x.passes=passes||(dayCount-x.buffer>1&&free>=n*40?2:1)
 const multiplier=sum([1,.6,.8,.45].slice(0,x.passes))
 let duration=Math.max(10,Math.min(60,Math.floor(max/5)*5,Math.floor(free*.8/(n*multiplier*5))*5))
 for(const sub of x.subjects)for(const t of sub.topics)t.min=duration
 return duration
}
function startBuilder(){
 if(generation)generation.abort()
 const form=$('builderForm'),el=form.elements,entry=$('examEntry'),box=$('matches'),raw=$('raw'),field=$('syllabusFile'),drop=form.querySelector('.drop'),exam=$('examDay')
 let mode='upload',fileName='',loading=false,rows=[],index=-1,previousRaw='',previousCSV=false,timerUpdate
 function error(s){$('buildError').textContent=s}
 function closeList(){box.hidden=true;entry.setAttribute('aria-expanded','false');entry.removeAttribute('aria-activedescendant');index=-1}
 function highlight(i){
  index=i
  const opts=box.querySelectorAll('button')
  opts.forEach((b,j)=>b.setAttribute('aria-selected',j===i?'true':'false'))
  if(i>=0){entry.setAttribute('aria-activedescendant','choice'+i);opts[i]?.scrollIntoView({block:'nearest'})}
 }
 function suggest(){
  rows=lookup(entry.value)
  if(entry.value.trim()&&!rows.some(x=>x.name.toLowerCase()===entry.value.trim().toLowerCase()))rows.push({name:entry.value.trim(),group:'Use my own exam name'})
  box.innerHTML=rows.map((x,i)=>'<button type="button" role="option" id="choice'+i+'" data-index="'+i+'"><b>'+E(x.name)+'</b><small>'+E(x.group)+'</small></button>').join('')
  box.hidden=false;entry.setAttribute('aria-expanded','true');box.scrollTop=0;index=-1
 }
 function pick(v){entry.value=v;closeList();error('')}
 entry.oninput=suggest;entry.onfocus=suggest;entry.onclick=suggest
 entry.onkeydown=ev=>{
  if(ev.key==='Escape')closeList()
  if(['ArrowDown','ArrowUp'].includes(ev.key)){ev.preventDefault();if(box.hidden)suggest();highlight(Math.max(0,Math.min(rows.length-1,index+(ev.key==='ArrowDown'?1:-1))))}
  if(ev.key==='Enter'&&!box.hidden){ev.preventDefault();if(index>=0)pick(rows[index].name);else closeList();exam.focus()}
 }
 box.onclick=ev=>{let opt=ev.target.closest('button');if(opt)pick(rows[+opt.dataset.index].name)}
 form.onfocusout=ev=>{if(!ev.relatedTarget?.closest('.lookup')&&!ev.target.closest('#matches'))closeList()}
 form.querySelector('.lookup').onfocusout=ev=>{if(ev.relatedTarget&&!ev.relatedTarget.closest('.lookup'))closeList()}
 document.onpointerdown=ev=>{if(!ev.target.closest('.lookup'))closeList()}
 function proposeRoadmap(groups){
   const x=makePlan(entry.value.trim(),now);x.exam=exam.value;x.subjects=toSubjects(groups);x.reviews=el.reviews.checked
   const budget=week();ensure(sum(budget)>0,'Set some available time in Study preferences.')
   const n=sum(groups.map(g=>g.topics.length))
   const setup=setupWeek(budget)
   const m=autoSet(setup,x,n,+el.passes.value,el.buffer.value)
   const proposed={...setup,plans:[...st.plans,x]}
   if(n<500&&n*x.passes*10<sum(budget)*(gap(now,x.exam)+7)/7){
    for(let k=m;k>10;k-=5){
     const result=allocate(proposed,now)
     if(!result.byPlan[x.id].missing.length)break
     for(const s of x.subjects)for(const t of s.topics)t.min=k-5
    }
   }
   return {x,n,setup,proposed}
 }
 function update(){
  let defaults=el.passes.value==='0'?'Automatic passes':el.passes.value+' passes'
  $('defaults').textContent=defaults+' · '+(el.buffer.value==='auto'?'Up to 5':el.buffer.value)+' clear days'
  $('previewText').textContent='';$('parseStats').textContent=''
  if(!raw.value.trim())return
  try{
   const groups=outline.parse(raw.value,previousCSV),n=sum(groups.map(g=>g.topics.length))
   $('parseStats').textContent=groups.length+' sections · '+n+' topics · Edit the list above to correct any issues.'
   if(valid(exam.value)&&exam.value>now){
    if(n>=500||gap(now,exam.value)>740){
     const x=makePlan('',now);x.exam=exam.value
     const m=autoSet(setupWeek(week()),x,n,+el.passes.value,el.buffer.value)
     $('previewText').textContent='Plan through '+fmt(cutoff(x))+' · '+x.passes+(x.passes===1?' pass':' passes')+' · '+m+' min per first pass topic'
     return
    }
    const {x,proposed}=proposeRoadmap(groups)
    const q=allocate(proposed,now),result=q.byPlan[x.id],first=result.placed[0]
    const times=Array.from({length:Math.min(7,gap(now,x.exam))},(_,i)=>{
     const d=add(now,i),rows=q.get(d).rows.filter(t=>t.pid===x.id)
     return {d,min:sum(rows.map(r=>r.min))}
    })
    const peak=Math.max(1,...times.map(t=>t.min))
    $('previewText').innerHTML='<div class="forecastWeek">'+row('<b>First week preview</b>','<span>'+x.passes+(x.passes===1?' pass':' passes')+' · '+x.buffer+' clear days</span>')+
    '<div class="miniForecast">'+times.map(t=>'<div title="'+fmt(t.d)+'"><small>'+hrs(t.min)+'</small><span style="height:'+Math.max(3,Math.round(t.min*34/peak))+'px"></span><small>'+weekdays[wd(t.d)]+'</small></div>').join('')+'</div>'+
    (first?'<b>Start '+short(first.day)+' · '+E(first.name)+'</b><br>':'')+'Study through '+fmt(cutoff(x))+' · '+x.subjects[0].topics[0].min+' min per first pass topic'+
    (q.missing.length?'<p class="red">'+q.missing.length+' sessions across your plans won’t fit. Try more minutes or fewer passes.</p>':'')+'</div>'
   }
  }catch(e){$('parseStats').textContent=e.message}
 }
 function setupWeek(budget){const state={...st,week:budget};return el.campus?.checked?Life.addPreset(state):state}
 function week(){return el.weekday?st.week.map((v,i)=>i<5?+el.weekday.value:+el.weekend.value):st.week}
 function source(v){
  mode=v
  form.querySelectorAll('.seg').forEach(b=>{b.classList.toggle('selected',b.dataset.v===mode);b.setAttribute('aria-pressed',String(b.dataset.v===mode))})
  $('uploadArea').hidden=mode!=='upload'||!!fileName||loading
  $('extract').hidden=loading||mode==='upload'&&!fileName
  $('editorLabel').textContent=mode==='upload'?'Review your extracted syllabus':'Paste or type your syllabus'
  $('fileLabel').hidden=mode!=='upload'||!fileName
  if(mode==='paste'&&!loading)raw.focus()
 }
 function stop(){
  generation?.abort();loading=false;field.value='';$('reading').hidden=true;$('generate').disabled=false
 }
 async function read(f){
  if(!f)return
  stop();generation=new AbortController()
  const signal=generation.signal
  loading=true;error('');source('upload');$('generate').disabled=true;$('reading').hidden=false
  const msg=s=>{if(!signal.aborted)$('reading').innerHTML=row('<span>'+E(s)+'</span>',link('abortRead','Cancel'))}
  try{
   const got=await documentReader.open(f,msg,signal)
   if(signal.aborted)return
   let groups=outline.parse(got.text,got.csv)
   raw.value=outline.asText(groups);previousRaw=got.text;previousCSV=false
   fileName=f.name
   $('fileLabel').innerHTML=row(group(I('book'),'<b>'+E(f.name)+'</b>'),group(link('browse','Replace'),link('clearFile','Remove')))+text((got.usedOCR?'English text recognition was used. Check spelling carefully. ':'')+'Check that all sections were read. '+link('original','Show original text'))
  }catch(err){
   if(signal.aborted)return
   const m=err.name==='PasswordException'?'Use an unlocked PDF.':err.message
   error((m||'Unable to read file.')+' Try a different file or paste the syllabus.')
  }finally{
   if(!signal.aborted){stop();source('upload');update()}
  }
 }
 field.onchange=()=>read(field.files[0])
 for(const k of ['dragover','dragenter'])drop['on'+k]=ev=>{ev.preventDefault();drop.classList.add('over')}
 drop.ondragleave=()=>drop.classList.remove('over')
 drop.ondrop=ev=>{ev.preventDefault();drop.classList.remove('over');read(ev.dataTransfer.files[0])}
 form.onclick=ev=>{
  const btn=ev.target.closest('button')
  if(!btn)return
  const v=btn.dataset.v
  switch(btn.dataset.a){
   case 'selectExam':pick(v);break
   case 'showExams':if(box.hidden){entry.focus();suggest()}else closeList();break
   case 'source':if(loading)stop();error('');source(v);if(v==='upload'&&!fileName&&raw.value.trim())$('uploadArea').hidden=false;break
   case 'browse':field.click();break
   case 'clearFile':fileName='';raw.value='';field.value='';previousCSV=false;previousRaw='';source('upload');update();error('');break
   case 'abortRead':stop();source('upload');break
   case 'original':if(previousRaw){raw.value=previousRaw;previousCSV=/\.csv$/i.test(fileName);source('paste');update()}break
  }
 }
 form.oninput=()=>{error('');clearTimeout(timerUpdate);timerUpdate=setTimeout(()=>{if(form.isConnected)update()},275)}
 form.onsubmit=ev=>{
  ev.preventDefault();closeList()
  if(loading)return
  now=today()
  try{
   ensure(entry.value.trim(),'Type the exam name or pick a suggestion.')
   ensure(valid(exam.value)&&exam.value>now,'Enter a future exam date.')
   ensure(raw.value.trim()&&(mode==='paste'||fileName),'Upload a syllabus or choose Paste text to enter your topics.')
   ensure(st.plans.length<30,'Export and remove an old exam before adding a 31st plan.')
   const groups=outline.parse(raw.value,previousCSV)
   const {x,n,setup}=proposeRoadmap(groups)
   boardStart=now;date=now;document.onpointerdown=null
   change(()=>{Object.assign(st,setup);st.plans.push(x);st.active=x.id},'Roadmap generated from '+n+' topics','board')
   window.scrollTo({top:0})
  }catch(e){error(e.message)}
 }
 source('upload');update()
}

'use strict'
function practiceButton(){
 return B('practice',I('target',18)+'Practice','','link practiceBtn')
}
function partnershipLink(){
 return daybookEdition.inquiries?'<a class="link contactPartner" href="partners.html">Partner with us</a>':''
}
function openPractice(){
 const usingPlan=!!p&&!creating()
 const exam=usingPlan?p.name:$('examEntry')?.value?.trim()||''
 const series=availableSeries(daybookEdition,today())
 const relevant=series.filter(x=>matchExam(x,exam))
 let mode=relevant.length?'matches':'all'
 const filters=[['all','All resources'],['Mock test','Mock tests'],['Past papers','Past papers']]
 if(relevant.length)filters.unshift(['matches','For your exam'])
 if(series.some(x=>x.partner))filters.push(['Test series','Partners'])
 const toolbar=usingPlan?'<div class="quickPractice"><div><b>'+E(exam)+'</b>'+text('Schedule a paper or practise with your own topics.')+'</div>'+group(B('recallSetup',I('bolt')+'Quick recall','','btn primary sm'),B('schedulePaper','Add my test','','btn sm'),B('score','Log score','','link'))+'</div>':''
 dialog('Practice library',toolbar+
 '<div class="search">'+I('search')+'<input id="paperSearch" aria-label="Search practice resources" placeholder="Search by exam, test or provider" type="search" maxlength="90"></div>'+
 '<div class="group paperFilters">'+filters.map(([v,l])=>B('paperFilter',l,v,'chip')).join('')+'</div>'+
 '<div id="paperResults"></div><div class="paperFoot">'+text('Official resources open on external sites. Daybook is independent of the exam authorities. No schedule, score or file is shared.')+partnershipLink()+'</div>',null,'','',true)
 const field=$('paperSearch')
 function draw(){
  const q=seriesKey(field.value)
  const list=(mode==='matches'?relevant:series).filter(r=>(mode==='matches'||mode==='all'||r.kind===mode)&&seriesKey([r.provider,r.title,r.kind,...r.exams,r.detail].join(' ')).includes(q))
  for(const b of modal.querySelectorAll('.paperFilters button'))b.setAttribute('aria-pressed',b.dataset.v===mode)
  $('paperResults').innerHTML='<p role="status" class="hint">'+(list.length?list.length+' resource'+(list.length===1?'':'s')+(mode==='matches'?' for '+E(exam):''):'No matching papers here. Try another search or use a test you already have.')+'</p>'+list.map(r=>{
   const badge=r.paid?(r.type==='affiliate'?'Affiliate · Daybook may earn a commission':'Sponsored · Paid placement'):r.partner?'Partner · Free sample':'Official · '+r.kind
   return '<article class="paper'+(r.paid?' promo':'')+'"><div class="paperLogo">'+E(r.provider.length>4?r.provider.split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase():r.provider)+'</div><div class="paperInfo"><span class="paperBadge">'+E(badge)+'</span><h3>'+E(r.title)+'</h3>'+
    text(E(r.provider)+' · '+E(r.detail))+(r.paid?'<p><b>'+E(r.price)+'</b>'+(r.code?' · Code <b>'+E(r.code)+'</b>':'')+'</p>':'')+
    group('<a class="btn sm" rel="noopener noreferrer'+(r.paid?' sponsored':'')+'" href="'+E(r.url)+'" target="_blank">'+(r.paid?'View offer':'Open resource')+'</a>',usingPlan?B('schedulePaper',I('calendar',16)+'Schedule',r.id,'link'):'')+'</div></article>'
  }).join('')+(!list.length?B('allPapers','Show all resources','','link'):'')
 }
 field.oninput=()=>{if(field.value&&mode==='matches')mode='all';draw()}
 $('form').onclick=e=>{
  const btn=e.target.closest('button')
  if(btn?.dataset.a==='paperFilter'){mode=btn.dataset.v;draw()}
  if(btn?.dataset.a==='allPapers'){field.value='';mode='all';draw()}
 }
 draw()
}
function schedulePaper(id){
 const item=availableSeries(daybookEdition,today()).find(s=>s.id===id)
 taskForm()
 const f=$('form').elements
 if(!f.min||!f.note)return
 f.name.value=item?item.title:'Timed mock test'
 f.min.value=60
 f.note.value=(item?item.url+'\n'+(item.paid?(item.type==='affiliate'?'Affiliate link · Daybook may earn a commission.':'Sponsored placement.')+(item.code?' Code '+item.code:'')+'\n':''):'')+'Set a timer. Attempt the paper without notes, then log your score and mark mistakes for revision.'
}
let recallSession=null
function recallSetup(){
 const options=p.subjects.filter(s=>s.topics.length)
 if(!options.length){dialog('Quick recall',text('Add topics to your syllabus to start a recall session.')+B('page','Open syllabus','syll','btn primary'));return}
 dialog('Quick recall',text('Practise from memory using your own syllabus. Check your answer against your notes and rate each topic. This self-check stays separate from mock marks.')+
 select('sid','Subject',[['','Mixed subjects'],...options.map(s=>[s.id,s.name])],'')+select('count','Session length',[['5','Up to 5 topics'],['10','Up to 10 topics'],['20','Up to 20 topics']],'5'),f=>{
 const items=options.filter(s=>!f.sid||s.id===f.sid).flatMap(s=>s.topics.map(t=>({subject:s.name,...t})))
 for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 recallSession={items:items.slice(0,+f.count),i:0,missed:[]}
 recallCard()
 },'Start recall')
}
function recallCard(){
 const r=recallSession,item=r.items[r.i]
 if(!item){
  const names=r.missed.map(x=>x.name)
  dialog('Recall complete','<h3>'+ (r.i-names.length)+' of '+r.i+' topics recalled</h3>'+progress(r.i-names.length,r.i)+
  (names.length?text('Revisit these topics in your next session.')+'<ul class="revisit">'+names.map(n=>'<li>'+E(n)+'</li>').join('')+'</ul>'+B('revisit',I('calendar')+'Schedule revision','','btn primary'):text('All topics marked as recalled. Try a timed paper next.'))+B('practice','Back to practice'))
  return
 }
 dialog('Quick recall',row('<b>'+E(item.subject)+'</b>',text((r.i+1)+' of '+r.items.length))+progress(r.i,r.items.length)+
 '<div class="recallCard"><h2>'+E(item.name)+'</h2><p>Explain the idea from memory. Give one example and name one common mistake.</p></div>'+
 '<details class="recallCheck"><summary>Check your answer</summary><p class="note">'+E(item.note||'Compare your explanation with your textbook or notes. Did you get the key points and the example right?')+'</p></details>'+
 group(B('recallMark','Needs work','no','btn'),B('recallMark',I('check')+'Recalled','yes','btn primary')))
}
function practiceAction(a,v){
 if(a==='practice')openPractice()
 if(a==='schedulePaper')schedulePaper(v)
 if(a==='recallSetup')recallSetup()
 if(a==='recallMark'&&recallSession){
  const r=recallSession
  if(v==='no')r.missed.push(r.items[r.i])
  r.i++;recallCard()
 }
 if(a==='revisit'&&recallSession){
  taskForm()
  const f=$('form').elements
  if(f.note&&f.min){f.name.value='Revise weak topics';f.min.value=Math.min(120,15*recallSession.missed.length);f.note.value=recallSession.missed.map(t=>t.subject+' — '+t.name).join('\n').slice(0,4000)}
 }
}

function linkedPaper(task) {
 const first=(task.note||'').split('\n')[0]
 if(!first.startsWith('https://'))return null
 return availableSeries(daybookEdition,today()).find(r=>r.url===first)
}
function paperLesson(t,v,resource,step){
 const review=Math.max(2,Math.round(t.min*0.15))
 const setup=Math.max(1,Math.round(t.min*0.05))
 const label=resource.paid?(resource.type==='affiliate'?'Affiliate · Daybook may earn a commission':'Sponsored · Paid placement'):resource.partner?'Partner · Free sample':'Official resource'
 dialog(t.name,text(E(getPlan(t.pid).name)+' · '+fmt(t.day)+' · '+when(t.at)+' – '+when(t.at+t.min))+
 '<div class="callout">'+text(E(resource.provider)+' · '+label)+'<a target="_blank" rel="noopener noreferrer'+(resource.paid?' sponsored':'')+'" class="link" href="'+E(resource.url)+'">Open resource</a></div>'+
 '<p class="note">'+E(t.note.split('\n').slice(1).join('\n'))+'</p>'+
 step(setup,'Get ready','Choose a paper or section that fits this session. Put away notes and solutions.')+
 step(t.min-setup-review,'Timed attempt','Follow the paper’s marking scheme. Flag guesses and move on from questions that take too long.')+
 step(review,'Review mistakes','Compare your answers with the key. Log your score, then schedule another attempt for weak topics.')+
 group(B('focus',I('play')+'Focus',v,'btn primary'),B('paperResult','Log score',v),B('check',I('check')+'Done',v),B('detail',I('edit')+'Edit',v)))
}

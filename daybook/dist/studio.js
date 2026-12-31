'use strict'
let demoState=null,alarmDay='',demoDraft=null
const panel=(title,icon,content,action='')=>'<section class="card pad studioPanel">'+row('<div class="heading">'+I(icon,21)+'<h2>'+title+'</h2></div>',action)+content+'</section>'
const smallBtn=(a,label,v='')=>B(a,label,v,'btn sm')
const cells=(items)=>'<div class="figures">'+items.map(([v,l])=>'<div><strong>'+E(v)+'</strong><span>'+E(l)+'</span></div>').join('')+'</div>'
const menuItem=(a,icon,title,sub='',v='')=>B(a,'<span class="toolIcon">'+I(icon,19)+'</span><span><b>'+E(title)+'</b>'+(sub?'<small>'+E(sub)+'</small>':'')+'</span>',v,'toolItem')
function demo(){
 if(demoState)return
 const f=$('builderForm')
 const draft=f&&Object.fromEntries(new FormData(f))
 demoDraft=f?{draft,name:$('examEntry').value,date:$('examDay').value,raw:$('raw').value}:null
 generation?.abort();document.onpointerdown=null;demoState=st;timer=null
 const x=makePlan('Semester finals',now)
 x.exam=add(now,25);x.reviews=true
 x.subjects=[makeSubject('Mathematics',0,['Linear equations','Vectors','Matrices','Integration','Probability','Statistics','Derivatives','Applications of calculus']),
 makeSubject('Physics',1,['Laws of motion','Work and energy','Electric fields','Wave optics','Oscillations','Semiconductors','Thermal physics']),
 makeSubject('Computer science',2,['Arrays and lists','Functions','Recursion','Sorting algorithms','Data structures','Binary trees','Logic gates'])]
 x.deck=[{id:uid(),front:'When can two matrices be multiplied?',back:'The first matrix must have as many columns as the second has rows.',level:0,due:now}]
 x.scores=[{id:uid(),name:'Section test',score:33,max:50,day:add(now,-2),note:'Revise vector projections.'},{id:uid(),name:'Mixed practice',score:38,max:50,day:add(now,-1),note:'Check signs in matrix operations.'}]
 x.extra.push({id:uid(),name:'Finish lab report',sid:'',min:30,note:'Include the observation table.',day:add(now,2),due:add(now,4)})
 st=Life.addPreset(fresh());st.plans=[x];st.active=x.id
 st.events=[{id:uid(),name:'Campus festival',from:add(now,3),to:add(now,3),a:900,b:1200,pad:20}]
 st.courses=[{id:uid(),name:'Physics lab',present:12,held:16,goal:75,log:{}}]
 date=now;page='home';undo=null;render();window.scrollTo({top:0})
}
function endDemo(){
 if(!demoState)return
 st=demoState;demoState=null;if(location.hash==='#demo')history.replaceState(null,'',location.pathname+location.search);timer=null;undo=null;date=now;goPage('home')
 const f=$('builderForm')
 if(demoDraft&&f){
  $('examEntry').value=demoDraft.name;$('examDay').value=demoDraft.date
  for(const el of f.elements)if(el.name&&el.type!=='file'){
   if(el.type==='checkbox')el.checked=!!demoDraft.draft[el.name]
   else if(Object.hasOwn(demoDraft.draft,el.name))el.value=demoDraft.draft[el.name]
  }
  if(demoDraft.raw){f.querySelector('[data-v="paste"]').click();$('raw').value=demoDraft.raw}
  f.dispatchEvent(new Event('input'));demoDraft=null
 }
}
const blockDone=(b,d)=>!!b.log?.[d]
const studyBlocks=d=>plan.get(d).h.filter(b=>b.role==='study')
const dailySummary=d=>{
 const a=plan.get(d),fixed=studyBlocks(d),done=a.rows.filter(t=>t.complete).length+fixed.filter(b=>blockDone(b,d)).length
 return {all:a.rows.length+fixed.length,done,minutes:sum(a.rows.map(t=>t.min))+sum(fixed.map(b=>b.b-b.a))}
}
function dayHero(){
 const a=plan.get(date),info=dailySummary(date),kind=st.overrides?.[date]?.kind
 const label=dayOff()?'Day off':kind?Life.modes[kind]:a.cap===0&&!info.all?'Day off':a.h.some(h=>h.role==='class')?'College day':wd(date)>4?'Weekend':'Study day'
 const next=a.rows.find(t=>!t.complete)
 return '<section class="hero todayHero"><div class="heroInner">'+group(B('adjust',I('sun',15)+E(label)+I('down',14),'','dayTag'),'<span class="clockTag" id="liveClock"></span>')+
 '<h1>'+B('calendar',E(long(date))+I('down',22),'','dateHeadline')+'</h1><div class="heroMeta">'+I('clock',17)+(info.minutes?hrs(info.minutes)+' planned':'No study booked')+'<i></i>'+I('check',16)+info.done+' of '+info.all+' complete</div>'+
 '<div class="heroActions">'+(next?B('focus',I('play',16)+'Focus next',join(next),'btn primary'):B('task',I('plus',16)+'Add task','','btn primary'))+B('adjust',I('edit',16)+'Adjust day','','btn glass')+'</div></div></section>'
}
function commitment(b,d){
 const study=b.role==='study',done=blockDone(b,d),label=when(b.a)+' – '+(b.b===1440?'Midnight':when(b.b))
 return '<div class="fixedRow'+(study?' reserved':'')+(done?' checkedBlock':'')+'">'+
 (study?ic('habitDone','check',(done?'Reopen ':'Complete ')+b.name,b.id,'tick '+(done?'checked':''),15):I(b.role==='class'?'book':'clock',16))+
 B(b.days?'block':'event','<span>'+E(b.name)+'</span><small>'+(b.a===0&&b.b===1440?'All day':label)+(b.pad?' · '+b.pad+'m buffer':'')+'</small>',b.id,'fixedText')+(study?'<small>'+hrs(b.b-b.a)+'</small>':'')+'</div>'+ (study&&Life.goalStep(b,d)?B('block',E(Life.goalStep(b,d)),b.id,'goalStep'):'')
}
function dayAgenda(){
 const a=plan.get(date),note=p.notes[date],info=dailySummary(date)
 const rows=a.rows.map(t=>({at:t.at,html:sess(t)})).concat(a.h.map(b=>({at:b.a,html:commitment(b,date)}))).sort((a,b)=>a.at-b.at)
 const exams=st.plans.filter(x=>x.exam===date)
 const title=date===now?'Today’s schedule':short(date)+' · Schedule'
 const empty=a.cap===0?'Rest day':date<now?'No sessions logged':date>model.end&&date<p.exam?'Revision buffer':'No study sessions'
 const extra=st.overrides?.[date]
 return '<div class="card daycard">'+calendarStrip()+'<div class="todayhead">'+row('<h2>'+title+'</h2>',smallBtn('task',I('plus',16)+'Add task'))+
 '<div class="muted">'+(st.plans.length>1?'All exams · ':'')+hrs(a.cap)+' exam budget'+(a.left>0?' · '+hrs(a.left)+' free':'')+(extra?.after?' · from '+when(extra.after):'')+'</div></div>'+
 exams.map(x=>'<div class="stripe">'+I('flag')+E(x.name)+' · Exam day</div>').join('')+
 rows.map(r=>r.html).join('')+(!info.all?'<div class="empty"><h3>'+empty+'</h3>'+text('Choose another date or adjust your available time.')+'</div>':'')+
 '<div class="dayfoot">'+row(B('note',I('note',16)+(note?'Edit notes':'Daily notes'),'','link'),B('rest',I('coffee',16)+(dayOff()||extra?.kind==='rest'?'Restore study day':'Take day off'),'','link'))+(note?'<p class="note">'+E(note)+'</p>':'')+'</div></div>'
}
const dueCards=()=> (p.deck||[]).filter(c=>c.due<=now).sort((a,b)=>a.due.localeCompare(b.due))
const assignments=()=>st.plans.flatMap(x=>x.extra.filter(t=>t.due&&!x.done[t.id]).map(t=>({...t,pid:x.id}))).sort((a,b)=>a.due.localeCompare(b.due))
function sidePanel(){
 const n=gap(now,p.exam),pct=percent(model),cards=dueCards().length,jobs=assignments()
 const count=n>0?n+' days left':n===0?'Exam today':'Exam ended'
 const next=st.plans.filter(x=>x.id!==p.id).sort((a,b)=>a.exam.localeCompare(b.exam)).slice(0,3)
 return '<aside class="stack">'+
 '<div class="card pad examCard">'+row('<div class="eyebrow">Active exam</div>',B('switch','All exams '+I('down',14),'','link'))+
 row('<h2>'+E(p.name)+'</h2>',ic('editExam','edit','Edit exam','','icon',17))+
 text(fmt(p.exam)+' · '+count)+progress(complete(model),total(model))+row(text(complete(model)+' / '+total(model)+' sessions'),'<b>'+pct+'%</b>')+
 B('board',I('map',17)+'View roadmap','','btn primary wide')+next.map(x=>row(link('pick',E(x.name),x.id),text(short(x.exam)))).join('')+'</div>'+
 panel('Quick access','bolt','<div class="toolList">'+menuItem('deck','book','Review cards',cards?cards+' due today':'Spaced revision')+menuItem('assignments','planner','Assignments',jobs.length?jobs.length+' open · '+short(jobs[0].due):'Add a deadline')+menuItem('register','check','Attendance','Class and lab register')+menuItem('events','calendar','Routine & events','Classes, meals and time off')+'</div>',link('page','Tools','tools'))+
 (jobs.length?panel('Coming up','flag',jobs.slice(0,3).map(t=>row(link('assignment',E(t.name),t.pid+':'+t.id),text(short(t.due)))).join('')):'')+'</aside>'
}
function toggleHabit(id){
 const b=st.blocks.find(b=>b.id===id)
 if(!b)return
 if(date>now){notify('Choose today or a past date to record a routine.');return}
 change(()=>{b.log??={};if(b.log[date])delete b.log[date];else b.log[date]=b.b-b.a},'Routine updated')
}
function routineEditor(id){
 const b=st.blocks.find(x=>x.id===id),all=b?.a===0&&b?.b===1440
 dialog(b?'Edit weekly block':'New weekly block',titleField('name','Activity',b?.name||'')+
 select('role','Type',[['fixed','Commitment · meals, gym or travel'],['class','Class · skipped on holidays'],['study','Study goal · separate from exam hours']],b?.role||'fixed')+
 '<div class="dayInputs">'+weekdays.map((d,i)=>cb('d'+i,d,b?b.days.includes(i):i<5)).join('')+'</div>'+
 cb('all','All day',all)+'<div id="clockFields">'+pair(field('a','Start',hh(all?540:b?.a??540),'time','required'),field('b','Finish',hh(all?960:b?.b??960),'time','required'))+num('pad','Travel buffer each way · minutes',b?.pad||0,0,180)+'</div>'+
 '<div id="stepsField">'+area('steps','Lessons in order · optional',(b?.steps||[]).join('\n'),'maxlength="5000"',4)+text('Add one lesson per line. Completing a study day advances this list. Missed days keep the current lesson.')+'</div>'+
 text('Commitments block exam sessions. A study goal pauses if a class, event or another goal overlaps it.'),f=>{
 const a=f.all?0:mins(f.a),end=f.all?1440:mins(f.b),days=weekdays.map((_,i)=>i).filter(i=>f['d'+i])
 ensure(f.name.trim()&&end>a&&days.length,'Choose days and a valid time range.')
 ensure(!(f.role==='study'&&f.all),'Choose a time range for a study goal.')
 const steps=f.steps.split('\n').map(v=>v.trim()).filter(Boolean)
 ensure(steps.length<=500,'Use 500 lessons or fewer.')
 const obj={...b,steps,id:b?.id||uid(),name:f.name.trim(),days,a,b:end,pad:f.all?0:+f.pad,role:f.role}
 change(()=>{if(b)st.blocks[st.blocks.indexOf(b)]=obj;else st.blocks.push(obj)},'Weekly routine updated')
 },'Save block',b?del('block',id):'')
 const e=$('form').elements;e.role.onchange=()=>$('stepsField').hidden=e.role.value!=='study';e.role.onchange();e.all.onchange=()=>$('clockFields').hidden=e.all.checked;e.all.onchange()
}
function campusPreset(){
 const items=Life.preset().filter(b=>!st.blocks.some(x=>x.name===b.name||x.template&&x.a===b.a&&x.b===b.b))
 if(!items.length){events();return}
 dialog('Campus routine',text('Choose the blocks you want. This expands the study window to include 7 AM to 11:30 PM. Exam hours remain separate. Edit times later in Routine & events.')+
 items.map((b,i)=>cb('item'+i,E(b.name)+' · '+when(b.a)+' – '+when(b.b)+' · '+(b.days.length===7?'daily':b.days.map(j=>weekdays[j]).join(', ')),true)).join(''),
 f=>{const selected=items.filter((b,i)=>f['item'+i]);ensure(selected.length,'Select at least one weekly block.');change(()=>{st=Life.addPreset(st,selected)},'Campus routine added')},'Add selected blocks')
}
function adjustDay(){
 const old=st.overrides?.[date],normal=st.week[wd(date)],at=new Date()
 const preset={normal,college:st.week[0],short:Math.max(st.week[0],180),holiday:Math.max(...st.week),light:Math.min(normal,45),fest:Math.min(normal,60),rest:0}
 const start=old?.kind||'normal'
 dialog('Adjust your day',text(long(date)+' · All exams')+select('kind','Schedule',Object.entries(Life.modes),start)+
 pair(num('cap','Exam minutes',old?.cap??normal,0,1440,5),field('after','Start no earlier than',hh(old?.after||st.open),'time','required'))+
 (date===now?link('fromNow','Use the time left today'):'')+dateField('to','Apply through',date,date,add(date,365))+
 '<div id="impact" class="callout" aria-live="polite"></div>'+text('Holidays skip class blocks. Half days end classes at 1 PM. Rest pauses new study. Other events and completed work are preserved. Set exact event times separately.'),
 (f,form)=>{ensure(f.to>=date,'Choose a valid last date.');const state=propose(form.elements);change(()=>{st=state},'Roadmap recalculated')},'Apply changes',old?link('resetDay','Reset date'):B('event','Add event'))
 const form=$('form'),el=form.elements
 function propose(e){
  const overrides={...st.overrides}
  for(let d=date,i=0;d<=e.to.value&&i<366;d=add(d,1),i++)overrides[d]={kind:e.kind.value,cap:e.kind.value==='rest'?0:+e.cap.value,after:mins(e.after.value)}
  return {...st,overrides}
 }
 function preview(){
  if(!form.checkValidity()||el.to.value<date){$('impact').textContent='Check the time and date range to update your preview.';return}
  const s=propose(el),q=allocate(s,now),day=q.get(date)
  const shifted=[]
  for(const m of Object.values(q.byPlan)){
   const before=new Map(plan.byPlan[m.p.id].placed.filter(t=>!t.practice).map(t=>[t.key,t]))
   for(const t of m.placed){const prev=before.get(t.key);if(prev&&prev.day!==t.day)shifted.push(t)}
  }
  $('impact').innerHTML='<b>'+hrs(day.cap)+' available for exams · '+shifted.length+' rescheduled</b>'+text((q.missing.length?q.missing.length+' sessions won’t fit.':'All required sessions fit.')+(shifted.length?' '+E(shifted[0].name)+' moves to '+short(shifted[0].day)+'.':''))
 }
 let delay
 el.kind.onchange=()=>{el.cap.value=preset[el.kind.value];el.cap.disabled=el.kind.value==='rest';preview()}
 el.cap.disabled=start==='rest'
 form.oninput=()=>{clearTimeout(delay);delay=setTimeout(()=>{if(form.isConnected)preview()},160)}
 const from=form.querySelector('[data-a="fromNow"]')
 if(from)from.onclick=()=>{el.after.value=hh(Math.min(1439,at.getHours()*60+at.getMinutes()+1));preview()}
 preview()
}

function toolsPage(){
 const deck=dueCards().length,jobs=assignments().length
 return '<div class="sectionTitle">'+row('<h2>Study tools</h2>',smallBtn('settings',I('gear',16)+'Settings'))+'</div><div class="toolGrid">'+
 panel('Study','book',menuItem('deck','book','Spaced review',deck+' due · '+(p.deck||[]).length+' cards')+
 menuItem('assignments','planner','Assignments',jobs+' open across all exams')+
 menuItem('notebook','note','Notebook','Search journal entries and test mistakes')+menuItem('practice','target','Practice library','Papers, quick recall and mock scores'))+
 panel('Campus','calendar',menuItem('register','check','Attendance','Class and practical records')+menuItem('events','clock','Routine & events','Edit commitments, goals and holidays')+
 menuItem('campus','book','Campus template','Add classes, meals, gym and study goals')+menuItem('block','plus','Weekly block','Protect time on selected days'))+
 panel('Plan ahead','map',menuItem('adjust','sun','Adjust day',long(date))+
 menuItem('availability','calendar','Weekly hours',hrs(sum(st.week))+' shared across exams')+menuItem('remind','time','Study reminders',Number.isInteger(st.reminder)?when(st.reminder):'Off')+
 menuItem('overflow','list','Backlog',plan.missing.length+' sessions need time'))+'</div>'+
 '<div class="sectionTitle">'+row('<h2>Exams & deadlines</h2>',smallBtn('new',I('plus',16)+'New exam'))+'</div><div class="card pad examList">'+
 st.plans.slice().sort((a,b)=>a.exam.localeCompare(b.exam)).map(x=>{const m=plan.byPlan[x.id];return row('<div><b>'+E(x.name)+'</b>'+text('Study through '+fmt(m.end)+' · Exam '+fmt(x.exam))+'</div>',group('<b>'+percent(m)+'%</b>',smallBtn('pick','Open',x.id)))}).join('')+'</div>'
}
function listAssignments(){
 const jobs=assignments()
 dialog('Assignments',row(text('Across all exams'),smallBtn('assignment',I('plus',15)+'Assignment'))+
 (jobs.length?jobs.map(t=>{
  const x=getPlan(t.pid),slot=plan.byPlan[t.pid].placed.find(a=>a.key===t.id),v=t.pid+':'+t.id
  return '<div class="entry">'+row('<h3>'+E(t.name)+'</h3>',ic('assignment','edit','Edit assignment',v))+text(E(x.name)+' · '+hrs(t.min)+' · Due '+fmt(t.due))+
  row(slot?link('date',short(slot.day)+' · '+when(slot.at),slot.day):'<b class="red">'+(t.due<now?'Overdue':'No time available')+'</b>',link('check','Complete',v))+'</div>'
 }).join(''):text('Your list is clear. Add a deadline to reserve a study session before it.')))
}
function assignmentEditor(v=''){
 const [pid,id]=v.split(':'),x=getPlan(pid)||p,t=x.extra.find(a=>a.id===id),minD=x.start>now?x.start:now,maxD=add(x.exam,-1)
 if(!t&&minD>maxD){dialog('Exam ended',text('Open an upcoming exam to schedule an assignment.'));return}
 const whenStart=t?.day||(date>=minD&&date<=maxD?date:minD)
 const proposed=add(whenStart,3)
 dialog(t?'Edit assignment':'New assignment',text(E(x.name)+' · Reserves one uninterrupted block on the first available day in this range.')+
 titleField('name','Assignment',t?.name||'')+
 pair(dateField('start','Start from',whenStart,t?x.start:minD,maxD),dateField('due','Due by',t?.due||(proposed<maxD?proposed:maxD),x.start,maxD))+
 num('min','Study minutes',t?.min||45,10,300,5)+area('note','Instructions',t?.note||'')+
 (t?group(link('focus','Focus timer',v),link('check','Mark complete',v)):''),
 f=>{
 ensure(f.start<=f.due,'Start on or before the due date.')
 const task={id:id||uid(),sid:t?.sid||'',name:f.name.trim(),day:f.start,due:f.due,min:+f.min,note:f.note}
 change(()=>{if(t)Object.assign(t,task);else x.extra.push(task)},'Assignment saved')
 if(!plan.byPlan[x.id].placed.some(r=>r.key===task.id))notify('No free slot before the deadline. Review the backlog.',true)
 },'Save assignment',t?del('session',v):'')
}
function cardsDialog(){
 const cards=(p.deck||[]).slice().sort((a,b)=>a.due.localeCompare(b.due)),due=dueCards()
 dialog('Spaced review',text(E(p.name)+' · '+due.length+' due now · '+cards.length+' total')+
 group(B('cardEdit',I('plus',16)+'Add card','','btn sm'),due.length?B('reviewCard',I('play',15)+'Review now',due[0].id,'btn primary sm'):'')+
 text('Recall the answer first. Correct cards return after 1, 3, 7, 14, 30 and then 60 days. Misses return tomorrow.')+
 (cards.length?cards.map(c=>'<div class="entry">'+row('<div><b>'+E(c.front)+'</b>'+text((c.due<=now?'Due now':fmt(c.due))+' · Level '+c.level)+'</div>',group(c.due<=now?link('reviewCard','Review',c.id):'',ic('cardEdit','edit','Edit review card',c.id)))+'</div>').join(''):text('Save a question or a mistake from a practice test here.')))
}
function editCard(id='',front='',back=''){
 const c=p.deck?.find(c=>c.id===id)
 dialog(c?'Edit review card':'New review card',area('front','Question or prompt',c?.front||front,'required maxlength="1000"',3)+area('back','Answer or correction',c?.back||back,'required maxlength="4000"',5)+dateField('due','Review date',c?.due||now),
 f=>{ensure(f.front.trim()&&f.back.trim(),'Enter a question and an answer.');change(()=>{p.deck??=[];if(c)Object.assign(c,f);else p.deck.push({...f,id:uid(),level:0})},'Review card saved')},'Save card',c?del('card',id):'')
}
function reviewCard(id,reveal=false){
 const c=p.deck?.find(c=>c.id===id);if(!c)return
 dialog('Review card',text(E(p.name)+' · '+dueCards().length+' due')+
 '<div class="recallCard"><h3>'+E(c.front)+'</h3></div>'+
 (reveal?'<p class="note">'+E(c.back)+'</p>'+group(B('rate','Again tomorrow','no:'+id),B('rate','Got it · '+short(Life.grade(c,true,now).due),'yes:'+id,'btn primary')):B('reveal','Show answer',id,'btn primary'))+link('deck','All cards'))
}
function gradeCard(v){
 const [result,id]=v.split(':'),c=p.deck.find(x=>x.id===id);if(!c)return
 change(()=>Object.assign(c,Life.grade(c,result==='yes',now)),'Next review saved')
 if(dueCards().length)reviewCard(dueCards()[0].id)
 else notify('All caught up. Next review '+fmt(c.due)+'.',true)
}
function notebook(){
 const items=[...Object.entries(p.notes).map(([d,note])=>({d,title:'Daily note',note})),...p.scores.filter(s=>s.note).map(s=>({d:s.day,title:s.name,note:s.note,test:s.id}))]
 items.sort((a,b)=>b.d.localeCompare(a.d))
 dialog('Notebook',row(text(E(p.name)),smallBtn('note','New note',date))+'<div class="search">'+I('search')+'<input type="search" id="findNote" placeholder="Find a note or mistake" aria-label="Search notebook"></div><div id="entries"></div>')
 function draw(){
  const q=$('findNote').value.toLowerCase().trim()
  $('entries').innerHTML=items.map((t,i)=>(t.title+t.note+t.d).toLowerCase().includes(q)?'<div class="entry">'+row('<b>'+E(t.title)+'</b>',text(fmt(t.d)))+'<p class="note">'+E(t.note)+'</p>'+
   group(link(t.test?'score':'note','Edit',t.test||t.d),link('makeReview','Make review card',i))+'</div>':'').join('')||text('No entries found. Capture a study note or log a test with mistakes.')
 }
 $('form').onclick=e=>{const b=e.target.closest('[data-a="makeReview"]');if(b){const t=items[+b.dataset.v];editCard('','What did I learn from '+t.title+' on '+short(t.d)+'?',t.note)}}
 $('findNote').oninput=draw;draw()
}
function registerDialog(){
 const courses=st.courses||[]
 dialog('Attendance',row(text('Through '+fmt(now)),smallBtn('course',I('plus',16)+'Course'))+
 text('Set a target for each class or lab. Only the opening counts and sessions you log are included.')+
 (courses.map(c=>{
  const a=Life.register(c,now),hint=!a.held?'No classes recorded':a.safe?a.margin+' more classes can be missed at this target':a.margin===null?'100% is no longer reachable':'Attend the next '+a.margin+' classes to reach your target'
  return '<div class="entry">'+row('<h3>'+E(c.name)+'</h3>',ic('course','edit','Edit '+c.name,c.id))+
  row(text(a.present+' / '+a.held+' attended · '+c.goal+'% target'),'<b class="'+(a.safe?'':'red')+'">'+(a.pct===null?'—':a.pct.toFixed(1)+'%')+'</b>')+progress(a.present,a.held,a.safe?1:4)+text(hint)+
  group(smallBtn('roll','Log classes',c.id),link('history',Object.keys(c.log).length+' entries',c.id))+'</div>'
 }).join('')||'<div class="callout">Add a course to see the attendance percentage and how many classes you need to attend.</div>')+
 (courses.length?link('rollcsv','Download attendance CSV'):''))
}
function courseEditor(id){
 const c=st.courses?.find(x=>x.id===id)
 dialog(c?'Edit course':'Add course',titleField('name','Course or practical',c?.name||'')+num('goal','Attendance target (%)',c?.goal??75,1,100,1)+
 pair(num('held','Classes held',c?.held||0,0,100000,1),num('present','Attended',c?.present||0,0,100000,1))+
 text('These are your opening counts. Only log classes that are not already included.'),
 f=>{ensure(+f.present<=+f.held,'Attended cannot exceed classes held.');change(()=>{const obj={id:id||uid(),name:f.name.trim(),goal:+f.goal,held:+f.held,present:+f.present,log:c?.log||{}};if(c)Object.assign(c,obj);else (st.courses??=[]).push(obj)},'Course saved');registerDialog()},'Save course',c?del('course',id):'')
}
function rollEditor(v){
 const [id,d]=v.split(':'),c=st.courses.find(x=>x.id===id),day=d||(date>now?now:date)
 dialog('Log classes',text(E(c.name)+' · This replaces the entry on the selected date. Set both counts to zero to clear it.')+dateField('day','Class date',day,'2000-01-01',now)+
 pair(num('held','Held',1,0,100,1),num('present','Attended',1,0,100,1)),f=>{
 ensure(+f.present<=+f.held,'Attended cannot exceed classes held.')
 change(()=>{if(+f.held)c.log[f.day]={held:+f.held,present:+f.present};else delete c.log[f.day]},'Attendance updated');registerDialog()
 },'Save attendance')
 const e=$('form').elements
 e.day.onchange=()=>{const entry=c.log[e.day.value];e.held.value=entry?.held??1;e.present.value=entry?.present??1};e.day.onchange()
}
function attendanceHistory(v){
 const c=st.courses.find(x=>x.id===v)
 dialog(c.name,text('Opening count · '+c.present+' / '+c.held)+Object.entries(c.log).sort(([a],[b])=>b.localeCompare(a)).map(([d,x])=>row(link('roll',fmt(d),v+':'+d),text(x.present+' / '+x.held))).join('')+link('register','All courses'))
}
function rollCsv(){
 const lines=[['Course','Target %','Opening attended','Opening held','Date','Attended','Held']]
 for(const c of st.courses){
  const entries=Object.entries(c.log).sort()
  for(const [d,x] of entries.length?entries:[['',{present:0,held:0}]])lines.push([c.name,c.goal,c.present,c.held,d,x.present,x.held])
 }
 const quote=v=>'"'+(/^\s*[=+@-]/.test(v)?"'":'')+String(v).replaceAll('"','""')+'"'
 download('Attendance-'+now+'.csv','\uFEFF'+lines.map(r=>r.map(quote).join(',')).join('\r\n'),'text/csv')
}

function insights(){
 const logs=new Map()
 for(const x of st.plans)for(const z of Object.values(x.done))logs.set(z.day,(logs.get(z.day)||0)+z.min)
 for(const x of st.blocks)for(const [d,n] of Object.entries(x.log||{}))logs.set(d,(logs.get(d)||0)+n)
 const daily=d=>logs.get(d)||0
 let streak=0
 for(let d=daily(now)?now:add(now,-1);daily(d);d=add(d,-1))streak++
 const days=Array.from({length:84},(_,i)=>add(now,i-83))
 const squares=days.map(d=>{
  const n=daily(d),tone=n>=180?4:n>=90?3:n>=30?2:n?1:0
  return B('date','',d,'heat heat'+tone+(d===now?' heatNow':''),fmt(d)+' · '+hrs(n))
 }).join('')
 const week=days.slice(-7),mins=sum(week.map(daily))
 const scores=p.scores.slice().sort((a,b)=>a.day.localeCompare(b.day)).slice(-8)
 const vals=scores.map(t=>Math.round(100*t.score/t.max)),last=vals.at(-1)
 const diff=vals.length>1?last-vals.at(-2):0
 return '<div class="insightGrid">'+panel('Study activity','calendar',
 cells([[hrs(mins),'Last 7 days'],[streak+'d','Current streak'],[days.filter(daily).length+' / 84','Active days']])+
 '<div class="heatGrid">'+squares+'</div>'+text('12 weeks · All exams and study goals. Select a day to open it.'))+
 panel('Mock performance','chart',text(E(p.name))+(scores.length?
 cells([[last+'%','Latest'],[Math.max(...vals)+'%','Best of '+vals.length],[p.goal?p.goal+'%':'—','Target']])+
 '<div class="trends">'+scores.map((s,i)=>B('score','<span style="height:'+Math.max(3,vals[i])+'%"></span><b>'+vals[i]+'%</b>',s.id,'trendCol',s.name+' · '+fmt(s.day))).join('')+'</div>'+text((vals.length>1?(diff>0?'+':'')+diff+' pts since last test. ':'')+(p.goal?(last>=p.goal?'Target reached.':(p.goal-last)+' pts to target.'):'Select a bar to review.')):text('Log a test to see your trend here.'))+
 group(link('score','Log test'),link('setGoal',p.goal?'Edit target':'Set target')), '')+'</div>'
}
function displaySettings(){
 const choice=document.documentElement.dataset.ink||'system'
 return '<h3>Appearance</h3><div class="themeChoice">'+[['system','System'],['light','Light'],['dark','Dark'],['black','AMOLED']].map(([v,label])=>B('appearance',label,v,'btn sm '+(choice===v?'primary':''))).join('')+'</div>'+link('remind','Study reminders')
}
function setAppearance(choice){
 const root=document.documentElement
 root.dataset.ink=choice
 root.dataset.theme=choice==='dark'||choice==='black'||choice==='system'&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'
 try{localStorage.setItem('studytheme',choice)}catch{}
 header();if(modal.open)settings()
}
function reminder(){
 const screen=Number.isInteger(st.reminder)
 dialog('Study reminders',cb('enabled','Daily reminder while Daybook is open',screen)+field('alarm','Local device time',hh(screen?st.reminder:1080),'time','required')+
 text('Daybook shows an in-app alert at this time. Optional browser notifications require permission. For reminders with Daybook closed, import a calendar file.')+
 group('Notification' in window?smallBtn('permit',Notification.permission==='granted'?'Notifications allowed':'Enable notifications'):'',p?link('ics','Export calendar'):''),
 f=>{alarmDay='';change(()=>{if(f.enabled)st.reminder=mins(f.alarm);else delete st.reminder},'Reminder saved')},'Save reminder')
}
function clockRefresh(){
 const item=$('liveClock')
 if(item)item.textContent=date!==today()?date.slice(0,4):'Today · '+new Date().toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})
}
function startClock(){
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(document.documentElement.dataset.ink==='system')setAppearance('system')})
 setInterval(()=>{
  clockRefresh()
  const d=new Date()
  if(!demoState&&alarmDay!==today()&&d.getHours()*60+d.getMinutes()===st.reminder){
   alarmDay=today();const line='Your daily study reminder · Open today’s schedule.'
   notify(line);if('Notification' in window&&Notification.permission==='granted')try{new Notification('Daybook',{body:line})}catch{}
  }
 },10000)
}
function studioAction(a,v){
 switch(a){
 case 'demo':demo();break
 case 'exitDemo':endDemo();break
 case 'habitDone':toggleHabit(v);break
 case 'campus':campusPreset();break
 case 'adjust':adjustDay();break
 case 'resetDay':change(()=>delete st.overrides[date],'Regular day restored');break
 case 'assignments':listAssignments();break
 case 'assignment':assignmentEditor(v);break
 case 'deck':cardsDialog();break
 case 'notebook':notebook();break
 case 'cardEdit':editCard(v);break
 case 'reviewCard':reviewCard(v);break
 case 'reveal':reviewCard(v,true);break
 case 'rate':gradeCard(v);break
 case 'register':registerDialog();break
 case 'course':courseEditor(v);break
 case 'roll':rollEditor(v);break
 case 'history':attendanceHistory(v);break
 case 'rollcsv':rollCsv();break
 case 'appearance':setAppearance(v);break
 case 'setGoal':dialog('Mock test target',text(E(p.name))+num('goal','Target percentage',p.goal||80,1,100,1),f=>change(()=>p.goal=+f.goal,'Target updated'));break
 case 'remind':reminder();break
 case 'permit':Notification.requestPermission().then(v=>{if($('err'))$('err').textContent=v==='granted'?'Notifications enabled. Save your reminder.':'Notifications unavailable. In-app reminders still work.'}).catch(()=>notify('Notifications unavailable'));break
 }
}

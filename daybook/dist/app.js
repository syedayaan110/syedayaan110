'use strict'
const {today,add,gap,wd,valid,uid,fresh,cutoff,rounds,keyOf,subject,sum,tasks,holds,capacity,allocate,pad}=Planner
const $=id=>document.getElementById(id), modal=$('modal')
const svg={
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 14h2m3 0h1m3 0h1m-10 3h2m3 0h1',
planner:'M9 5h9q2 0 2 2v12q0 2-2 2H7q-2 0-2-2V7q0-2 2-2h2Zm0-2h6v4H9zM8 12l1.5 1.5L12 11m2 1h3M8 17h9',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
chart:'M4 19V9m7 10V4m7 15v-7',
plus:'M12 5v14M5 12h14',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',close:'M6 6l12 12M6 18 18 6',check:'m5 12 5 5L20 6',
clock:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 7v5l3 2',
edit:'M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 20h7',
moon:'M21 13A9.4 9.4 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z',
sun:'M12 7a5 5 0 1 0 .01 10A5 5 0 0 0 12 7M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
gear:'M10 2h4l.7 2.6 2 .9 2.6-.8 2 3.4-1.9 2V14l1.9 2-2 3.4-2.6-.8-2 .8L14 22h-4l-.7-2.6-2-.8-2.6.8-2-3.4 1.9-2v-4l-1.9-2 2-3.3 2.6.8 2-.9L10 2ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
flag:'M5 21V4q4-2 8 0t7 0v10q-4 2-7 0t-8 0',
play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',dots:'M5 12h.1M12 12h.1M19 12h.1',
flask:'M9 3h6M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
math:'M18 6V4H6l7 8-7 8h12v-2',
leaf:'M4 20 16 8m-9 9C0 5 14 6 21 3c1 13-4 19-14 14Z',
target:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12 21 3m0 0v4m0-4h-4',
time:'M6 3h12M6 21h12M7 3v4q0 2 5 5-5 3-5 5v4M17 3v4q0 2-5 5 5 3 5 5v4',
bolt:'M14 2 4 14h7l-1 8 10-12h-7z',trash:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',
event:'M21 11V7q0-2-2-2H5q-2 0-2 2v12q0 2 2 2h7M7 3v4m10-4v4M3 10h18m-3 4v8m-4-4h8',
list:'M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
coffee:'M4 9h13v6q0 5-6 5h-1q-6 0-6-5zM17 10h2a3 3 0 0 1 0 6h-2M7 3v2m4-2v2m4-2v2',
search:'M10 3a7 7 0 1 0 .1 14A7 7 0 0 0 10 3ZM15 15l6 6',info:'M12 3a9 9 0 1 0 .1 18A9 9 0 0 0 12 3ZM12 11v5m0-9v.3',
refresh:'M20 10a8 8 0 1 0-1 7M20 4v6h-6',note:'M4 3h16v12l-6 6H4ZM14 21v-6h6M8 8h8m-8 4h4'
}
function I(n,size=18){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="'+(n==='dots'?3.4:1.8)+'" fill="none" stroke-linecap="round" stroke-linejoin="round">'+(n==='atom'?[0,60,120].map(k=>'<ellipse cx="12" cy="12" rx="10.5" ry="4.3" transform="rotate('+k+' 12 12)"/>').join('')+'<circle cx="12" cy="12" r="1" fill="currentColor"/>':'<path d="'+svg[n]+'"/>')+'</svg>'}
const E=t=>String(t??'').replace(/[<>&"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const B=(a,l,v='',cls='btn',title='')=>'<button type="button" data-a="'+a+'" data-v="'+E(v)+'" class="'+cls+'" '+(title?'aria-label="'+E(title)+'" title="'+E(title)+'"':'')+'>'+l+'</button>'
const ic=(a,n,title,v='',cls='icon',size=18)=>B(a,I(n,size),v,cls,title)
const link=(a,l,v='')=>B(a,l,v,'link')
const text=t=>'<p class="hint">'+t+'</p>',row=(a,b)=>'<div class="row">'+a+b+'</div>',group=(...v)=>'<div class="group">'+v.join('')+'</div>'
const pair=(...v)=>'<div class="pair">'+v.join('')+'</div>'
const fmt=(d,op={day:'numeric',month:'short',year:'numeric'})=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',...op})
const short=d=>fmt(d,{day:'numeric',month:'short'}),long=d=>fmt(d,{weekday:'long',day:'numeric',month:'long'})
const month=d=>fmt(d,{month:'long',year:'numeric'}),weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const hrs=n=>(n>=60?Math.floor(n/60)+'h ':'')+(n%60||!n?n%60+'m':'')
const hh=n=>pad(Math.floor(n/60))+':'+pad(n%60), when=n=>((Math.floor(n/60)+11)%12+1)+':'+pad(n%60)+(n>=720&&n<1440?' PM':' AM')
const mins=s=>Number(s.split(':')[0])*60+Number(s.split(':')[1])
const subjectIcon=s=>/physic/i.test(s)?'atom':/chem/i.test(s)?'flask':/math|quant|algebra|calcul/i.test(s)?'math':/bio|environ/i.test(s)?'leaf':/program|comput/i.test(s)?'bolt':'book'
const colors=['#7763ce','#229980','#e98b3c','#3786cc','#cd5689','#688079','#a48623']
const tint=c=>' c'+c
const emblem=s=>'<span class="emblem'+tint(s.color)+'">'+I(subjectIcon(s.name||s.label),23)+'</span>'
const key='daybook-exams-v1'
let now=today(),date=now,page='home',st,plan,p,model,viewMonth=now,editDraft,back=null,undo=null,toastHandle,timer=null,localOK=true,topicFilter='',boardStart=now
try{let stored=localStorage.getItem(key);if(stored)st=validate(JSON.parse(stored))}catch{localOK=false}
st=st||fresh()
if(st.plans.length===1&&st.plans[0].sample)st=fresh()
function save(){try{localStorage.setItem(key,JSON.stringify(st));localOK=true}catch{localOK=false}}
function notify(s,allow=false){let t=$('toast');t.innerHTML=E(s)+(allow?link('undo','Undo'):'');t.hidden=false;clearTimeout(toastHandle);toastHandle=setTimeout(()=>t.hidden=true,6000)}
function change(fn,msg='Roadmap updated',go){
 generation?.abort()
 undo=JSON.stringify(st);fn()
 if(go)page=go
 save();modal.close();render();notify(msg,true)
}
function active(){return st.plans.find(x=>x.id===st.active)||st.plans[0]}
const getPlan=id=>st.plans.find(x=>x.id===id)
const allRows=d=>plan.get(d).rows
const byDate=d=>allRows(d).filter(x=>x.pid===p.id)
const complete=m=>m.done.length
const total=m=>m.all.length-m.skipped.length
const percent=m=>total(m)?Math.round(complete(m)*100/total(m)):0
function progress(a,b,color){return '<div class="bar"><div class="'+(color===undefined?'':tint(color))+'" style="width:'+(b?Math.min(100,100*a/b):0)+'%"></div></div>'}
function header(){
 if(creating()){$('top').innerHTML=builderHeader();return}
 const dark=document.documentElement.dataset.theme==='dark'
 $('top').innerHTML='<div class="wrap head">'+B('page','<img src="mark.svg" width="36" alt="">Daybook','home','brand')+'<nav>'+[['home','calendar','Planner'],['syll','book','Syllabus'],['stats','chart','Progress']].map(([v,n,l])=>B('page',I(n)+l,v,'nav '+(page===v||page==='board'&&v==='home'?'active':''))).join('')+B('practice',I('target')+'Practice','','nav practiceNav')+'</nav><div class="headActions">'+ic('theme',dark?'sun':'moon',dark?'Light mode':'Dark mode','', 'icon',20)+ic('settings','gear','Settings','','icon',20)+B('new',I('plus',19)+'New exam','','btn primary')+'</div></div>'
}
function hero(){
 let n=gap(now,p.exam)
 return '<section class="hero"><div class="heroInner">'+group(B('switch',I('flag',16)+'<span>'+ (st.plans.length>1?st.plans.length+' exams':'Exam roadmap')+'</span>'+I('down',15),'','switch'),p.sample?'<span class="sample">Sample plan</span>':'')+
 '<h1>'+E(p.name)+'</h1><div class="heroMeta">'+I('calendar',17)+fmt(p.exam)+'<i></i>'+I('time',17)+(n>0?n+' days left':n===0?'Exam today':'Exam passed')+'</div><div class="heroActions">'+(page==='board'?B('page',I('calendar')+'Daily planner','home','btn primary'):B('board',I('map')+'View roadmap','','btn primary'))+B('editExam',I('edit',16)+'Edit exam','','btn glass')+'</div></div></section>'
}
function calendarStrip(){
 let start=add(date,-wd(date))
 return '<div class="weekbar">'+row(B('calendar',month(date)+I('down',18),'','month'),group(ic('week','left','Previous week','-7','icon border',16),B('today','Today','','btn sm'),ic('week','right','Next week','7','icon border',16)))+
 '<div class="dates">'+weekdays.map((w,i)=>{
 const d=add(start,i),day=plan.get(d),dots=[...new Set(day.rows.map(x=>x.color))].slice(0,3)
 return B('date','<span>'+w+'</span><b>'+Number(d.slice(-2))+'</b><small>'+(day.cap===0?I('coffee',12):dots.map(c=>'<i class="'+tint(c)+'"></i>').join(''))+'</small>',d,'date '+(date===d?'selected':'')+(d===now?' current':''),long(d))
 }).join('')+'</div></div>'
}
function sess(t,compact=false){
 const k=t.pid+':'+t.key
 return '<div class="task'+(t.complete?' done':'')+'">'+ic('check','check',t.complete?'Reopen '+t.name:'Complete '+t.name,k,'tick',16)+
 B('lesson',emblem({name:t.label,color:t.color})+'<span class="tcopy"><strong>'+E(t.name)+'</strong><span class="sub">'+
 '<b class="'+tint(t.color)+'">'+E(t.label)+'</b><i>·</i>'+E(t.type)+(t.complete?'':'<i>·</i>'+when(t.at))+(t.pid!==p.id?' · '+E(getPlan(t.pid).name):'')+'</span></span>',k,'taskDetail')+
 '<div class="duration">'+I('clock',15)+hrs(t.min)+'</div>'+(t.complete?'<span class="doneMark">'+I('check',16)+'</span>':ic('focus','play','Focus on '+t.name,k,'icon startBtn',16))+ic('detail','dots','Options for '+t.name,k,'icon more',18)+'</div>'
}
function study(){
 const a=plan.get(date),list=a.rows,n=list.filter(t=>t.complete).length
 const note=p.notes[date],exams=st.plans.filter(x=>x.exam===date)
 let rest=a.cap===0,special=exams.map(x=>I('flag')+E(x.name)+' · Exam day').concat(a.h.map(x=>E(x.name)+(x.b-x.a<1440?' · '+when(x.a)+' – '+when(x.b):'')))
 const none=rest?'Time off':date<now?'No sessions logged':date>=p.exam?'No scheduled sessions':date>model.end?'Revision buffer':date<p.start?'Your plan starts '+short(p.start):'No sessions scheduled'
 return '<div class="card daycard">'+calendarStrip()+'<div class="todayhead">'+row('<h2>'+(date===now?'Today’s plan':short(date)+' · Study plan')+'</h2>',B('task',I('plus',17)+'Add task','','btn sm'))+
 '<div class="muted">'+(list.length?n+' of '+list.length+' complete &nbsp;·&nbsp; '+hrs(sum(list.map(x=>x.min)))+' planned':'No tasks')+(st.plans.length>1?' · All exams':'')+'</div></div>'+
 special.map(x=>'<div class="stripe">'+x+'</div>').join('')+
 (list.length?list.map(t=>sess(t)).join(''):'<div class="empty">'+I('coffee',26)+'<h3>'+none+'</h3>'+text(rest?'Study time is blocked on this day.':'Use the time to rest or add a task of your own.')+'</div>')+
 '<div class="dayfoot">'+row(B('note',I('note',16)+(note?'Edit notes':'Daily notes'),'','link'),B('rest',I('coffee',16)+(dayOff()?'Restore study day':'Take day off'),'','link'))+(note?'<p class="note">'+E(note)+'</p>':'')+'</div></div>'
}
function overview(){
 let count=complete(model),den=total(model),pct=percent(model)
 return '<aside class="stack"><div class="card pad"><div class="heading">'+I('target',22)+'<h2>Exam progress</h2></div><div class="summary"><div class="ring" style="--pc:'+pct+'%"><b>'+pct+'%</b></div><div><strong>'+count+' of '+den+' sessions</strong>'+text((den-count)+' remaining · '+p.passes+' pass'+(p.passes===1?'':'es'))+'</div></div><div class="subjects">'+p.subjects.map(s=>{
 let a=model.all.filter(t=>t.sid===s.id&&!p.skip[t.key]),n=a.filter(x=>p.done[x.key]).length
 return '<div>'+row('<div class="name'+tint(s.color)+'"><i></i>'+E(s.name)+'</div>','<span>'+n+' / '+a.length+'</span>')+progress(n,a.length,s.color)+'</div>'
 }).join('')+'</div></div>'+
 '<div class="card pad">'+row('<div class="heading">'+I('clock',20)+'<h2>Availability</h2></div>',ic('availability','edit','Edit availability','','icon',17))+
 '<div class="metrics">'+row(date===now?'Study time today':'Study time · '+short(date),'<b>'+hrs(plan.get(date).cap)+'</b>')+row('Weekly budget','<b>'+hrs(sum(st.week))+'</b>')+row('Exam buffer','<b>'+p.buffer+' days</b>')+'</div>'+B('event',I('event')+'Add event','','btn wide')+link('events','Manage schedule')+'</div></aside>'
}
function render(){
 header();p=active();plan=allocate(st,now);model=p&&plan.byPlan[p.id]
 if(timer&&!plan.byPlan[timer.v.split(':')[0]]?.pending.some(t=>join(t)===timer.v))timer=null
 if(!timer)$('float').innerHTML=''
 let html=!localOK?'<div class="alert">Browser storage unavailable or unreadable. Export a backup before leaving.</div>':''
 if(creating())html+=builder()
 else{
  html+=hero()
  if(plan.missing.length)html+='<div class="alert">'+I('info')+plan.missing.length+' sessions need time before their deadlines. '+link('overflow','Review backlog')+'</div>'
  if(page==='home')html+='<div class="layout">'+study()+overview()+'</div>'
  if(page==='syll')html+=syllabus()
  if(page==='stats')html+=stats()
  if(page==='board')html+=roadmap()
 }
 $('app').classList.toggle('setupMode',creating())
 $('app').innerHTML=html+'<footer>'+row('<span>Daybook · Saved in this browser</span>',group(partnershipLink(),link('settings','Settings & backups'),link('help','How it works'),link('privacy','Privacy')))+'</footer>'
 if(creating())startBuilder()
}
function syllabus(){
 return '<div class="sectionTitle">'+row('<h2>Syllabus</h2>',group(B('bulk',I('plus')+'Paste topics'),B('subject',I('plus')+'Subject','','btn primary')))+text('Edit a topic to change its workload, priority and study notes. Each checkmark records one pass.')+'</div><div class="syllGrid">'+p.subjects.map(s=>{
 const q=model.all.filter(x=>x.sid===s.id&&x.tid&&!p.skip[x.key]),n=q.filter(t=>p.done[t.key]).length
 return '<section class="card subject"><div class="subhead">'+row(group(emblem(s),'<h3>'+E(s.name)+'</h3>'),ic('subject','edit','Edit subject',s.id))+text(s.topics.length+' topics · '+n+' of '+q.length+' sessions completed')+progress(n,q.length,s.color)+'</div>'+
 '<div class="passhead">'+row('Topic',group(...rounds.slice(0,p.passes).map((r,i)=>'<span title="'+r+'">P'+(i+1)+'</span>')))+'</div>'+
 s.topics.map(t=>row(B('topic',(t.priority?I('flag',14):'')+E(t.name),s.id+':'+t.id,'topic'),group(...Array.from({length:p.passes},(_,r)=>{
 const k=keyOf(t,r),sk=p.skip[k]
 return ic(sk?'restore':'check',sk?'refresh':'check',(sk?'Restore ':p.done[k]?'Reopen ':'Complete ')+rounds[r]+' · '+t.name,p.id+':'+k,'tick '+(sk?'skipped':p.done[k]?'checked':''),15)
 })))).join('')+B('topic',I('plus',16)+'Add topic',s.id,'link')+'</section>'
 }).join('')+'</div>'
}
function roadmap(){
 const rows=[...model.placed,...model.done].sort((a,b)=>a.day.localeCompare(b.day)||a.at-b.at),all=Array.from({length:gap(p.start,p.exam)+1},(_,i)=>add(p.start,i)),start=all.findIndex(d=>d>=boardStart),i=start<0?Math.max(0,all.length-14):start
 const dates=all.slice(i,i+14)
 return '<div class="sectionTitle">'+row('<h2>Day-by-day roadmap</h2>',group(B('ics',I('save')+'Calendar file'),B('print','Print')))+text('Study through <b>'+fmt(model.end)+'</b> · '+p.buffer+' clear days before the exam. Select a topic for its study steps.')+'</div>'+
 '<div class="cards">'+rounds.slice(0,p.passes).map((r,j)=>{
 const a=rows.filter(t=>t.r===j),n=a.filter(t=>t.complete).length
 return '<div class="card pad"><h3>Pass '+(j+1)+' · '+r+'</h3>'+text(a.length?short(a[0].day)+' – '+short(a.at(-1).day):'No sessions placed')+progress(n,a.length)+text(n+' of '+a.length+' complete')+'</div>'
 }).join('')+'</div><div class="card pad board">'+row(i?link('period','Earlier',all[Math.max(0,i-14)]):'<span></span>',group(link('period','Current',now),i+14<all.length?link('period','Later',all[i+14]):''))+
 (dates.map(d=>'<div class="datehead">'+row(link('date','Day '+(gap(p.start,d)+1)+' · '+long(d),d),'<span>'+hrs(sum(byDate(d).map(t=>t.min)))+'</span>')+'</div>'+(byDate(d).length?byDate(d).map(t=>sess(t)).join(''):text(d===p.exam?'Exam day · '+E(p.name):d<now?'No study logged.':plan.get(d).cap===0?'Time off · '+E(plan.get(d).h.map(t=>t.name).join(', ')||'Rest day'):d>model.end?'Buffer day · Rest or revisit flagged mistakes.':allRows(d).length?'Study time is assigned to another exam.':'Free day · No scheduled sessions for this exam.'))).join('')||text('Add a topic or free up some time to see sessions.'))+
 (i+14<all.length?B('period','Next 14 days',all[i+14],'btn wide'):'')+'</div>'+
 (model.skipped.length?'<div class="card pad board"><h3>Removed sessions</h3>'+model.skipped.map(t=>row(E(t.name)+' · '+t.type,link('restore','Restore',p.id+':'+t.key))).join('')+'</div>':'')
}
function stats(){
 const days=Array.from({length:7},(_,i)=>add(now,i-6)),counts=days.map(d=>sum(model.done.filter(t=>t.day===d).map(t=>t.min))),mx=Math.max(...counts,60)
 let scores=p.scores.slice().sort((a,b)=>b.day.localeCompare(a.day)),avg=scores.length?Math.round(sum(scores.map(s=>s.score/s.max*100))/scores.length):0
 return '<div class="sectionTitle">'+row('<h2>Progress</h2>',B('report',I('save')+'Weekly report'))+'</div><div class="layout"><div class="stack"><div class="card pad">'+row('<h3>Last seven days</h3>','<b>'+hrs(sum(counts))+' completed</b>')+'<div class="chart">'+days.map((d,i)=>B('date','<small>'+hrs(counts[i])+'</small><div style="height:'+(3+115*counts[i]/mx)+'px"></div>'+weekdays[wd(d)],d,'col')).join('')+'</div>'+text('Includes planned minutes for sessions you checked off.')+'</div><div class="card pad">'+row('<h2>Mock tests</h2>',B('score',I('plus')+'Log test'))+text(scores.length?scores.length+' tests · Average '+avg+'%':'Log a score and note what to practise next.')+scores.map(s=>'<div class="score">'+row('<b>'+E(s.name)+'</b>',group('<b>'+s.score+' / '+s.max+'</b>',ic('score','edit','Edit test',s.id)))+progress(s.score,s.max)+text(fmt(s.day)+' · '+Math.round(100*s.score/s.max)+'%')+'<p class="note">'+E(s.note)+'</p>'+link('reviewTest','Add a practice session',s.id)+'</div>').join('')+'</div><div class="card pad">'+row('<h2>Study journal</h2>',B('note','Add note'))+
 (Object.entries(p.notes).sort(([a],[b])=>b.localeCompare(a)).map(([d,n])=>'<div class="score">'+link('note',fmt(d),d)+'<p class="note">'+E(n)+'</p></div>').join('')||text('Daily notes and mistakes you want to revisit will appear here.'))+'</div></div>'+overview()+'</div>'
}
const field=(name,label,value='',type='text',opts='required maxlength="100"')=>'<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+E(value)+'" '+opts+'></label>'
const num=(name,label,value,min=0,max=360,step=1)=>field(name,label,value,'number','required min="'+min+'" max="'+max+'" step="'+step+'"')
const dateField=(name,label,value,min='2000-01-01',max=add(now,3652))=>field(name,label,value,'date','required min="'+min+'" max="'+max+'"')
const area=(name,label,value='',opt='maxlength="4000"',rows=4)=>'<label>'+label+'<textarea rows="'+rows+'" name="'+name+'" '+opt+'>'+E(value)+'</textarea></label>'
const select=(name,label,ops,value)=>'<label>'+label+'<select name="'+name+'">'+ops.map(([k,l])=>'<option value="'+E(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+E(l)+'</option>').join('')+'</select></label>'
const cb=(name,label,checked)=>'<label class="cb"><input type="checkbox" name="'+name+'" '+(checked?'checked':'')+'>'+label+'</label>'
const titleField=(name,label,value)=>field(name,label,value,'text','required maxlength="100" pattern=".*\\S.*"')
function dialog(title,content,fn,label='Save changes',more='',wide=false){
 modal.className=wide?'wideDialog':''
 modal.innerHTML='<div class="modalHead">'+row('<h2 id="mt">'+E(title)+'</h2>',ic('close','close','Close'))+'</div><form id="form"><div class="modalBody">'+content+'<p class="err" id="err" role="alert"></p></div>'+(fn?'<div class="formFoot">'+row(more||B('close','Cancel'),'<button class="btn primary" type="submit">'+label+'</button>')+'</div>':'')+'</form>'
 $('form').onsubmit=ev=>{ev.preventDefault();if(!fn)return;try{fn(Object.fromEntries(new FormData(ev.target)),ev.target)}catch(error){$('err').textContent=error.message;$('err').scrollIntoView({block:'nearest'})}}
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function ensure(v,s){if(!v)throw Error(s)}
const del=(type,id,label='Remove')=>B('del',I('trash',16)+label,type+':'+id,'link red')
function planFields(x){
 return titleField('name','Exam name',x.name)+pair(dateField('start','Start studying',x.start),dateField('exam','Exam date',x.exam,add(now,1)))+
 pair(select('passes','Syllabus passes',[[1,'1 · Learn'],[2,'2 · Learn, revise'],[3,'3 · Add practice'],[4,'4 · Add recall']],x.passes),num('buffer','Clear days before exam',x.buffer,0,365))+
 '<div class="callout" id="forecast"></div>'
}
function planData(f){
 ensure(f.name.trim(),'Enter an exam name.')
 ensure(f.exam>now&&gap(f.start,f.exam)>+f.buffer&&gap(now,f.exam)>+f.buffer,'Leave at least one study day. Reduce the buffer or choose a later exam date.')
 return {name:f.name.trim(),start:f.start,exam:f.exam,passes:+f.passes,buffer:+f.buffer}
}
function liveDates(){
 const form=$('form')
 const live=()=>{const f=Object.fromEntries(new FormData(form)),el=$('forecast')
 let n=valid(f.exam)&&valid(f.start)?gap(f.start<now?now:f.start,f.exam)-Number(f.buffer):0
 el.textContent=!f.exam?'Choose your own exam date. Dates are not supplied by exam boards.':n>0?n+' calendar days to study, through '+fmt(add(f.exam,-1-Number(f.buffer)))+'.':'Reduce the buffer or choose a later date.'}
 form.addEventListener('input',live);live()
}
function choose(){modal.close();page='new';render();window.scrollTo({top:0})}
function parseLines(s){return toSubjects(outline.parse(s))}
const pasteHint='Use one topic per line or group topics by subject, like <b>History | Ancient India | Medieval India</b>.'
function editExam(){
 dialog('Edit exam',planFields(p)+text('Completed work stays saved. Reducing passes hides their progress until you bring them back.')+cb('reviews','Add short practice on spare study days',p.reviews),
 f=>{const data=planData(f);change(()=>{Object.assign(p,data);p.reviews=!!f.reviews;date=p.start>now?p.start:now},'Exam updated','home')},'Update roadmap',del('plan',p.id,'Delete exam'))
 liveDates()
}
function subjectForm(id){
 const s=subject(p,id)
 dialog(s?'Edit subject':'Add subject',titleField('name','Subject',s?.name||'')+select('color','Colour',['Violet','Teal','Orange','Blue','Pink','Slate','Gold'].map((v,i)=>[i,v]),s?.color??p.subjects.length%7)+area('topics',s?'Add more topics · one per line':'Topics · one per line','','maxlength="20000"')+num('duration','Minutes per new topic',60,10,300,5),
 f=>{const lines=f.topics.split('\n').map(t=>t.trim()).filter(Boolean);ensure(f.name.trim()&&lines.every(t=>t.length<=150),'Check the name and keep each topic within 150 characters.')
 change(()=>{const a=s||makeSubject(f.name.trim(),+f.color);if(!s)p.subjects.push(a);a.name=f.name.trim();a.color=+f.color;a.topics.push(...lines.map(t=>makeTopic(t,+f.duration)))})},s?'Save changes':'Add subject',s?del('subject',id):'')
}
function topicForm(v){
 let [id,k]=v.split(':'),s=subject(p,id),t=s.topics.find(x=>x.id===k)
 dialog(t?'Edit topic':'New topic',text(E(s.name))+field('name','Topic',t?.name||'','text','required maxlength="150"')+pair(num('min','Study minutes',t?.min||60,10,300,5),select('priority','Priority',[[0,'Normal'],[1,'Study earlier']],t?.priority||0))+area('note','Notes, links or study instructions',t?.note)+text('Changing the length updates future passes. Individual session overrides take priority.'),
 f=>{ensure(f.name.trim(),'Enter a topic name.');change(()=>{const a=t||makeTopic(f.name.trim());if(!t)s.topics.push(a);Object.assign(a,{name:f.name.trim(),min:+f.min,priority:+f.priority,note:f.note})})},t?'Update topic':'Add topic',t?del('topic',v):'')
}
const dayOff=()=>st.events.find(t=>t.off&&t.from<=date&&t.to>=date)
function rest(){
 let x=dayOff()
 if(x){change(()=>{st.events=st.events.filter(t=>t!==x);if(x.from<date)st.events.push({...x,id:uid(),to:add(date,-1)});if(x.to>date)st.events.push({...x,id:uid(),from:add(date,1)})},'Study day restored');return}
 dialog('Take the day off',text('Block '+long(date)+' for rest or an emergency. Daybook will reschedule unfinished work across your exams. Completed sessions stay in your history.')+dateField('to','Rest through',date,date),
 f=>change(()=>st.events.push({id:uid(),name:'Day off',off:true,from:date,to:f.to,a:0,b:1440,pad:0}),'Rest time reserved'),'Reserve time')
}
function availability(){
 dialog('Weekly availability',text('Set a shared daily budget for all exams. Enter 0 on days off.')+'<div class="dayInputs">'+weekdays.map((w,i)=>num('m'+i,w+' · min',st.week[i],0,1440,5)).join('')+'</div>'+pair(field('open','Earliest start',hh(st.open),'time','required'),field('close','Finish by',hh(st.close),'time','required'))+text('Sessions start at the earliest free time. Add weekly blocks for classes, meals, travel or exercise. Actual study time is capped by available space.')+link('events','Manage events and weekly blocks'),
 f=>{const open=mins(f.open),close=mins(f.close),week=weekdays.map((_,i)=>+f['m'+i]);ensure(close>open&&sum(week)>0,'Use a same-day time range and set at least one study day.');change(()=>Object.assign(st,{week,open,close}),'Availability saved')})
}
function eventForm(v,weekly=false){
 let list=weekly?st.blocks:st.events,t=list.find(x=>x.id===v),all=t?.a===0&&t?.b===1440
 dialog((t?'Edit ':'Add ')+(weekly?'weekly block':'event'),titleField('name',weekly?'Commitment':'Event name',t?.name||'')+(weekly?'<div class="dayInputs">'+weekdays.map((w,i)=>cb('d'+i,w,t?t.days.includes(i):i<5)).join('')+'</div>':pair(dateField('from','First day',t?.from||date),dateField('to','Last day',t?.to||date)))+
 cb('all','All day',all)+ '<div id="clockFields">'+pair(field('a','Start time',hh(all?540:t?.a??540),'time','required'),field('b','End time',hh(all?960:t?.b??960),'time','required'))+num('pad','Travel buffer each way · minutes',t?.pad??0,0,180)+'</div>'+text('Time is reserved on every selected date, across all your exams.'),
 f=>{
 const a=f.all?0:mins(f.a),b=f.all?1440:mins(f.b),days=weekdays.map((_,i)=>i).filter(i=>f['d'+i])
 ensure(f.name.trim()&&a<b&&(weekly?days.length>0:f.from<=f.to),'Check the event name, days and times. Split overnight events across two days.')
 let obj={name:f.name.trim(),a,b,pad:f.all?0:+f.pad,id:t?.id||uid(),...(weekly?{days}:{from:f.from,to:f.to})}
 change(()=>{if(t)list[list.indexOf(t)]=obj;else list.push(obj)},'Schedule updated')
 },'Save',t?del(weekly?'block':'event',t.id):'')
 const el=$('form').elements
 el.all.onchange=()=>$('clockFields').hidden=el.all.checked;el.all.onchange()
 if(!weekly)el.from.onchange=()=>{if(el.from.value>el.to.value)el.to.value=el.from.value}
}
function events(){
 const list=(a,w)=>a.map(t=>'<div class="score">'+row('<b>'+E(t.name)+'</b>',ic(w?'block':'event','edit','Edit '+t.name,t.id))+text((w?t.days.map(i=>weekdays[i]).join(', '):fmt(t.from)+(t.to!==t.from?' – '+fmt(t.to):''))+' · '+(t.b===1440?'All day':when(t.a)+' – '+when(t.b))+(t.pad?' · '+t.pad+' min buffer':''))+'</div>').join('')||text('Nothing blocked yet.')
 dialog('Schedule',row('<h3>Study hours</h3>',link('availability','Change'))+text(when(st.open)+' – '+when(st.close)+' · '+hrs(sum(st.week))+' per week')+row('<h3>Recurring commitments</h3>',B('block',I('plus')+'Weekly block','','btn sm'))+list(st.blocks,true)+row('<h3>Events & days off</h3>',B('event',I('plus')+'Event','','btn sm'))+list(st.events,false))
}
function calendar(){
 const start=viewMonth.slice(0,7)+'-01',first=add(start,-wd(start))
 dialog('Choose a date',row('<h3>'+month(start)+'</h3>',group(ic('month','left','Previous month',add(start,-1)),ic('month','right','Next month',add(start,32))))+
 '<div class="monthgrid">'+weekdays.map(n=>'<small>'+n+'</small>').join('')+
 Array.from({length:42},(_,i)=>{let d=add(first,i),x=plan.get(d),exam=st.plans.some(q=>q.exam===d)
 return B('date',Number(d.slice(-2))+'<small>'+(exam?I('flag',11):!x.cap?I('coffee',11):x.rows.length?x.rows.length:'')+'</small>',d,'mday '+(d===date?'selected ':d.slice(0,7)!==start.slice(0,7)?'outside ':'')+(exam?'exam':''),long(d))}).join('')+'</div>'+text('Small numbers show sessions. Flags mark exams. Cups mark days off.')+dateField('jump','Jump to a date',date),f=>goDate(f.jump),'Go to date',B('today','Today'))
}
function findTask(v){
 const [pid,k]=v.split(':'),m=plan.byPlan[pid];return [...m.done,...m.placed,...m.all].find(x=>x.key===k)
}
const join=t=>t.pid+':'+t.key
function lesson(v){
 const t=findTask(v)
 if(t.complete)return taskForm(v)
 const n=t.min,first=Math.max(2,Math.round(n*.2)),last=Math.max(2,Math.round(n*.2)),practice=n-first-last
 const name='<b>'+E(t.name)+'</b>'
 const practical=/lab|programming|algorithms|coding|software/i.test(t.label)
 const maths=/physics|mathematics|chemistry|quant|reasoning/i.test(t.label)
 const count=Math.max(1,Math.floor(practice/(maths?6:8)))
 const work=practical?'Build one small example of '+name+'. Predict its output, run it and try two boundary cases.':maths?'Work through '+count+' problems on '+name+'. Show each step, check units and flag anything you guessed.':'Answer '+count+' short questions on '+name+'. Use your own words and add a concrete example to each answer.'
 const ideas=[
 ['Get oriented','Skim your material for '+name+'. Write one question you want to answer.'],
 ['Recall from memory','Close your notes and list the main ideas behind '+name+'. Circle gaps.'],
 ['Plan a timed set','Choose fresh questions on '+name+'. Put solutions out of sight and set a time limit.'],
 ['Reconstruct','Start on a blank page. Write what you remember about '+name+' without prompts.']]
 const step=(n,title,body)=>'<div class="instruction"><b>'+n+' min · '+title+'</b>'+text(body)+'</div>'
 const paper=linkedPaper(t)
 if(paper)return paperLesson(t,v,paper,step)
 dialog(t.name,text(E(getPlan(t.pid).name)+' · '+E(t.label)+' · '+E(t.type))+'<div class="callout">'+fmt(t.day)+' · '+when(t.at)+' – '+when(t.at+t.min)+'</div>'+
 (t.note?'<p class="note">'+E(t.note)+'</p>':'')+
 step(first,...ideas[Math.max(0,t.practice?1:t.r)])+step(practice,t.r===0?'Study and apply':'Active practice',t.r===0?'Read a worked example or explanation. '+work:work)+step(last,'Check and record','Check your work against your source. Write down one mistake or unclear step and how to correct it.')+
 group(B('focus',I('play')+'Focus',v,'btn primary'),B('check',I('check')+'Done',v),B('detail',I('edit')+'Edit session',v)))
}
function taskForm(v='',test){
 let t=v?findTask(v):null,x=t?getPlan(t.pid):p,custom=t?.r===-1
 let fixed=custom||!t||!!x.edits[t.key]?.day,day=t?.day||date
 if(day<now||day<x.start||day>=x.exam)day=x.start>now?x.start:now
 let session=t?.at!=null?fmt(t.day)+' · '+when(t.at)+' – '+when(t.at+t.min):'Unscheduled'
 if(!t&&x.exam<=now){dialog('Exam ended',text('Change the exam date or add a new exam to schedule a task.')+B('editExam','Edit exam'));return}
 if(t?.complete){
  dialog('Completed session','<h3>'+E(t.name)+'</h3>'+text(session)+'<p class="note">'+E(t.note)+'</p>'+B('check',I('refresh')+'Reopen session',v));return
 }
 dialog(t?'Edit session':'Add task',(t?text(E(x.name)+' · '+E(t.type)+' · '+session):text(E(x.name)))+
 field('name','Task',t?.name||(test?'Review '+test.name:''),'text','required maxlength="150"')+
 pair(num('min','Minutes',t?.min||45,10,300,5),!t||custom?select('sid','Subject',[['','General'],...x.subjects.map(s=>[s.id,s.name])],t?.sid??''):select('when','Placement',[['auto','Automatic'],['fixed','Choose date']],fixed?'fixed':'auto'))+
 '<div id="dated">'+dateField('day','Preferred date',day,x.start>now?x.start:now,add(x.exam,-1))+text('If blocked, this moves to the next available day before the exam. Choosing a date can use the exam buffer.')+'</div>'+
 area('note','Instructions or resources',t?.note||test?.note||'')+(t?group(B('focus',I('play')+'Start focus',v),B('check',I('check')+'Complete',v)):''),
 f=>{
 ensure(f.name.trim(),'Enter a name.')
 const data={name:f.name.trim(),min:+f.min,note:f.note}
 if(f.when!=='auto')data.day=f.day
 change(()=>{if(!t)x.extra.push({...data,id:uid(),sid:f.sid});else if(t.practice)x.extra.push({...data,id:t.key,sid:f.sid});else if(custom)Object.assign(x.extra.find(q=>q.id===t.key),data,{sid:f.sid});else x.edits[t.key]=data},'Task saved')
 },t?'Update session':'Add task',t?del('session',v):'')
 const el=$('form').elements
 if(el.when){el.when.onchange=()=>{el.day.disabled=$('dated').hidden=el.when.value==='auto'};el.when.onchange()}
}
function mark(v){
 let t=findTask(v),x=getPlan(t.pid)
 if(!t)return
 const was=x.done[t.key]
 change(()=>{
 if(t.practice)x.extra.push({id:t.key,sid:t.sid,name:t.name,min:t.min,day:t.day,note:t.note})
 if(was)delete x.done[t.key]
 else{
 let d=t.day&&t.day<now?t.day:now
 const a=plan.get(d)
 x.done[t.key]={day:d,min:t.min,at:t.day===d&&Number.isFinite(t.at)?t.at:a.f.find(([u,b])=>b-u>=t.min)?.[0]??Math.max(0,st.close-t.min)}
 }
 },was?'Session reopened':'Session completed')
}
function remove(v){
 let [type,id,k]=v.split(':')
 const detail={plan:'This removes the exam and its study history from this browser.',subject:'This removes every topic in this subject.',topic:'This removes every pass for this topic.',session:'This removes this session from the roadmap.'}
 dialog('Remove '+type+'?',text(detail[type]||'This item will be removed from your plan.'),()=>{
 change(()=>{
 if(type==='plan'){st.plans=st.plans.filter(x=>x.id!==id);st.active=st.plans[0]?.id||'';page='home';date=now}
 if(type==='subject'){p.subjects=p.subjects.filter(x=>x.id!==id);for(let a of p.extra)if(a.sid===id)a.sid=''}
 if(type==='topic'){let a=subject(p,id);a.topics=a.topics.filter(x=>x.id!==k)}
 if(type==='event')st.events=st.events.filter(x=>x.id!==id)
 if(type==='block')st.blocks=st.blocks.filter(x=>x.id!==id)
 if(type==='test')p.scores=p.scores.filter(x=>x.id!==id)
 if(type==='session'){let a=getPlan(id);if(a.extra.some(x=>x.id===k))a.extra=a.extra.filter(x=>x.id!==k);if(k.startsWith('review')||k.includes('_'))a.skip[k]=true}
 },'Removed')},'Remove')
}
function scoreForm(id,exam=p,initialName=''){
 const t=exam.scores.find(x=>x.id===id)
 dialog('Mock test',titleField('name','Test name',t?.name||initialName)+dateField('day','Date taken',t?.day||now,'2000-01-01',now)+pair(num('score','Score',t?.score??0,0,100000,.01),num('max','Maximum marks',t?.max??100,1,100000,.01))+area('note','Mistakes and next steps',t?.note),f=>{
 ensure(f.name.trim()&&+f.score<=+f.max,'Check the score and test name.');change(()=>{const obj={...f,score:+f.score,max:+f.max,id:t?.id||uid()};if(t)Object.assign(t,obj);else exam.scores.push(obj)},'Test saved')
 },'Save result',t?del('test',id):'')
}
function noteForm(d){
 dialog('Daily notes',text(E(p.name)+' · '+fmt(d))+area('note','Ideas, mistakes or reminders',p.notes[d],'maxlength="4000"',7),f=>change(()=>{if(f.note.trim())p.notes[d]=f.note.trim();else delete p.notes[d]},'Notes saved'))
}
function focus(v){
 if(timer&&timer.v!==v&&!confirm('Replace your current focus timer?'))return
 const t=findTask(v);if(!t){timer=null;return}
 if(!timer)timer={v,left:Math.min(t.min,25)*60,until:0}
 dialog('Focus timer','<div class="focus">'+emblem({name:t.label,color:t.color})+'<h2>'+E(t.name)+'</h2><p class="note">'+E(t.note||'Work through the key ideas, then test yourself without notes.')+'</p><div id="count"></div>'+group(...[25,5,t.min].map((n,i)=>B('duration',[ 'Focus · 25m','Break · 5m','Full · '+hrs(n)][i],n,'btn sm')))+group(B('toggle','Start','','btn primary'),B('stop','End timer'),B('finished','Mark done',v))+'</div>')
 tick()
}
function tick(){
 if(!timer){if($('float').firstChild)$('float').innerHTML='';return}
 if(timer.until){timer.left=Math.max(0,Math.ceil((timer.until-Date.now())/1000));if(!timer.left){timer.until=0;notify('Timer finished')}}
 let str=pad(Math.floor(timer.left/60))+':'+pad(timer.left%60)
 const running=timer.until>0
 $('float').innerHTML=modal.open?'':B('focus',I('clock')+str,timer.v,'btn primary')
 if($('count')){$('count').textContent=str;modal.querySelector('[data-a="toggle"]').textContent=running?'Pause':timer.left?'Start':'Restart'}
}
function download(name,body,type='text/plain'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([body],{type:type+';charset=utf-8'}))
 a.download=name;a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
}
function ics(){
 const iso=(d,n)=>add(d,Math.floor(n/1440)).replaceAll('-','')+'T'+hh(n%1440).replace(':','')+'00'
 const esc=s=>s.replaceAll('\\','\\\\').replaceAll(';','\\;').replaceAll(',','\\,').replace(/\r?\n/g,'\\n')
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z')
 let a=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Daybook//Exam planner//EN','BEGIN:VEVENT','UID:'+p.id+'@daybook','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+p.exam.replaceAll('-',''),'SUMMARY:'+esc(p.name)+' exam','END:VEVENT']
 for(let t of model.placed)a.push('BEGIN:VEVENT','UID:'+p.id+'-'+t.key+'@daybook','DTSTAMP:'+stamp,'DTSTART:'+iso(t.day,t.at),'DTEND:'+iso(t.day,t.at+t.min),'SUMMARY:'+esc(p.name+' · '+t.name),'DESCRIPTION:'+esc(t.note||t.type+' · '+t.label),'BEGIN:VALARM','TRIGGER:-PT5M','ACTION:DISPLAY','DESCRIPTION:Study session','END:VALARM','END:VEVENT')
 a.push('END:VCALENDAR','')
 const folded=a.map(l=>{let s='',n=0;for(const c of l){const b=new TextEncoder().encode(c).length;if(n+b>73){s+='\r\n ';n=1}s+=c;n+=b}return s}).join('\r\n')
 download('Daybook-'+p.exam+'.ics',folded,'text/calendar')
}
function report(){
 let a=[p.name,'Week ending '+fmt(now),complete(model)+' of '+total(model)+' sessions completed overall','']
 for(let i=6;i>=0;i--){let d=add(now,-i);a.push(long(d),...model.done.filter(t=>t.day===d).map(t=>t.label+' · '+t.name+' · '+hrs(t.min)),p.notes[d]||'','')}
 a.push('Next up',...model.placed.slice(0,8).map(z=>short(z.day)+' · '+z.name),'Unscheduled',...model.missing.map(t=>t.name+' · '+t.type))
 download('Daybook-week-'+now+'.txt',a.join('\n'))
}
function validate(s){
 const ok=v=>ensure(v,'Invalid Daybook backup. Choose a file exported by this planner.')
 const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const str=x=>typeof x==='string'&&x.length<=5000
 const dateOK=x=>valid(x)&&x>='1990-01-01'&&x<=add(now,3654)
 const id=x=>typeof x==='string'&&/^[a-z0-9]{5,35}$/.test(x)&&!Object.hasOwn(Object.prototype,x)
 const task=t=>str(t.name)&&integer(t.min,10,300)&&str(t.note||'')
 ok(s.version===1&&Array.isArray(s.plans)&&s.plans.length<=30&&s.week.length===7&&s.week.every(x=>integer(x,0,1440))&&integer(s.open,0,1439)&&integer(s.close,s.open+1,1440))
 ok(Array.isArray(s.events)&&Array.isArray(s.blocks))
 for(const a of [...s.events,...s.blocks])ok(id(a.id)&&str(a.name)&&integer(a.a,0,1439)&&integer(a.b,a.a+1,1440)&&integer(a.pad,0,180))
 for(const a of s.events)ok(dateOK(a.from)&&dateOK(a.to)&&a.to>=a.from)
 for(const a of s.blocks)ok(Array.isArray(a.days)&&a.days.every(n=>integer(n,0,6)))
 const seen=new Set()
 for(let x of s.plans){
  ok(id(x.id)&&!seen.has(x.id)&&str(x.name)&&dateOK(x.start)&&dateOK(x.exam)&&x.exam>x.start&&integer(x.buffer,0,365)&&integer(x.passes,1,4))
  seen.add(x.id)
  ok([x.edits,x.skip,x.done,x.notes].every(obj)&&[x.extra,x.scores,x.subjects].every(Array.isArray))
  ok([x.edits,x.skip,x.done].every(z=>Object.keys(z).every(k=>/^[a-z0-9]{5,35}(_[0-3])?$/.test(k)&&!Object.hasOwn(Object.prototype,k))))
  for(let q of x.subjects){
   ok(id(q.id)&&str(q.name)&&integer(q.color,0,6)&&Array.isArray(q.topics))
   for(let t of q.topics)ok(id(t.id)&&task(t)&&integer(t.priority,0,1))
  }
  for(let t of x.extra)ok(id(t.id)&&task(t)&&dateOK(t.day)&&(t.sid===''||id(t.sid)))
  for(let t of Object.values(x.edits))ok(task(t)&&(!t.day||dateOK(t.day))&&Object.keys(t).every(k=>['name','min','note','day'].includes(k)))
  for(let t of Object.values(x.done))ok(dateOK(t.day)&&integer(t.min,10,300)&&integer(t.at,0,1440)&&Object.keys(t).every(k=>['at','min','day'].includes(k)))
  for(let [d,n] of Object.entries(x.notes))ok(dateOK(d)&&str(n))
  for(let t of x.scores)ok(id(t.id)&&str(t.name)&&str(t.note)&&dateOK(t.day)&&Number.isFinite(t.max)&&Number.isFinite(t.score)&&t.max>0)
 }
 ok(!s.plans.length||seen.has(s.active))
 return s
}
function settings(){
 dialog('Settings',row('<h3>Appearance</h3>',B('theme',document.documentElement.dataset.theme==='dark'?'Light mode':'Dark mode'))+group(B('availability','Study hours'),B('events','Events & days off'))+'<hr><h3>Backups</h3>'+text('Each browser saves a separate plan on this device. Export before clearing browser data or switching devices. Anyone using this browser profile can see your plans.')+
 group(B('backup',I('save')+'Export backup'),B('import','Import backup'))+(p?'<hr><h3>Calendar reminders</h3>'+text('Export scheduled sessions and the exam date for '+E(p.name)+'. The file is a snapshot in local time. Replace it in your calendar when the plan changes.')+B('ics','Download calendar (.ics)'):'')+'<hr>'+link('help','How planning works'))
}
$('file').onchange=async ev=>{
 const file=ev.target.files[0];if(!file)return
 ev.target.value=''
 try{
 ensure(file.size<5000000,'Choose a backup under 5 MB.')
 const newState=validate(JSON.parse(await file.text()));allocate(newState,now)
 dialog('Replace your plans?',text('This backup includes '+newState.plans.length+' exams. Importing replaces all exams and events on this browser.'),()=>change(()=>{st=newState;date=now},'Backup imported','home'),'Import backup')
 }catch{dialog('Unable to import',text('Choose a valid Daybook JSON backup under 5 MB. Your plans are unchanged.'))}
}
function goDate(d){if(!valid(d))return;modal.close();page='home';date=d;render()}
function goPage(v){generation?.abort();document.onpointerdown=null;page=v;boardStart=now;modal.close();render();window.scrollTo({top:0})}
function act(a,v){
 switch(a){
 case 'paperResult':{const t=findTask(v);if(t)scoreForm('',getPlan(t.pid),t.name.slice(0,100));break}
 case 'practice':case 'schedulePaper':case 'recallSetup':case 'recallMark':case 'revisit':practiceAction(a,v);break
 case 'privacy':dialog('Your data in Daybook','<h3>Your plans stay in this browser</h3>'+text('Daybook reads syllabi on your device. Topics, schedules, notes and scores are saved in this browser profile. Other people who use the same profile can see them. Export a backup in Settings before clearing site data or changing devices.')+'<h3>When you follow a link</h3>'+text('The hosting provider handles normal web requests. Practice sites have their own privacy rules. We never add your file, exam name, score or schedule to outgoing links.'+(daybookEdition.inquiries?' Sponsored links are labelled. A partner may receive a campaign code when you choose to visit.':'') )+'<h3>Deleting data</h3>'+text('Clear this website’s data in your browser to erase all local plans and cached files.'));break
 case 'new':choose();break

 case 'editExam':editExam();break
 case 'switch':dialog('Your exams',st.plans.map(x=>B('pick','<div><strong>'+E(x.name)+'</strong>'+text(fmt(x.exam)+' · '+percent(plan.byPlan[x.id])+'% complete')+'</div>'+I(x.id===p.id?'check':'right'),x.id,'choice')).join('')+B('new',I('plus')+'New exam','','btn primary wide'));break
 case 'pick':st.active=v;date=now;save();goPage('home');break
 case 'page':goPage(v);break
 case 'date':goDate(v);break
 case 'week':goDate(add(date,+v));break
 case 'today':goDate(now);break
 case 'calendar':viewMonth=date;calendar();break
 case 'month':viewMonth=v;calendar();break
 case 'board':goPage('board');break
 case 'period':boardStart=v;render();document.querySelector('.board').scrollIntoView({block:'start'});break
 case 'subject':subjectForm(v);break
 case 'bulk':dialog('Paste topics',text(pasteHint)+area('lines','New subjects and topics','','required maxlength="50000"',7)+num('min','Minutes per topic',60,10,300,5)+text('Appends new subjects to your current syllabus.'),f=>{let groups=parseLines(f.lines);for(let g of groups)for(let t of g.topics)t.min=+f.min;change(()=>p.subjects.push(...groups),'Topics added')},'Add to syllabus');break
 case 'topic':topicForm(v);break
 case 'availability':availability();break
 case 'events':events();break
 case 'event':case 'block':eventForm(v,a==='block');break
 case 'rest':rest();break
 case 'lesson':lesson(v);break
 case 'task':case 'detail':taskForm(v);break
 case 'reviewTest':taskForm('',p.scores.find(x=>x.id===v));break
 case 'check':if(timer?.v===v)timer=null;mark(v);break
 case 'restore':{let [id,k]=v.split(':');change(()=>delete getPlan(id).skip[k],'Session restored');break}
 case 'note':noteForm(v||date);break
 case 'score':scoreForm(v);break
 case 'report':report();break
 case 'del':remove(v);break
 case 'overflow':dialog('Backlog',text('These sessions could not fit. Increase your time, shorten a session or change the deadline. Check whether earlier passes are complete.')+group(B('availability','Study hours'),B('editExam','Edit current exam'))+plan.missing.map(t=>B('detail','<div><strong>'+E(t.name)+'</strong>'+text(E(getPlan(t.pid).name)+' · '+t.type+' · '+hrs(t.min))+'</div>'+I('edit'),join(t),'choice')).join(''));break
 case 'settings':settings();break
 case 'theme':{let val=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=val;try{localStorage.setItem('studytheme',val)}catch{}header();if(modal.open)settings();break}
 case 'undo':if(undo){st=JSON.parse(undo);undo=null;modal.close();save();render();notify('Change undone')}break
 case 'backup':download('Daybook-'+now+'.json',JSON.stringify(st,null,2),'application/json');break
 case 'import':$('file').click();break
 case 'ics':ics();break
 case 'print':{
 const ps=document.createElement('section');ps.className='print';ps.innerHTML='<h1>'+E(p.name)+'</h1>'+text('Exam on '+fmt(p.exam)+' · '+model.missing.length+' unscheduled sessions')+[...model.done,...model.placed].sort((a,b)=>a.day.localeCompare(b.day)||a.at-b.at).map(t=>'<p>'+fmt(t.day)+' · '+when(t.at)+' · '+E(t.label)+' · '+E(t.name)+' ('+t.type+', '+hrs(t.min)+')'+(t.complete?' ✓':'')+'</p>').join('')+model.missing.map(t=>'<p>Unscheduled · '+E(t.name)+' · '+t.type+'</p>').join('');document.body.append(ps);window.print();ps.remove();break
 }
 case 'focus':focus(v);break
 case 'toggle':if(timer.until)timer.until=0;else timer.until=Date.now()+1000*(timer.left||1500);tick();break
 case 'duration':timer.left=60*+v;timer.until=0;tick();break
 case 'finished':timer=null;tick();mark(v);break
 case 'stop':timer=null;tick();modal.close();break
 case 'close':modal.close();break
 case 'help':dialog('How planning works','<h3>Start with your exam</h3>'+text('Choose or type any exam, enter the date and upload your syllabus. English text recognition is available for images and scanned pages. You can also paste text. Check the extracted list before generating a plan. Names are search suggestions only. Your syllabus determines what you study.')+'<h3>Manage a shared week</h3>'+text('Set your daily minutes and free hours under Availability. Block classes and events under Schedule. Your daily list combines exams. Switch exams above the title to change the syllabus, progress and roadmap.')+'<h3>Keep your plan realistic</h3>'+text('By default, Daybook chooses up to two passes and up to five clear days based on available time. Practice on spare days uses topics from earlier sessions. Change these options in Edit exam. Automatic sessions are placed before your clear days. Manually dated tasks can use those days. Earlier deadlines and chosen dates get priority. Each session needs one uninterrupted slot. If it won’t fit, review Backlog. The day is planned as a whole, so adjust hours or block past time for a late start.')+'<h3>Record your work</h3>'+text('Check off a task when finished. Early completions count today. Unfinished sessions move forward each day. Progress uses completed sessions. Browser storage is local, so export a backup to transfer devices.'));break
 }
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(b)act(b.dataset.a,b.dataset.v)})
setInterval(()=>{if(timer)tick();if(!modal.open&&!creating()&&now!==today()){const d=today();if(date===now)date=d;now=d;render()}},1000)
window.addEventListener('storage',ev=>{if(ev.key===key&&ev.newValue&&!modal.open)try{st=validate(JSON.parse(ev.newValue));undo=null;render()}catch{}})
render()
if(location.hash==='#practice')openPractice()
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{})

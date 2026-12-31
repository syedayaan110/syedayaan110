/* Daybook. Local calendar dates, half-open minute intervals, stable work IDs. */
(function(root){
"use strict";
const pad=n=>String(n).padStart(2,'0')
const today=()=>{const d=new Date();return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
const utc=d=>Date.parse(d+'T00:00:00Z'), add=(d,n)=>new Date(utc(d)+n*86400000).toISOString().slice(0,10), gap=(a,b)=>Math.round((utc(b)-utc(a))/86400000)
const wd=d=>(new Date(utc(d)).getUTCDay()+6)%7
const valid=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(utc(d))&&add(d,0)===d
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36)
const fresh=()=>({version:1,active:'',plans:[],week:[150,150,150,150,150,300,300],open:420,close:1350,blocks:[],events:[]})
const cutoff=p=>add(p.exam,-1-p.buffer)
const rounds=['Learn','Revise','Practice','Recall']
const keyOf=(t,r)=>t.id+'_'+r
const subject=(p,id)=>p.subjects.find(s=>s.id===id)
const sum=a=>a.reduce((n,x)=>n+x,0)
function tasks(p){
 let out=[]
 for(let r=0;r<p.passes;r++){
  let queues=p.subjects.map(s=>s.topics.map((t,i)=>({s,t,i})).sort((a,b)=>b.t.priority-a.t.priority||a.i-b.i))
  const len=Math.max(0,...queues.map(q=>q.length))
  for(let i=0;i<len;i++)for(let q of queues){
   if(!q[i])continue
   const {s,t}=q[i],key=keyOf(t,r)
   out.push({key,pid:p.id,sid:s.id,tid:t.id,label:s.name,color:s.color,name:t.name,min:Math.max(10,5*Math.round(t.min*[1,.6,.8,.45][r]/5)),r,type:rounds[r],note:t.note||'',...p.edits[key]})
  }
 }
 for(const x of p.extra){
  const s=subject(p,x.sid)
  out.push({key:x.id,pid:p.id,sid:x.sid,label:s?.name||'General',color:s?.color??5,r:-1,type:x.due?'Assignment':'Custom',due:x.due,name:x.name,min:x.min,note:x.note||'',day:x.day,...p.edits[x.id]})
 }
 return out
}
function cut(f,a,b){
 if(a>=b)return f
 return f.flatMap(([x,y])=>a>=y||x>=b?[[x,y]]:[[x,Math.min(y,a)],[Math.max(x,b),y]].filter(([u,v])=>u<v))
}
function holds(state,d){
 const kind=state.overrides?.[d]?.kind
 const events=state.events.filter(x=>d>=x.from&&d<=x.to)
 const classes=state.blocks.filter(b=>b.role==='class')
 const useDay=kind==='college'&&!classes.some(b=>b.days.includes(wd(d)))?classes[0]?.days[0]:wd(d)
 const items=state.blocks.filter(b=>b.role==='class'?kind!=='holiday'&&kind!=='rest'&&b.days.includes(useDay):b.days.includes(wd(d)))
  .map(b=>b.role==='class'&&kind==='short'?{...b,b:Math.min(b.b,780)}:b).filter(b=>b.a<b.b)
 const fixed=items.filter(b=>b.role!=='study').concat(events)
 const practice=[]
 for(const b of items.filter(b=>b.role==='study')){
  if(b.log?.[d]||(kind!=='rest'&&b.a>=(state.overrides?.[d]?.after||0)&&!fixed.concat(practice).some(x=>x.a-x.pad<b.b+b.pad&&b.a-b.pad<x.b+x.pad)))practice.push(b)
 }
 return [...fixed,...practice].sort((a,b)=>a.a-b.a)
}
function capacity(s,d){
 const custom=s.overrides?.[d],from=Math.max(s.open,custom?.after||0)
 let f=from<s.close?[[from,s.close]]:[],h=holds(s,d)
 for(let x of h)f=cut(f,Math.max(0,x.a-x.pad),Math.min(1440,x.b+x.pad))
 let cap=Math.min(custom?.cap??s.week[wd(d)],sum(f.map(([a,b])=>b-a)))
 return {d,f,h,cap,left:cap,rows:[]}
}
function allocate(state,now=today()){
 const byDay=new Map(),byPlan={},missing=[],ordered=[]
 function get(d){if(!byDay.has(d))byDay.set(d,capacity(state,d));return byDay.get(d)}
 let last=now
 for(const p of state.plans){
  const all=tasks(p),pending=[],done=[],skipped=[]
  const end=cutoff(p),begin=p.start>now?p.start:now
  const model={p,all,pending,done,skipped,end,begin,placed:[],missing:[],index:0,assigned:0,free:0,used:0,earliest:new Map(),fixed:new Map()}
  byPlan[p.id]=model;ordered.push(model)
  if(p.exam>last)last=p.exam
  for(const t of all){
   const log=p.done[t.key]
   if(log){
    let day=get(log.day),row={...t,...log,complete:true}
    day.rows.push(row);day.left=Math.max(0,day.left-row.min)
    day.f=cut(day.f,log.at,log.at+log.min);done.push(row)
   }else if(p.skip[t.key])skipped.push(t)
   else pending.push(t)
  }
 }
 ordered.sort((a,b)=>a.end.localeCompare(b.end))
 const fit=(day,t)=>day.left>=t.min&&day.f.some(([a,b])=>b-a>=t.min)
 function place(model,t,day){
  const [a]=day.f.find(([a,b])=>b-a>=t.min)
  const row={...t,desired:t.day||'',day:day.d,at:a,complete:false}
  day.f=cut(day.f,a,a+t.min);day.left-=t.min
  day.rows.push(row);model.placed.push(row)
  if(t.tid){
   model.earliest.set(t.key,day.d)
   if(t.day)model.fixed.set(t.key,day.d)
  }
 }
 const fail=(m,t)=>{m.missing.push(t);missing.push(t)}
 function follows(m,t,d){
  if(!t.tid)return true
  for(let r=0;r<m.p.passes;r++){
   const key=t.tid+'_'+r
   if(r<t.r&&!m.p.done[key]&&!m.p.skip[key]&&(!m.earliest.has(key)||m.earliest.get(key)>d))return false
   if(r>t.r&&m.fixed.has(key)&&m.fixed.get(key)<=d)return false
  }
  return true
 }
 // A date chosen by the student takes precedence over automatic milestones.
 for(let m of ordered){
  m.auto=[]
  for(let t of [...m.pending].sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))){
   if(!t.day){m.auto.push(t);continue}
   let d=[t.day,m.begin].sort().pop()
   if(t.tid)for(let r=0;r<t.r;r++){const prev=m.fixed.get(t.tid+'_'+r);if(prev&&prev>d)d=prev}
   const stop=t.due&&t.due<m.p.exam?add(t.due,1):m.p.exam
   while(d<stop&&!fit(get(d),t))d=add(d,1)
   if(d<stop)place(m,t,get(d));else fail(m,t)
  }
  m.total=sum(m.auto.map(t=>t.min))
  // Keep the pace anchored to the last actual study day, including missed opportunities.
  let anchor=m.done.reduce((a,t)=>a>t.day?a:t.day,add(m.p.start,-1))
  for(let d=add(anchor,1);d<now&&d<=m.end;d=add(d,1)){
   let past=get(d).left
   m.free+=past;m.used+=past
  }
 }
 let daily=[]
 for(let d=now;d<last;d=add(d,1)){
  const day=get(d);daily.push(day)
  for(const m of ordered)if(d>=m.begin&&d<=m.end)m.free+=day.left
 }
 // Pace against available minutes, then use spare time if a deadline is tight.
 for(const day of daily){
  const open=ordered.filter(m=>m.begin<=day.d&&day.d<=m.end&&m.index<m.auto.length)
  const before=day.left
  for(let m of open){
   m.used+=before
   m.target=m.total*m.used/(m.free||1)
   if(!m.done.length&&!m.assigned&&m.auto.length)m.target=Math.max(m.target,m.auto[0].min*.5)
   // Introduce several different topics before rotating recall on longer plans.
   if(m.p.reviews&&m.auto[m.index]?.r===0&&m.index+m.done.length<5&&!m.done.some(t=>t.day===day.d))
    m.target=Math.max(m.target,m.assigned+m.auto[m.index].min*.45)
  }
  function take(m,forced){
   const arr=m.auto,i=m.index
   if(i>=arr.length||day.left<10)return false
   const r=arr[i].r
   if(!forced&&m.assigned>=m.target-.35*arr[i].min)return false
   let j=i
   while(j<arr.length&&arr[j].r===r&&(!fit(day,arr[j])||!follows(m,arr[j],day.d)))j++
   if(j>=arr.length||arr[j].r!==r)return false
   const t=arr[j];if(j!==i){arr.splice(j,1);arr.splice(i,0,t)}
   place(m,t,day);m.assigned+=t.min;m.index++
   return true
  }
  for(const m of open)while(take(m,false)){}
  let need=0
  for(const m of open){
   need+=m.total-m.assigned
   let slack=m.free-m.used-need
   if(need>0&&slack<Math.max(60,need*.12)){
    for(const q of open){
     while(q.end<=m.end&&slack<Math.max(60,need*.12)&&take(q,true)){
      const n=q.auto[q.index-1].min;need-=n;slack+=n
     }
    }
   }
  }
 }
 // Recover earlier gaps when later windows became too short. Keep pass order.
 for(let m of ordered){
  const tail=m.auto.slice(m.index)
  let idx=0
  for(let t of tail){
   let prev=m.placed.filter(z=>!z.desired&&z.r<t.r).reduce((d,z)=>d<z.day?z.day:d,m.begin)
   let j=idx
   while(j<daily.length&&daily[j].d<=m.end&&(daily[j].d<prev||!fit(daily[j],t)||!follows(m,t,daily[j].d)))j++
   if(j<daily.length&&daily[j].d<=m.end){place(m,t,daily[j]);idx=j}
   else fail(m,t)
  }
  m.placed.sort((x,y)=>x.day.localeCompare(y.day)||x.at-y.at)
 }
 // Optional practice occupies only empty days, after every exam has its core time.
 for(const m of ordered){
  if(!m.p.reviews)continue
  const planned=[...m.placed,...m.done].sort((a,b)=>a.day.localeCompare(b.day))
  const occupied=new Set(planned.map(t=>t.day)),source=[],seen=new Set(),keys=new Set(m.all.map(t=>t.key))
  let cursor=0
  for(const day of daily){
   if(day.d<m.begin||day.d>m.end)continue
   while(cursor<planned.length&&planned[cursor].day<day.d){
    const t=planned[cursor++]
    if(t.tid&&!seen.has(t.tid)){source.push(t);seen.add(t.tid)}
   }
   if(!source.length||occupied.has(day.d)||day.left<10)continue
   const min=Math.min(30,5*Math.floor(day.left/5),Math.max(0,...day.f.map(([a,b])=>5*Math.floor((b-a)/5))))
   const key='review'+day.d.replaceAll('-','')
   if(keys.has(key)||min<10)continue
   const number=gap(m.p.start,day.d)
   const src=source[(number+Math.floor(number/7))%source.length]
   const [type,note]=number%7===6&&source.length>=2?['Mini mock','Use a timed set on '+src.name+' and '+source[(source.indexOf(src)+1)%source.length].name+'. Reserve five minutes to mark your answers and note mistakes.']:[
    ['Quick quiz','Write four short questions from this topic. Answer them without notes, then correct each answer.'],
    ['Active recall','Write down the main ideas from memory. Compare with the syllabus and add the two points you missed.'],
    ['Timed practice','Pick a past-paper or exercise question on this topic. Solve it against the clock and mark the step that took longest.'],
    ['Error review','Revisit your last mistake on this topic. Explain the correction, then try a similar exercise.'],
    ['Teach back','Explain this topic aloud in plain language and illustrate it with an example. Fill in gaps using your notes.']
   ][number%5]
   const t={key,pid:m.p.id,sid:src.sid,label:src.label,color:src.color,name:src.name,min,r:-1,type,note,practice:true}
   m.all.push(t)
   if(m.p.skip[key]){m.skipped.push(t);continue}
   m.pending.push(t);place(m,t,day)
  }
  m.placed.sort((a,b)=>a.day.localeCompare(b.day)||a.at-b.at)
 }
 for(let d of byDay.values())d.rows.sort((x,y)=>x.at-y.at)
 return {get,byPlan,missing,byDay}
}
root.Planner={today,add,gap,wd,valid,uid,fresh,cutoff,rounds,keyOf,subject,sum,tasks,cut,holds,capacity,allocate,pad}
})(typeof module!=='undefined'?module.exports:window);

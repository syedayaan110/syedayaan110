const assert=require('node:assert/strict')
const fs=require('node:fs')
global.Planner=require('./dist/engine.js').Planner
const {fresh,uid,allocate,add,capacity,holds}=Planner
const Life=require('./dist/life.js')
const src=['life','models','exams','syllabus','builder','studio','app'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n;\n')
const {makePlan,makeSubject,validate}=new Function('Planner','document','localStorage','window','setInterval','navigator',src.slice(0,src.lastIndexOf('\nrender()'))+';now="2026-12-31";return {makePlan,makeSubject,validate}')(Planner,{getElementById(){return {}},addEventListener(){}},{getItem(){}},{addEventListener(){}},()=>{},{})
const d='2026-12-31',s=Life.addPreset(fresh()),x=makePlan('General exam',d)
x.exam=add(d,15);x.subjects=[makeSubject('First module',1,['Units','Motion','Light','Sound','Heat','Gases'])]
s.plans=[x];s.active=x.id
const next=add(d,1),goal=s.blocks.find(b=>b.steps)
assert.equal(holds(s,d).filter(h=>h.role==='study').length,2)
assert.equal(capacity(s,d).cap,150)
assert(!capacity(s,d).f.some(([a,b])=>a<960&&b>540))
s.overrides={[d]:{kind:'holiday',cap:300,after:420}}
assert(!holds(s,d).some(b=>b.role==='class'))
assert.equal(capacity(s,d).cap,300)
s.overrides[d]={kind:'short',cap:180,after:420}
assert.equal(holds(s,d).find(b=>b.role==='class').b,780)
s.events=[{id:uid(),a:960,b:1080,pad:5,from:d,to:d,name:'Fest'}]
assert.equal(holds(s,d).filter(h=>h.role==='study').length,1)
assert.equal(holds(s,next).filter(h=>h.role==='study').length,2)
s.overrides[d]={kind:'normal',cap:150,after:1110}
assert.equal(holds(s,d).filter(h=>h.role==='study').length,0)
assert(allocate(s,d).get(d).rows.every(t=>t.at>=1110))
s.overrides[d]={kind:'rest',cap:0,after:0}
assert.equal(capacity(s,d).cap,0)
assert.equal(allocate(s,d).get(d).rows.length,0)
assert.equal(holds(s,d).some(b=>b.role==='study'),false)
const t={id:uid(),day:d,due:d,min:30,note:'',name:'Project',sid:''}
x.extra.push(t)
assert(allocate(s,d).missing.some(v=>v.key===t.id))
t.due=next
const schedule=allocate(s,d)
assert.equal(schedule.byPlan[x.id].placed.find(v=>v.key===t.id).day,next)
const first=schedule.byPlan[x.id].placed.find(v=>v.r===0)
x.done[first.key]={day:d,at:545,min:30}
assert.equal(allocate(s,d).get(d).rows[0].complete,true)
assert.match(Life.goalStep(goal,next),/Lesson 1 /)
goal.log={[d]:60}
assert.match(Life.goalStep(goal,next),/Lesson 2 /)
assert.equal(Life.progress(s,d).minutes,90)
assert.equal(holds(s,d).filter(h=>h.role==='study').length,1)
const c={id:uid(),name:'English',held:20,present:14,goal:75,log:{}}
assert.equal(Life.register(c,d).margin,4)
c.log[next]={held:4,present:4}
assert.equal(Life.register(c,d).margin,4)
assert.equal(Life.register(c,next).margin,0)
assert.equal(Life.register({...c,present:18},d).margin,4)
assert.equal(Life.register({...c,goal:100},d).margin,null)
s.courses=[c]
let card={id:uid(),front:'Question',back:'Answer',level:0,due:d}
for(const interval of [1,3,7,14,30,60,60]){
 const previous=card.due
 card=Life.grade(card,true,previous)
 assert.equal(Planner.gap(previous,card.due),interval)
}
card=Life.grade(card,false,d)
assert.equal(card.level,0)
assert.equal(card.due,next)
x.deck=[card]
const copy=JSON.parse(JSON.stringify(s))
assert.deepEqual(validate(copy),copy)
assert.throws(()=>validate({...copy,reminder:1500}))
assert.throws(()=>validate({...copy,courses:[{...c,present:23}]}))
assert.throws(()=>validate({...copy,overrides:{bad:{}}}))
for(let offset=0;offset<7;offset++){
 const start=add(d,offset),sample=Life.addPreset(fresh())
 const ex=makePlan('Exam',start);ex.exam=add(start,25)
 ex.subjects=[makeSubject('Test',1,Array.from({length:28},(_,i)=>'Lesson '+i))]
 sample.plans.push(ex);sample.active=ex.id
 const q=allocate(sample,start)
 for(const [day,info] of q.byDay){
  assert(info.left>=0)
  let end=sample.open
  for(const r of info.rows){
   assert(r.at>=end&&r.at+r.min<=sample.close)
   assert(!info.h.some(b=>r.at<b.b+b.pad&&r.at+r.min>b.a-b.pad))
   end=r.at+r.min
  }
 }
}
console.log('Dynamic schedule, recurring goals, assignments, attendance, review intervals, conflict checks and backup validation passed.')

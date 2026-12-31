const assert=require('node:assert/strict'),Planner=require('./dist/engine.js').Planner,fs=require('node:fs')
const {fresh,add,wd,cutoff,keyOf,uid,allocate,tasks,sum}=Planner
const src=['life','models','exams','syllabus','builder','app'].map(f=>fs.readFileSync('./dist/'+f+'.js','utf8')).join('\n;\n')
const {makePlan,makeSubject,autoSet,examsList,lookup,validate,outline,parseLines}=new Function('Planner','document','localStorage','window','setInterval','navigator',src.slice(0,src.lastIndexOf('\nrender()'))+';now="2026-12-31";return {makePlan,makeSubject,autoSet,examsList,lookup,validate,outline,parseLines}')(Planner,{getElementById(){return {}},addEventListener(){}},{getItem(){}},{addEventListener(){}},()=>{},{})
let tests=0,days=0
function verify(s,now){
 const r=allocate(s,now);tests++
 for(let [d,a] of r.byDay){
  ++days
  let prev=null
  assert(sum(a.rows.filter(t=>!t.complete).map(t=>t.min))<=Math.max(0,a.cap-sum(a.rows.filter(t=>t.complete).map(t=>t.min))))
  for(const t of a.rows){
   if(!t.complete){
    const p=r.byPlan[t.pid].p
    assert(d>=now&&d>=p.start&&d<p.exam)
    if(!t.desired)assert(d<=cutoff(p))
    assert(t.at>=s.open&&t.at+t.min<=s.close)
    for(const v of a.h)assert(t.at>=v.b+v.pad||t.at+t.min<=v.a-v.pad)
    for(const q of a.rows)if(q!==t)assert(q.at+q.min<=t.at||t.at+t.min<=q.at)
   }
   prev=t
  }
 }
 for(const m of Object.values(r.byPlan)){
  let all=[...m.done,...m.skipped,...m.placed,...m.missing]
  assert.equal(all.length,m.all.length)
  assert.equal(new Set(all.map(t=>t.key)).size,m.all.length)
  const seq=new Map()
  for(let t of m.placed)if(t.tid&&!t.desired){
   for(let j=0;j<t.r;j++){let key=t.tid+'_'+j;assert(seq.has(key)||m.p.done[key]||m.p.skip[key]||m.fixed.get(key)<=t.day,'Missing prerequisite for '+t.name)}
   seq.set(t.key,true)
  }
 }
 return r
}
const d='2026-12-31'
function freshPlan(name,days=75){
 const p=makePlan(name,d);p.exam=add(d,days)
 p.subjects=[makeSubject('Custom class',1,['First','Second','Third','Fourth'])]
 return p
}
assert(examsList.length>100)
assert.equal(examsList.length,new Set(examsList.map(t=>t.name)).size)
const input='Economics\n1. Supply and demand\n2. Inflation\n3. Markets\nHistory\n1. Early civilisations\n2. World history\n3. Indian independence'
const groups=outline.parse(input)
assert.deepEqual(groups.map(g=>g.name),['Economics','History'])
assert.deepEqual(outline.parse(outline.asText(groups)),groups)
assert.equal(outline.parse('Subject,Topic\nFinance,Interest\nFinance,Savings',true)[0].topics.length,2)
assert.equal(outline.parse('भौतिक विज्ञान: प्रकाश, तरंगें')[0].topics.length,2)
assert.throws(()=>outline.parse('   '))
for(let {name} of examsList){
 assert(lookup(name).some(x=>x.name===name))
 let s=fresh(),p=freshPlan(name,32)
 p.subjects=parseLines(input);p.reviews=true
 autoSet(s,p,6,0,'auto')
 s.plans.push(p);s.active=p.id
 let data=verify(s,d)
 assert.equal(data.missing.length,0)
 assert.equal(data.byPlan[p.id].placed.filter(t=>t.r>=0).length,12)
 for(let x=d;x<=cutoff(p);x=add(x,1))assert(data.get(x).rows.length)
 assert(data.byPlan[p.id].placed.every(t=>groups.some(g=>g.topics.includes(t.name))))
 for(let x=add(cutoff(p),1);x<p.exam;x=add(x,1))assert.equal(data.get(x).rows.length,0)
 assert.deepEqual(validate(JSON.parse(JSON.stringify(s))),s)
}
for(const name of ['Regional test','University 2027','Custom skills final']){
 for(let variation=0;variation<15;variation++){
  const s=fresh(),p=freshPlan(name,10+6*variation)
  p.passes=1+variation%4;p.buffer=variation%7
  s.plans.push(p)
  if(variation%3)s.plans.push(freshPlan('',10+variation*2))
  if(variation%2)s.blocks.push({days:[0,1,2,3,4],a:540,b:960,pad:20},{days:[0,1,2,3,4,5],a:1080,b:1200,pad:10})
  s.events.push({from:add(d,2),to:add(d,5),a:0,b:1440,pad:0},{from:add(d,8),to:add(d,12),a:420,b:680,pad:25})
  if(variation%4===0)s.week[0]=0
  const t=p.subjects[0].topics[0]
  if(variation%3===0)p.edits[keyOf(t,0)]={day:add(d,6),name:'Pinned',min:45,note:''}
  if(variation%4===2)p.done[keyOf(t,0)]={day:d,at:440,min:60}
  p.extra.push({id:uid(),day:add(d,2),min:35,name:'Lab exam',sid:''})
  let r=verify(s,d)
  assert(!r.get(add(d,2)).rows.length)
  if(variation>9&&p.passes<=2)assert.equal(r.missing.length,0)
 }
}
const a=fresh(),x=freshPlan('',60);a.plans=[x]
let r=verify(a,d);assert(r.get(d).rows.length)
let orig=r.byPlan[x.id].placed.map(x=>x.day)
x.exam=add(d,22);r=verify(a,d);assert.notDeepEqual(orig,r.byPlan[x.id].placed.map(t=>t.day))
x.subjects[0].topics.length=3;r=verify(a,d);assert.equal(r.byPlan[x.id].all.length,6)
a.week.fill(5);r=verify(a,d);assert.equal(r.missing.length,6)
assert.equal(parseLines('Micro | Costs | Profit\nMacro: Trade, GDP\nSide topic').length,3)
let broken=structuredClone(a);broken.plans[0].subjects[0].color=300;assert.throws(()=>validate(broken))
for(let n of [1,2,3,4,5,6,7,8,10,20,40,60,100,250,400]){
 const st=fresh(),p=freshPlan('Independent entrance test',n)
 p.reviews=true
 p.subjects=parseLines(input)
 autoSet(st,p,6,0,'auto')
 assert(cutoff(p)>=d)
 st.plans.push(p)
 const plan=verify(st,d)
 assert.equal(plan.missing.length,0)
}
console.log({tests,days,directory:examsList.length})

/* Optional extensions to existing Daybook v1 plans. All dates are local calendar days. */
const Life=(()=>{
 const {uid,add,gap,sum,valid,wd}=Planner
 const modes={normal:'Regular day',college:'College day',holiday:'Holiday',short:'Half day',fest:'Fest or event',light:'Low energy',rest:'Emergency rest'}
 const intervals=[1,3,7,14,30,60]
 const coding=['Run a Python file and print a greeting','Use input and variables for a unit converter','Calculate a bill with numbers and rounding','Use conditions to classify a score','Validate a date with boolean expressions','Write a loop to total a week of study time','Generate multiplication tables with nested loops','Format and search strings in a sentence','Find the highest and lowest score in a list','Remove duplicates with sets','Count word frequencies with a dictionary','Refactor the converter into functions','Handle invalid inputs with exceptions','Read and write notes in a text file','Save and load a JSON study log','Build a command-line quiz','Test your quiz with edge cases','Split the quiz into reusable modules','Add a score history and improve the interface','Document your project and run it from a clean folder']
 function goalStep(block,d){
  const steps=block.steps||[]
  if(!steps.length)return ''
  const i=Object.keys(block.log||{}).filter(day=>day<d).length
  return i<steps.length?'Lesson '+(i+1)+' · '+steps[i]:'Sequence complete · Revisit challenging lessons'
 }
 const preset=()=>{
  const every=[0,1,2,3,4,5,6]
  return [
   ['Classes',540,960,'class',every.slice(0,5)],['Breakfast',480,510],['Lunch',780,810],
   ['Tea break',1050,1065],['Gym',1080,1200,'fixed',every.slice(0,6)],['Dinner',1260,1290],
   ['Programming',420,480,'study'],['Semester revision',960,1020,'study']
  ].map(([name,a,b,role='fixed',days=every])=>({name,id:uid(),a,b,pad:0,role,days,template:true,...(name==='Programming'?{steps:coding}:{})}))
 }
 function addPreset(s,selected=preset()){
  return {...s,open:Math.min(420,s.open),close:Math.max(1410,s.close),blocks:[...s.blocks,...selected]}
 }
 function progress(s,date){
  let minutes=0,count=0
  for(const x of s.plans)for(const v of Object.values(x.done))if(v.day===date){minutes+=v.min;count++}
  for(const b of s.blocks)if(b.role==='study'&&b.log?.[date]){minutes+=b.log[date];count++}
  return {minutes,count}
 }
 function register(c,through){
  let held=c.held,present=c.present
  for(const [d,x] of Object.entries(c.log))if(d<=through){held+=x.held;present+=x.present}
  const safe=100*present>=held*c.goal
  const margin=safe?Math.floor((present*100-held*c.goal)/c.goal):c.goal===100?null:Math.ceil((held*c.goal-100*present)/(100-c.goal))
  return {held,present,pct:held?100*present/held:null,margin,safe}
 }
 function grade(card,good,now){
  const level=good?Math.min(intervals.length,card.level+1):0
  return {...card,level,last:now,due:add(now,good?intervals[level-1]:1)}
 }
 function saved(s,{ok,obj,id,integer,str,dateOK}){
  const optional=(x,test)=>x===undefined||test(x)
  const map=(x,test)=>obj(x)&&Object.entries(x).every(([d,v])=>dateOK(d)&&test(v))
  ok(optional(s.overrides,x=>map(x,r=>obj(r)&&Object.hasOwn(modes,r.kind)&&integer(r.cap,0,1440)&&(r.kind!=='rest'||r.cap===0)&&integer(r.after,0,1439))))
  ok(optional(s.reminder,x=>integer(x,0,1439)))
  for(const b of s.blocks){
   ok(optional(b.steps,x=>Array.isArray(x)&&x.length<=500&&x.every(str)))
   ok(optional(b.role,x=>['class','fixed','study'].includes(x))&&optional(b.log,x=>map(x,m=>integer(m,1,1440))))
  }
  const roll=c=>obj(c)&&integer(c.held,0,100000)&&integer(c.present,0,c.held)
  ok(optional(s.courses,c=>Array.isArray(c)&&c.length<=1000&&c.every(x=>roll(x)&&id(x.id)&&str(x.name)&&integer(x.goal,1,100)&&map(x.log,roll))))
  for(const p of s.plans){
   ok(optional(p.goal,x=>integer(x,1,100)))
   ok(optional(p.deck,x=>Array.isArray(x)&&x.length<=5000&&x.every(c=>obj(c)&&id(c.id)&&str(c.front)&&str(c.back)&&integer(c.level,0,6)&&dateOK(c.due)&&optional(c.last,dateOK))))
   for(const t of p.extra)ok(optional(t.due,dateOK))
  }
 }
 return {modes,goalStep,preset,addPreset,progress,register,grade,saved}
})()
if(typeof module!=='undefined')module.exports=Life

// Official links open only after a student chooses one. No student data is appended.
const practiceLibrary = [
 ['NTA','Exam interface practice','Mock test','JEE Main, NEET UG, CUET UG, UGC NET, NTA','Explore the computer-based test controls. Pick a paper on the NTA site.','https://nta.ac.in/Quiz'],
 ['NTA','National Test Abhyas','Mock test','JEE Main, NEET UG','Use the NTA practice app for timed papers. App setup may be required.','https://nta.ac.in/Abhyas'],
 ['UPSC','Previous question papers','Past papers','UPSC, Civil Services, CSE, NDA, CDS, CAPF, IFS, Engineering Services','Choose an exam and year, then download a paper for a timed attempt.','https://upsc.gov.in/examinations/previous-question-papers'],
 ['CBSE','Class 10 and 12 papers','Past papers','CBSE, Class 10, Class 12, X, XII','Find board exam papers by class, session and subject.','https://www.cbse.gov.in/cbsenew/question-paper.html'],
 ['IIT','JEE Advanced archive','Past papers','JEE Advanced','Pick a year and try Paper 1 or Paper 2 under timed conditions.','https://jeeadv.ac.in/archive.html'],
 ['GATE','GATE paper archive','Past papers','GATE','Browse the IIT Guwahati archive for your paper code.','https://gate2026.iitg.ac.in/download.html'],
 ['ICAI','Chartered Accountancy papers','Past papers','ICAI, CA Foundation, CA Intermediate, CA Final','Choose the applicable course and scheme before downloading a paper.','https://www.icai.org/post/question-papers']
].map(([provider,title,kind,exams,detail,url],i)=>({provider,title,kind,exams:exams.split(', '),detail,url,id:'r'+i}))

const seriesKey=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function matchExam(series,exam){
 const q=' '+seriesKey(exam)+' '
 return series.exams.some(e=>q.includes(' '+seriesKey(e)+' '))
}
function offerFor(c,date,approvedHosts){
 try{
  const clean=v=>typeof v==='string'&&v.trim().length>0&&v.length<=220
  if(!c||![c.provider,c.title,c.detail,c.price,c.campaign].every(clean)||
   !['sponsored','affiliate','sample'].includes(c.type)||!/^[-a-z0-9_]{1,60}$/.test(c.campaign)||
   !Array.isArray(c.exams)||!c.exams.length||!c.exams.every(clean)||
   !Planner.valid(c.start)||!Planner.valid(c.end)||date<c.start||date>c.end||
   (c.code&&!clean(c.code)))return null
  const u=new URL(c.url)
  if(u.protocol!=='https:'||u.username||u.password||u.port||!approvedHosts.includes(u.hostname))return null
  if(!c.preserveURL&&c.type!=='sample'){
   u.searchParams.set('utm_source','daybook')
   u.searchParams.set('utm_medium',c.type)
   u.searchParams.set('utm_campaign',c.campaign)
  }
  return {...c,url:c.preserveURL?c.url:u.href,kind:'Test series',id:'deal-'+c.campaign,paid:c.type!=='sample',partner:true}
 }catch{return null}
}
function availableSeries(config,day){
 if(!config.enabled)return practiceLibrary
 return practiceLibrary.concat(config.offers.map(o=>offerFor(o,day,config.hosts)).filter(Boolean))
}
if(typeof module!=='undefined')module.exports={practiceLibrary,offerFor,availableSeries,matchExam}

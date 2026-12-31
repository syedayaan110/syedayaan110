const makeTopic=(name,min=60)=>({id:Planner.uid(),name,min,priority:0,note:''})
const makeSubject=(name,color,topics=[])=>({id:Planner.uid(),name,color:color%7,topics:topics.map((v,i)=>makeTopic(v,[60,45,45,60][i%4]))})
function makePlan(kind,now){
 const {uid,add}=Planner
 return {id:uid(),name:kind||'',start:now,exam:'',passes:2,buffer:5,edits:{},extra:[],done:{},skip:{},notes:{},scores:[],subjects:[]}
}

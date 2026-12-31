'use strict'
const el=id=>document.getElementById(id)
el('pitch').onsubmit=e=>{
 e.preventDefault()
 const values=Object.fromEntries(new FormData(e.currentTarget))
 const {org,exams,type,url,terms}=values
 if(Object.values(values).some(v=>!v.trim())){el('warning').textContent='Complete all fields to prepare a message.';return}
 let u
 try{u=new URL(url)}catch{}
 if(!u||u.protocol!=='https:'||u.username||u.password){el('warning').textContent='Use a public HTTPS link without credentials.';return}
 el('warning').textContent=''
 el('message').value=['Hi Ayaan,','I represent '+org.trim()+'. We’d like to discuss a Daybook collaboration for '+exams.trim()+'.',type+'\n'+terms.trim(),'Sample or website\n'+u.href,'Could we discuss a pilot and how to measure the results?'].join('\n\n')
 el('draftForm').hidden=true
 el('preview').hidden=false
 el('copied').textContent=''
 el('message').focus()
}
el('edit').onclick=()=>{el('preview').hidden=true;el('draftForm').hidden=false;el('pitch').elements.org.focus()}
el('copy').onclick=async()=>{
 const message=el('message')
 try{await navigator.clipboard.writeText(message.value);el('copied').textContent='Copied. Paste it on LinkedIn to send.'}
 catch{message.select();el('copied').textContent='Select Copy on your device, then paste the message on LinkedIn.'}
}

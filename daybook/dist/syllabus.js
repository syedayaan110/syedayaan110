// Text and document extraction runs on the visitor's device.
const outline=(()=>{
 const tidy=v=>v.normalize('NFC').replace(/[\u200B\uFEFF\u00AD]/g,'').replace(/[\u00a0 \t]+/g,' ').trim()
 const unmark=s=>tidy(s).replace(/^(?:(?:[-—*▪⁃●•◦✓►❖]+|\(?\d{1,3}(?:\.\d+)*[.)\]:-]|\([ivxlcdm]{1,5}\)|[a-z]\))\s*)+/i,'').replace(/\*\*/g,'').trim()
 const section=/^(?:subject|paper|part|section|module|unit|chapter|lesson|block|खंड|इकाई|अध्याय|विषय)\b\s*[-–—.:#]*\s*(?:[ivxlcdm]{1,6}|[a-z]|[0-9०-९]+)?\s*[:.–—-]?\s*/i
 const common=/^(?:physics|chemistry|biology|botany|zoology|mathematics|maths|english|hindi|economics|physical chemistry|organic chemistry|inorganic chemistry|history|polity|indian polity|geography|general awareness|general knowledge|general studies(?: [a-z0-9-]+)?|quantitative aptitude|reasoning|verbal ability|logical reasoning|general science|data interpretation|computer science|computer programming|accountancy|business studies|science|social science|environment|current affairs|sociology|psychology|गणित|भौतिक विज्ञान|इतिहास|रसायन विज्ञान|हिंदी|विज्ञान)$/i
 const cleanTopic=t=>unmark(t).replace(/^[,;:]+|[;,]+$/g,'').trim()
 function csvCells(s){
  let q=false,cur='',out=[]
  for(let i=0;i<s.length;i++){
   if(s[i]==='"'){if(q&&s[i+1]==='"'){cur+='"';i++}else q=!q}
   else if(!q&&s[i]===','){out.push(tidy(cur));cur=''}
   else cur+=s[i]
  }
  return [...out,tidy(cur)]
 }
 function parse(input,csv=false){
  if(input.length>300000)throw Error('Use a shorter syllabus or split the document into sections.')
  const groups=new Map()
  let current='',pending='',n=0
  function put(name,topic){
   name=tidy(name||'Syllabus').slice(0,100)
   if(!groups.has(name))groups.set(name,new Map())
   const g=groups.get(name)
   let a=cleanTopic(topic)
   if(!a||/^(?:[\d.]+|lecture hours|topic[s]?|syllabus|[-.]+|contents|subject|unit no\.?)$/i.test(a))return
   while(a){
    let end=a.length
    if(end>140){let part=a.slice(0,140);end=Math.max(part.lastIndexOf(';'),part.lastIndexOf('।'),part.lastIndexOf('. '),part.lastIndexOf(', '),part.lastIndexOf(' '));if(end<45)end=140}
    const label=a.slice(0,end).trim().replace(/^[.,; ]+/,'')
    const k=label.toLowerCase()
    if(label&&!g.has(k)){g.set(k,label);n++}
    a=a.slice(end).trim()
   }
   pending=''
   if(n>1200||groups.size>180)throw Error('More than 1,200 topics or 180 sections found. Trim extra pages or plan one paper at a time.')
  }
  function head(v){
   v=tidy(v.replace(/[:–—-]+$/,'').replace(/^subject\s*[:–—-]\s*/i,''))
   if(!v)return
   if(pending&&pending!==v)put('Syllabus',pending)
   current=v.slice(0,100);pending=current
  }
  function unpack(name,s,commas=false){
   const parts=s.split(/\s*[;•●▪►◦]|\s+(?=\d+[.)]\s+[A-Z])|\s+·\s+|\s+(?=(?:Unit|Chapter|Section)\s+[\dIVX]+[:.])/i)
   for(let a of parts){
    const items=commas||a.split(',').length>=3||a.length>125?a.split(/,\s*(?!\d+\b)/):[a]
    for(const t of items)put(name,t)
   }
  }
  const lines=input.replace(/\r\n?/g,'\n').split('\n').map(x=>x.trim()).filter(Boolean)
  let isCSV=csv||/^(subject|section|paper|course)\s*,\s*(topic|chapter|unit)/i.test(lines[0]||'')
  for(const raw of lines){
   if(/^\s*(?:page\s*)?\d+(\s*(of|\/)\s*\d+)?\s*$|^(?:exam(?:ination)?\s+)?syllabus(?: for .*)?$|^(?:https?:\/\/|www\.)|^[-=_* ]+$/i.test(raw))continue
   let line=unmark(raw.replace(/^#{1,6}\s*/,'')).replace(/(\.{3,})\s*\d+$/,'').trim()
   if(!line)continue
   if(isCSV||raw.includes('\t')||line.includes('|')){
    let cols=(isCSV?csvCells(raw):raw.split(/[\t|]/)).map(unmark).filter(Boolean)
    if(!cols.length||(/^(?:subject|section|course|unit|topic|chapter)$/i.test(cols[0])&&/topic|chapter|subject|syllabus|content/i.test(cols.slice(1).join(' '))))continue
    if(cols.length>1){
     let name=cols.shift()
     if(!isCSV&&name.length>100){cols.unshift(name);name=current}
     for(let col of cols)unpack(name,col)
     continue
    }
    if(isCSV){put(current,cols[0]);continue}
   }
   const split=line.match(/^([^:：]{1,80})\s*[:：]\s*(.+)$/u)
   if(split&&!/^(?:e\.g\.|note|website|time|duration|marks|total|exam date|hours|instructions?|credits?)\s*$/i.test(split[1])){
    let name=split[1].trim(),desc=split[2].trim()
    if(/^(?:subject|paper name|subject name|course|course title)$/i.test(name)){head(desc);continue}
    if(section.test(name)&&desc.length<=65&&!/[,;•]/.test(desc)&&!common.test(desc)){
     if(current&&common.test(current))put(current,desc)
     else {current=name;put(name,desc)}
     continue
    }
    if(section.test(name)&&common.test(desc)){head(desc);continue}
    if(/^(?:topics?|chapters?|syllabus|contents?)$/i.test(name))name=current
    else if(!desc.includes(','))current=name
    unpack(name,desc,true);continue
   }
   if(/^(?:note|website|time|duration|marks|total|exam date|hours|instructions?|credits?)\s*:/i.test(line))continue
   if(line.length<=95&&(common.test(line)||/^#+\s/.test(raw)||line.endsWith(':')||section.test(line)&&!line.match(/[,;]/)||(/^[A-Z][A-Z &/-]{3,55}$/.test(line)&&!/^[-*•\d]/.test(raw)))){
    if(section.test(line)&&line.length>14&&current&&common.test(current))put(current,line)
    else head(line)
    continue
   }
   unpack(current,line,lines.length===1)
  }
  if(pending)put('Syllabus',pending)
  let out=[...groups].filter(([,g])=>g.size).map(([name,g])=>({name,topics:[...g.values()]}))
  if(!out.length)throw Error('No topics found. Add at least one topic or try a different file.')
  return out
 }
 function asText(groups){return groups.map(g=>g.name+' | '+g.topics.join(' | ')).join('\n')}
 return {parse,asText}
})()
const documentReader=(()=>{
 const asset=n=>new URL('readers/'+n,document.baseURI).href
 const fail=msg=>{throw Error(msg)}
 async function docx(bytes){
  const v=new DataView(bytes.buffer),n=bytes.length
  let i=n-22
  while(i>0&&i>=n-65557&&v.getUint32(i,true)!==0x06054b50)i--
  if(i<1||i<n-65557)fail('This is not a valid DOCX file. Try saving it as PDF.')
  let at=v.getUint32(i+16,true),count=v.getUint16(i+10,true)
  for(let j=0;j<count;j++){
   if(v.getUint32(at,true)!==0x02014b50)break
   const len=v.getUint16(at+28,true),name=new TextDecoder().decode(bytes.slice(at+46,at+46+len))
   if(name==='word/document.xml'){
    const size=v.getUint32(at+20,true),limit=12000000,comp=v.getUint16(at+10,true),a=v.getUint32(at+42,true)
    const off=a+30+v.getUint16(a+26,true)+v.getUint16(a+28,true)
    if(v.getUint32(at+24,true)>limit||off+size>n)fail('Please export the document as a shorter PDF.')
    let stream=new Blob([bytes.slice(off,off+size)]).stream()
    if(comp===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))
    else if(comp!==0)fail('Save a standard, unlocked DOCX and try again.')
    const reader=stream.getReader(),chunks=[]
    let total=0
    for(;;){
     const {done,value}=await reader.read()
     if(done)break
     total+=value.length
     if(total>limit){await reader.cancel();fail('The DOCX is too large to read.')}
     chunks.push(value)
    }
    const xml=await new Blob(chunks).text()
    if(/<!DOCTYPE/i.test(xml))fail('Use a standard DOCX file.')
    const doc=new DOMParser().parseFromString(xml,'application/xml'),lines=[]
    for(const p of doc.getElementsByTagNameNS('*','p')){
     const val=[...p.getElementsByTagNameNS('*','t')].map(x=>x.textContent).join('')
     const style=p.getElementsByTagNameNS('*','pStyle')[0]?.getAttribute('w:val')||''
     if(val.trim())lines.push((/^heading/i.test(style)?'# ':'')+val)
    }
    return lines.join('\n')
   }
   at+=46+len+v.getUint16(at+30,true)+v.getUint16(at+32,true)
  }
  fail('The DOCX text could not be read. Try a PDF or paste your topics.')
 }
 function pdfLines(items){
  let rows=[],line='',lastX=0,lastY=0
  for(const item of items){
   if(!item.str)continue
   let x=item.transform[4],y=item.transform[5]
   if(line&&Math.abs(y-lastY)>Math.max(2,item.height*.52)){rows.push(line.trim());line=''}
   if(line&&x-lastX>Math.max(1.3,item.height*.13))line+=' '
   line+=item.str
   lastX=x+item.width;lastY=y
   if(item.hasEOL&&line){rows.push(line.trim());line=''}
  }
  if(line.trim())rows.push(line.trim())
  return rows.filter(Boolean)
 }
 async function open(file,update,signal){
  if(file.size>20971520)fail('Choose a syllabus under 20 MB.')
  const ext=file.name.split('.').pop().toLowerCase()
  const guard=()=>{if(signal.aborted)throw Error('Cancelled')}
  let worker,loading,usedOCR=false
  async function scan(canvas){
   guard()
   usedOCR=true
   if(!worker){
    const {default:T}=await import('./readers/tesseract.esm.min.js')
    worker=await T.createWorker('eng',1,{workerPath:asset('worker.min.js'),corePath:asset('tesseract-core-lstm.js'),langPath:asset(''),gzip:false,workerBlobURL:false,cacheMethod:'none',errorHandler:()=>{}})
    guard()
   }
   const output=await worker.recognize(canvas)
   guard();return output.data.text
  }
  const abort=()=>{worker?.terminate();loading?.destroy()}
  signal.addEventListener('abort',abort,{once:true})
  try{
   update('Reading your syllabus…')
   let text=''
   if(ext==='pdf'){
    const pdfjs=await import('./readers/pdf.min.mjs')
    pdfjs.GlobalWorkerOptions.workerSrc=asset('pdf.worker.min.mjs')
    guard()
    loading=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,enableXfa:false,useSystemFonts:true,useWasm:false,verbosity:0})
    const pdf=await loading.promise
    if(pdf.numPages>120)fail('Choose up to 120 pages of syllabus content.')
    let scans=0,pages=[]
    for(let i=1;i<=pdf.numPages;i++){
     guard();update('Reading page '+i+' of '+pdf.numPages+'…')
     const page=await pdf.getPage(i)
     const raw=await page.getTextContent()
     let lines=pdfLines(raw.items)
     if(lines.join('').replace(/\s/g,'').length<10){
      if(++scans>20)fail('For scanned PDFs, use up to 20 pages per upload.')
      update('Reading English scan '+i+' of '+pdf.numPages+'…')
      const dim=page.getViewport({scale:1})
      const canvas=document.createElement('canvas'),viewport=page.getViewport({scale:Math.min(3,2300/Math.max(dim.height,dim.width))})
      canvas.width=viewport.width;canvas.height=viewport.height
      await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
      lines=(await scan(canvas)).split('\n').filter(Boolean)
      canvas.width=canvas.height=1
     }
     pages.push(lines);page.cleanup()
    }
    // Remove repeated page furniture, keeping the first occurrence.
    const prior=new Set()
    text=pages.map(lines=>lines.filter((l,i)=>{if(i>1&&i<lines.length-2)return true;const k=l.trim();if(prior.has(k))return false;prior.add(k);return true}).join('\n')).join('\n')
   }else if(ext==='docx')text=await docx(new Uint8Array(await file.arrayBuffer()))
   else if(['jpeg','jpg','png','webp'].includes(ext)){
    update('Reading English text from the image…')
    const im=await createImageBitmap(file)
    const scale=Math.min(2,2500/Math.max(im.width,im.height))
    const canvas=document.createElement('canvas');canvas.width=im.width*scale;canvas.height=im.height*scale
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height);im.close()
    text=await scan(canvas)
   }else if(['txt','csv','md'].includes(ext)){text=await file.text();if(text.includes('\0'))fail('Use UTF-8 text or CSV.')}
   else fail('Choose PDF, DOCX, TXT, CSV, Markdown, JPG, PNG or WebP.')
   guard()
   if(!text.trim())fail('No readable text found. Try a clearer document or paste the syllabus.')
   return {text,usedOCR,csv:ext==='csv'}
  }finally{signal.removeEventListener('abort',abort);abort()}
 }
 return {open,pdfLines,docx}
})()

// The community build is independent of partner settings, including on Vercel Hobby.
const {cpSync,rmSync,writeFileSync,mkdirSync} = require('node:fs')
const path = require('node:path')
const target = path.join(__dirname, 'public')
rmSync(target,{recursive:true,force:true})
mkdirSync(target)
cpSync(path.join(__dirname,'dist'),target,{recursive:true,filter:f=>!/^partners\.|^edition\.js$/.test(path.basename(f))})
writeFileSync(path.join(target,'edition.js'),'const daybookEdition = { inquiries:false, enabled:false, hosts:[], offers:[] }\n')

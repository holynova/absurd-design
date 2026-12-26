import QR from 'qrcode'
import fs from 'node:fs'
import vm from 'node:vm'
import {PNG} from 'pngjs'
import jsQR from 'jsqr'
const home='https://absurd-design.xiaosang.cc/'
fs.mkdirSync('public/qr',{recursive:true})
const titles=vm.runInNewContext(fs.readFileSync('public/catalog.js','utf8')+';titles')
for(const i of [0,...Object.keys(titles)]){
 const file=i?'public/qr/'+i+'.png':'assets/qr.png',url=i?home+'#'+i:home
 if(fs.existsSync(file)){
  let p=PNG.sync.read(fs.readFileSync(file))
  if(jsQR(p.data,p.width,p.height)?.data===url)continue
 }
 await QR.toFile(file,url,{margin:3,scale:8})
 let p=PNG.sync.read(fs.readFileSync(file))
 if(jsQR(p.data,p.width,p.height)?.data!==url)throw Error(file)
}

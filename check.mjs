import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const {titles,volumes}=vm.runInNewContext(fs.readFileSync('public/catalog.js','utf8')+';({titles,volumes})')
const total=Object.keys(titles).length
assert.equal(total,1200)
assert.equal(volumes.length,33)
assert.equal(new Set(volumes.map(v=>v.name)).size,volumes.length)
assert.equal(new Set(Object.values(titles)).size,total)
assert.equal(volumes.at(-1).end,total)
let start=1
for(const {name,end,groups} of volumes){
 assert(end>=start,name)
 if(start>1000)assert.equal(end-start+1,10,name)
 if(groups){
  assert.equal(new Set(groups).size,groups.length)
  assert.equal(Math.ceil((end-start+1)/10),groups.length,name)
 }
 start=end+1
}
const hashes=new Set()
for(let n=1;n<=total;n++){
 assert(titles[n])
 for(const d of ['p','t']){
  const file='public/'+d+'/'+n+'.webp'
  const data=fs.readFileSync(file)
  assert.equal(data.toString('ascii',8,12),'WEBP',file)
  assert.equal(data.readUInt32LE(4)+8,data.length,file)
  const hash=createHash('sha256').update(data).digest('hex')
  assert(!hashes.has(hash),'Duplicate image '+file)
  hashes.add(hash)
 }
 assert(fs.existsSync('public/qr/'+n+'.png'),'Missing QR '+n)
}
for(const file of ['app.js','viewer.js'])new vm.Script(fs.readFileSync('public/'+file,'utf8'),{filename:file})
console.log(total+' works in '+volumes.length+' volumes, two unique sizes and a QR code each')

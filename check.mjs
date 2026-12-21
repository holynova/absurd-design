import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const titles=vm.runInNewContext(fs.readFileSync('public/catalog.js','utf8')+';titles')
assert.equal(Object.keys(titles).length,210)
for(let n=1;n<=210;n++){
 assert(titles[n])
 for(let d of ['p','t'])assert.equal(fs.readFileSync('public/'+d+'/'+n+'.webp').toString('ascii',8,12),'WEBP')
}
new vm.Script(fs.readFileSync('public/app.js','utf8'))
console.log('210 works, two sizes each')

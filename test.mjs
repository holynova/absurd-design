import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import jsQR from 'jsqr'
import {PNG} from 'pngjs'
let live=process.argv.includes('--live'),qr=process.argv.includes('--qr'),out=process.env.QA_DIR||'../audit/'
fs.mkdirSync(out,{recursive:true})
let server=live?null:spawn('python3',['-m','http.server','4186','--bind','127.0.0.1','--directory','public'],{stdio:'ignore'})
let browser
try{
 browser=await chromium.launch({channel:'chrome',headless:true})
 let url=live?'https://absurd-design.xiaosang.cc/':'http://127.0.0.1:4186/'
 for(let [width,height] of [[1440,960],[390,844]]){
 let page=await browser.newPage({viewport:{width,height},hasTouch:width<500})
 page.setDefaultTimeout(8000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 if(!live)await page.route('https://cloud.umami.is/**',r=>r.abort())
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000})
 await page.waitForSelector('figure img')
 await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.src).map(i=>i.decode())))
 await page.screenshot({path:out+width+'.png'})
 if(width===1440&&!live&&process.argv.includes("--poster"))await page.screenshot({path:"public/poster.jpg",clip:{x:0,y:0,width:1440,height:756},quality:90})
 assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 assert.equal(await page.locator('figure').count(),455)
 assert.equal(await page.locator('figure .photo').first().getAttribute('data-id'),'236')
 for(const [i,n] of [1,11,61,111,161,211,236,336].entries()){
  await page.click('[data-vol="'+(i+1)+'"]')
  assert.equal(await page.locator('figure').count(),[10,50,50,50,50,25,100,120][i])
  assert.equal(await page.locator('figure button.photo').first().getAttribute('data-id'),String(n))
 }
 for(const [i,first,count] of [[7,236,10],[8,336,12]]){
  await page.click('[data-vol="'+i+'"]')
  const buttons=page.locator('#groups button')
  assert.equal(await buttons.count(),count+1)
  for(let j=0;j<count;j++){
   await buttons.nth(j+1).click()
   assert.equal(await page.locator('figure').count(),10)
   assert.equal(await page.locator('figure .photo').first().getAttribute('data-id'),String(first+10*j))
   assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
  }
 }
 await page.click('[data-group="端午节"]')
 await page.locator('figure img').first().evaluate(el=>el.decode())
 await page.screenshot({path:out+'duanwu-'+width+'.png'})
 await page.click('figure [data-id="405"]');await page.keyboard.press('ArrowRight')
 await page.waitForSelector('#large[src="p/396.webp"]')
 await page.keyboard.press('Escape')
 await page.waitForSelector('#viewer',{state:'hidden'})
 await page.click('[data-vol="6"]')
 await page.click('[data-id="211"]');await page.keyboard.press('ArrowRight')
 await page.waitForSelector('#large[src="p/212.webp"]')
 await page.click('#keep');await page.click('#share')
 if(qr){
 let wait=page.waitForEvent('download');await page.click('#card')
 let p=PNG.sync.read(fs.readFileSync(await (await wait).path()))
 let code=jsQR(p.data,p.width,p.height)
 assert.equal(code?.data,'https://absurd-design.xiaosang.cc/#212')
 }else await page.click('#dismiss')
 await page.keyboard.press('Escape');await page.click('#saved');assert.equal(await page.locator('figure').count(),1)
 await page.click('nav button:first-child');await page.click('#search');await page.fill('input','中秋节')
 assert.equal(await page.locator('figure').count(),10)
 await page.fill('input','235')
 assert.equal(await page.locator('figure').count(),1)
 await page.goto(url+'#455');await page.reload({waitUntil:'domcontentloaded'})
 await page.waitForSelector('#large[src="p/455.webp"]')
 await page.locator('#large').evaluate(el=>el.decode())
 const download=page.waitForEvent('download');await page.click('#download');assert((await download).suggestedFilename().includes('455'))
 if(qr){
  await page.click('#share')
  const wait=page.waitForEvent('download');await page.click('#card')
  const p=PNG.sync.read(fs.readFileSync(await (await wait).path()))
  assert.equal(jsQR(p.data,p.width,p.height)?.data,'https://absurd-design.xiaosang.cc/#455')
 }
 assert.deepEqual(errors,[])
 await page.close();console.log('passed',width)
 }
}finally{await browser?.close();server?.kill()}

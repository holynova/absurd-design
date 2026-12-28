import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import jsQR from 'jsqr'
import {PNG} from 'pngjs'
let live=process.argv.includes('--live'),qr=process.argv.includes('--qr'),out=process.env.QA_DIR||'../audit/'
fs.mkdirSync(out,{recursive:true})
let server=live?null:spawn('python3',['-m','http.server','4197','--bind','127.0.0.1','--directory','public'],{stdio:'ignore'})
let browser
try{
 browser=await chromium.launch({channel:'chrome',headless:true})
 let url=live?'https://absurd-design.xiaosang.cc/':'http://127.0.0.1:4197/'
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
 assert.equal(await page.locator('figure').count(),1200)
 assert.equal(await page.locator('figure .photo').first().getAttribute('data-id'),'1001')
 const scrollPosition=()=>page.evaluate(()=>window.scrollY)
 const pinnedAt=await page.locator('.bar').evaluate(bar=>Math.round(bar.getBoundingClientRect().top))
 for(const selector of ['[data-vol="8"]','[data-group="端午节"]','#search','#find button']){
  await page.click(selector)
  assert.equal(await scrollPosition(),0,`${width} ${selector} moved the page`)
 }
 await page.evaluate(y=>scrollTo(0,y),pinnedAt)
 for(const selector of ['[data-vol="0"]','[data-vol="8"]']){
  await page.click(selector)
  assert.equal(await scrollPosition(),pinnedAt,`${width} ${selector} shifted the pinned filters`)
 }
 await page.evaluate(()=>scrollBy(0,innerHeight*2))
 await page.click('[data-vol="1"]')
 const bar=await page.locator('.bar').boundingBox()
 const firstPhoto=await page.locator('figure .photo').first().boundingBox()
 assert.equal(bar.y,0)
 assert(Math.abs(firstPhoto.y-bar.height)<=1)
 await page.evaluate(()=>scrollTo(0,0))
 for(const [i,n] of [1,11,61,111,161,211,236,336,516,616,716,816,916].entries()){
  await page.click('[data-vol="'+(i+1)+'"]')
  assert.equal(await page.locator('figure').count(),[10,50,50,50,50,25,100,180,100,100,100,100,85][i])
  assert.equal(await page.locator('figure button.photo').first().getAttribute('data-id'),String(n))
 }
 await page.click('#browse')
 assert.equal(await page.locator('#album-list button').count(),33)
 await page.keyboard.press('Escape')
 assert(await page.locator('#albums').isHidden())
 for(let i=14;i<=33;i++){
  await page.click('#browse')
  await page.click('[data-album="'+i+'"]')
  assert(await page.locator('#albums').isHidden())
  assert.equal(await scrollPosition(),0)
  assert.equal(await page.locator('nav .active').getAttribute('data-vol'),String(i))
  assert.equal(await page.locator('figure').count(),10)
  assert.equal(await page.locator('figure .photo').first().getAttribute('data-id'),String(1001+(i-14)*10))
 }
 await page.click('figure [data-id="1200"]')
 await page.keyboard.press('ArrowRight')
 await page.waitForSelector('#large[src="p/1191.webp"]')
 await page.keyboard.press('Escape')
 await page.waitForSelector('#viewer',{state:'hidden'})
 await page.evaluate(()=>scrollTo(0,0))
 for(const [i,first,count] of [[11,716,10],[12,816,10],[13,916,9],[9,516,10],[10,616,10],[7,236,10],[8,336,18]]){
  await page.click('[data-vol="'+i+'"]')
  const buttons=page.locator('#groups button')
  assert.equal(await buttons.count(),count+1)
  for(let j=0;j<count;j++){
   await buttons.nth(j+1).click()
   assert.equal(await page.locator('figure').count(),i===13&&j===8?5:10)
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
 await page.click('[data-vol="0"]');await page.click('#search');await page.fill('input','中秋节')
 assert.equal(await page.locator('figure').count(),10)
 await page.fill('input','重阳节')
 assert.equal(await page.locator('figure').count(),10)
 assert.equal(await page.locator('figure .photo').last().getAttribute('data-id'),'515')
 await page.fill('input','山海营业')
 assert.equal(await page.locator('figure').count(),100)
 await page.fill('input','早点铺')
 assert.equal(await page.locator('figure').count(),10)
 await page.fill('input','下班回地球')
 assert.equal(await page.locator('figure .photo').first().getAttribute('data-id'),'715')
 await page.fill('input','千张之约')
 assert.equal(await page.locator('figure').count(),5)
 assert.equal(await page.locator('figure .photo').first().getAttribute('data-id'),'996')
 assert.equal(await page.locator('figure .photo').last().getAttribute('data-id'),'1000')
 await page.fill('input','1000')
 assert.equal(await page.locator('figure').count(),1)
 assert.equal(await page.locator('figure img').getAttribute('alt'),'千家灯火')
 await page.fill('input','猫掌柜')
 assert.equal(await page.locator('figure').count(),10)
 await page.fill('input','1200')
 assert.equal(await page.locator('figure img').getAttribute('alt'),'明天再开门')
 await page.fill('input','235')
 assert.equal(await page.locator('figure').count(),1)
 await page.goto(url+'#1200');await page.reload({waitUntil:'domcontentloaded'})
 await page.waitForSelector('#large[src="p/1200.webp"]')
 await page.locator('#large').evaluate(el=>el.decode())
 const download=page.waitForEvent('download');await page.click('#download');assert((await download).suggestedFilename().includes('1200'))
 if(qr){
  await page.click('#share')
  const wait=page.waitForEvent('download');await page.click('#card')
  const file=await wait
  if(width===390)await file.saveAs(out+'card-1200.png')
  const p=PNG.sync.read(fs.readFileSync(await file.path()))
  assert.equal(jsQR(p.data,p.width,p.height)?.data,'https://absurd-design.xiaosang.cc/#1200')
 }
 assert.deepEqual(errors,[])
 await page.close();console.log('passed',width)
 }
}finally{await browser?.close();server?.kill()}

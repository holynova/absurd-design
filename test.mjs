import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import jsQR from 'jsqr'
import {PNG} from 'pngjs'
let live=process.argv.includes('--live'),qr=process.argv.includes('--qr'),out=process.env.QA_DIR||'../audit/'
let server=live?null:spawn('python3',['-m','http.server','4186','--bind','127.0.0.1','--directory','public'],{stdio:'ignore'})
let browser
try{
 browser=await chromium.launch({channel:'chrome',headless:true})
 let url=live?'https://absurd-design.xiaosang.cc/':'http://127.0.0.1:4186/'
 for(let [width,height] of [[1440,960],[390,844]]){
 let page=await browser.newPage({viewport:{width,height},hasTouch:width<500})
 page.setDefaultTimeout(8000)
 page.on('pageerror',console.error)
 if(!live)await page.route('https://cloud.umami.is/**',r=>r.abort())
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000})
 await page.waitForSelector('figure img')
 await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.src).map(i=>i.decode())))
 await page.screenshot({path:out+width+'.png'})
 if(width===1440&&!live&&process.argv.includes("--poster"))await page.screenshot({path:"public/poster.jpg",clip:{x:0,y:0,width:1440,height:756},quality:90})
 assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 assert.equal(await page.locator('figure').count(),235)
 for(const [i,n] of [1,11,61,111,161,211].entries()){
  await page.locator('nav button').nth(i+1).click()
  assert.equal(await page.locator('figure').count(),i===0?10:i===5?25:50)
  assert.equal(await page.locator('figure button.photo').first().getAttribute('data-id'),String(n))
 }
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
 await page.click('nav button:first-child');await page.click('#search');await page.fill('input','235')
 assert.equal(await page.locator('figure').count(),1)
 await page.goto(url+'#235');await page.reload({waitUntil:'domcontentloaded'})
 await page.waitForSelector('#large[src="p/235.webp"]')
 await page.locator('#large').evaluate(el=>el.decode())
 const download=page.waitForEvent('download');await page.click('#download');assert((await download).suggestedFilename().includes('235'))
 await page.close();console.log('passed',width)
 }
}finally{await browser?.close();server?.kill()}

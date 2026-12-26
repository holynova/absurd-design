const viewer=$('#viewer'),stage=$('#stage'),track=$('#track'),actions=$('#actions')
const zoomButton=$('#zoom'),keep=$('#keep'),retry=$('#retry')
const mobile=matchMedia('(max-width:720px), (pointer:coarse) and (max-width:1100px)')
const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)')
const detailURL=n=>'p/'+n+'.webp'
let current,album=[],index,loading,upgradeTimer,noticeTimer

function cancelUpgrade(){
 clearTimeout(upgradeTimer)
 if(loading)loading.removeAttribute('src')
 loading=null
}
async function upgrade(){
 retry.hidden=true
 const img=track.children[1]
 const hd=new Image()
 loading=hd
 hd.fetchPriority='high'
 hd.src=detailURL(current)
 try{
  if(hd.decode)await hd.decode()
  else if(!hd.complete)await new Promise((resolve,reject)=>{hd.onload=resolve;hd.onerror=reject})
  if(!hd.naturalWidth)throw Error('Empty image')
  if(loading!==hd||!viewer.open)return
  hd.id='large'
  hd.draggable=false
  hd.dataset.photo=img.dataset.photo
  hd.alt=img.alt
  hd.style.transform=img.style.transform
  img.replaceWith(hd)
 }catch{
  if(loading===hd && viewer.open)retry.hidden=false
 }finally{
  if(loading===hd)loading=null
 }
}
retry.onclick=upgrade
const at=delta=>album[(index+delta+album.length)%album.length]
function populate(direction){
 cancelUpgrade()
 retry.hidden=true
 if(direction===1)track.append(track.firstElementChild)
 if(direction===-1)track.prepend(track.lastElementChild)
 for(const offset of [0,-1,1]){
  const n=at(offset)
  const slot=offset+1
  let img=track.children[slot]
  if(img.dataset.photo!==String(n)){
   const preview=new Image()
   preview.draggable=false
   preview.dataset.photo=n
   preview.src='t/'+n+'.webp'
   img.replaceWith(preview)
   img=preview
  }
  img.alt=offset?'':titles[n]
  img.id=offset?'':'large'
 }
 if(track.children[1].getAttribute('src')!==detailURL(current)){
  if(direction)upgradeTimer=setTimeout(upgrade,140)
  else upgrade()
 }
}
function markLike(){
 keep.className=liked(current)
 keep.setAttribute('aria-pressed',likes.has(current))
 keep.setAttribute('aria-label',likes.has(current)?'取消收藏':'收藏')
}
function show(n,direction=0){
 const opening=!viewer.open
 if(opening){
  album=sequence.includes(n)?sequence:all
  track.replaceChildren(new Image(),new Image(),new Image())
  viewer.classList.remove('bare')
 }
 if(!album.includes(n))album=all
 current=n
 index=album.indexOf(n)
 setActions(false)
 $('output').textContent=''
 resetGesture()
 populate(direction)
 $('#position').innerHTML=(index+1)+' <span>/ '+album.length+'</span>'
 $('#prev').hidden=$('#next').hidden=album.length<2
 $('.meta small').textContent=(topic(n)||volumes[vol(n)-1].name)+'  /  № '+num(n)
 $('#photo-title').textContent=titles[n]
 markLike()
 $('#download').href=detailURL(n)
 $('#download').download=num(n)+'-'+titles[n]+'.webp'
 if(opening)viewer.showModal()
}
function openItem(n,direction=0){
 history[viewer.open?'replaceState':'pushState']({fromGrid:viewer.open?history.state?.fromGrid:true},'','#'+n)
 show(n,direction)
}
function sync(){
 const n=Number(location.hash.slice(1))
 if(all.includes(n))show(n)
 else viewer.close()
}
function closeItem(){
 if(history.state?.fromGrid)history.back()
 else{history.replaceState(null,'',location.pathname+location.search);viewer.close()}
}
function move(direction,drag=0){
 if(album.length<2)return
 const from=drag+direction*stage.clientWidth
 openItem(at(direction),direction)
 if(mobile.matches&&!reducedMotion.matches){
  track.animate([{transform:'translate3d('+from+'px,0,0)'},{transform:'none'}],{duration:210,easing:'cubic-bezier(.2,.7,.2,1)'})
 }
}
window.onhashchange=sync
viewer.onclose=()=>{
 if(viewer.open)return
 cancelUpgrade()
 resetGesture()
 track.replaceChildren()
}
viewer.oncancel=e=>{e.preventDefault();if(!actions.hidden)setActions(false);else closeItem()}
viewer.onclick=e=>{if(e.target===viewer)closeItem()}
$('#viewer .close').onclick=closeItem
$('#prev').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
keep.onclick=()=>{toggle(current);markLike()}
document.onclick=e=>{
 const b=e.target.closest('[data-id],[data-save]')
 if(b)b.dataset.id?openItem(+b.dataset.id):toggle(+b.dataset.save)
}
$('.random').onclick=()=>{
 const items=sequence.length?sequence:all
 openItem(items[Math.floor(Math.random()*items.length)])
}
viewer.onkeydown=e=>{
 if(actions.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  move(e.key==='ArrowLeft'?-1:1)
 }
}

let scale=1,x=0,y=0,gesture,tapTimer,lastTap
const fingers=new Map()
const clamp=(v,max)=>Math.min(max,Math.max(-max,v))
function setZoom(value,dx=0,dy=0){
 const wasZoomed=scale>1
 scale=Math.min(4,Math.max(1,value))
 const w=stage.clientWidth,h=stage.clientHeight
 const imageWidth=Math.min(w,h*.75)
 x=clamp(dx,Math.max(0,(imageWidth*scale-w)/2))
 y=clamp(dy,Math.max(0,(imageWidth*scale/.75-h)/2))
 track.children[1].style.transform=scale===1?'':'translate3d('+x+'px,'+y+'px,0) scale('+scale+')'
 if(wasZoomed!==(scale>1)){
  zoomButton.setAttribute('aria-pressed',scale>1)
  zoomButton.setAttribute('aria-label',scale>1?'还原图片':'放大图片')
  zoomButton.querySelector('i').innerHTML=icon(scale>1?'shrink':'zoom')
 }
}
function toggleZoom(point={x:0,y:0}){
 if(scale>1)setZoom(1)
 else setZoom(2.5,-point.x*1.5,-point.y*1.5)
}
zoomButton.onclick=()=>toggleZoom()
function resetGesture(){
 clearTimeout(tapTimer)
 lastTap=null
 fingers.clear()
 gesture=null
 track.getAnimations().forEach(a=>a.cancel())
 track.style.transform=''
 viewer.style.backgroundColor=''
 if(scale!==1)setZoom(1)
}
function tap(point){
 if(!mobile.matches)return
 if(lastTap&&Math.hypot(point.x-lastTap.x,point.y-lastTap.y)<32){
  clearTimeout(tapTimer)
  lastTap=null
  toggleZoom(point)
 }else{
  clearTimeout(tapTimer)
  lastTap=point
  tapTimer=setTimeout(()=>{
   lastTap=null
   viewer.classList.toggle('bare')
   if(scale>1)setZoom(scale,x,y)
  },260)
 }
}
function pinch(){
 const [a,b]=fingers.values()
 return {distance:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2}
}
function point(e){
 const rect=stage.getBoundingClientRect()
 return {x:e.clientX-rect.left-rect.width/2,y:e.clientY-rect.top-rect.height/2}
}
stage.onpointerdown=e=>{
 if(e.target===retry||e.button!==0||fingers.size===2)return
 stage.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,point(e))
 track.getAnimations().forEach(a=>a.cancel())
 if(fingers.size===2){
  clearTimeout(tapTimer)
  lastTap=null
  track.style.transform=''
  viewer.style.backgroundColor=''
  gesture={type:'pinch',start:pinch(),scale,x,y}
 }else gesture={type:'tap',start:point(e),time:e.timeStamp,x,y}
}
stage.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return
 const p=point(e)
 fingers.set(e.pointerId,p)
 const g=gesture
 if(g.type==='pinch'){
  const mid=pinch(),ratio=mid.distance/g.start.distance
  setZoom(g.scale*ratio,mid.x-(g.start.x-g.x)*ratio,mid.y-(g.start.y-g.y)*ratio)
  return
 }
 const dx=p.x-g.start.x,dy=p.y-g.start.y
 if(g.type==='tap'){
  if(Math.hypot(dx,dy)<8)return
  clearTimeout(tapTimer)
  lastTap=null
  if(scale>1)g.type='pan'
  else if(Math.abs(dx)>Math.abs(dy)&&album.length>1)g.type='slide'
  else g.type=mobile.matches&&dy>0?'close':'ignore'
 }
 if(g.type==='pan')setZoom(scale,g.x+dx,g.y+dy)
 if(g.type==='slide')track.style.transform='translate3d('+clamp(dx,stage.clientWidth)+'px,0,0)'
 if(g.type==='close'){
  const drag=Math.max(0,dy)
  track.style.transform='translate3d(0,'+drag+'px,0) scale('+Math.max(.8,1-drag/stage.clientHeight*.4)+')'
  viewer.style.backgroundColor='rgba(11,11,11,'+Math.max(.32,1-drag/stage.clientHeight)+')'
 }
}
stage.onpointerup=e=>{
 if(!fingers.delete(e.pointerId))return
 if(fingers.size){
  gesture={type:'pan',start:fingers.values().next().value,x,y}
  return
 }
 const g=gesture,p=point(e)
 gesture=null
 const dx=p.x-g.start.x,dy=p.y-g.start.y
 const duration=Math.max(1,e.timeStamp-g.time)
 if(g.type==='tap'&&duration<400&&Math.hypot(dx,dy)<10)return tap(p)
 if(g.type==='slide'&&(Math.abs(dx)>stage.clientWidth*.2 || Math.abs(dx)>24&&Math.abs(dx)/duration>.45)){
  move(dx<0?1:-1,clamp(dx,stage.clientWidth))
  return
 }
 if(g.type==='close'&&(dy>100||dy>40&&dy/duration>.55))return closeItem()
 if(track.style.transform&&!reducedMotion.matches){
  track.animate([{transform:track.style.transform},{transform:'none'}],{duration:170,easing:'ease-out'})
 }
 track.style.transform=''
 viewer.style.backgroundColor=''
}
stage.onpointercancel=resetGesture
window.addEventListener('resize',()=>{if(viewer.open&&scale>1)setZoom(scale,x,y)})

function setActions(open){
 if(actions.hidden===!open)return
 actions.hidden=!open
 $('#share').setAttribute('aria-expanded',open)
 for(const child of viewer.children){
  if(child!==actions && child.tagName!=='OUTPUT')child.inert=open
 }
 if(open)actions.querySelector('button:not([hidden])').focus({preventScroll:true})
 else if(viewer.open)$('#share').focus({preventScroll:true})
}
$('#share').onclick=()=>setActions(true)
actions.onclick=e=>{if(e.target===actions)setActions(false)}
$('#dismiss').onclick=()=>setActions(false)
function notify(t){
 clearTimeout(noticeTimer)
 $('output').textContent=t
 noticeTimer=setTimeout(()=>$('output').textContent='',2200)
}
$('#copy').onclick=async()=>{
 setActions(false)
 try{await navigator.clipboard.writeText(location.href);notify('链接已复制')}catch{prompt('复制作品链接',location.href)}
}
const systemShare=$('#system-share')
systemShare.hidden=!(navigator.share&&navigator.canShare?.({files:[new File([],'photo.jpg',{type:'image/jpeg'})]}))
systemShare.onclick=async()=>{
 const n=current,photo=new Image()
 photo.src=detailURL(n)
 setActions(false)
 try{
  await photo.decode()
  const c=document.createElement('canvas')
  c.width=photo.naturalWidth
  c.height=photo.naturalHeight
  c.getContext('2d').drawImage(photo,0,0)
  const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.95))
  if(!viewer.open||n!==current)return
  if(!blob)throw Error('Image export failed')
  const file=new File([blob],titles[n]+'.jpg',{type:'image/jpeg'})
  await navigator.share({files:[file]})
 }catch(error){
  if(error.name!=='AbortError')notify('无法分享，请下载大图')
 }
}
$('#card').onclick=async function saveShareCard(){
 const n=current,qr=new Image(),photo=new Image()
 qr.src='qr/'+n+'.png';photo.src=detailURL(n);setActions(false)
 try{
 await Promise.all([photo.decode(),qr.decode()])
 if(!viewer.open||current!==n)return
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1080;c.height=1560;g.fillStyle='#f8f7f0';g.fillRect(0,0,1080,1560)
 const scale=Math.min(984/photo.width,1312/photo.height)
 const w=photo.width*scale,h=photo.height*scale
 g.drawImage(photo,(1080-w)/2,48+(1312-h)/2,w,h)
 g.fillStyle='#1c1b18';g.font='bold 57px sans-serif';g.fillText(titles[n],50,1430)
 g.fillStyle='#d43815';g.font='bold 29px sans-serif';g.fillText('荒诞日常   /   № '+num(n)+'   ·   AI 影像',52,1484)
 g.fillStyle='#55534d';g.font='26px monospace';g.fillText('absurd-design.xiaosang.cc/#'+n,52,1530)
 g.drawImage(qr,856,1372,176,176)
 const a=document.createElement('a');a.href=c.toDataURL();a.download=titles[n]+'-分享卡.png';a.click()
 }catch{notify('分享卡生成失败，请稍后重试')}
}
sync()

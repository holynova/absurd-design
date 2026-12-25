const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
heart:"M12 21 3 12C-3 5 6 0 12 6C18 0 27 5 21 12Z",
out:"M6 18 18 6M6 6h12v12",shuffle:"M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3",
search:"M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0",
grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
close:"M5 5 19 19M19 5 5 19",back:"m15 5-7 7 7 7",next:"m9 5 7 7-7 7",
download:"M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6",share:"M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3"}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
$$('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
const viewer=$('#viewer'),grid=$('#grid'),input=$('input'),actions=$('#actions'),large=$('#large')
const all=Object.keys(titles).map(Number),vol=n=>[10,60,110,160,210,235].findIndex(end=>n<=end)+1,num=n=>String(n).padStart(3,'0')
let likes=new Set(),filter=0,current,sequence=[],timer
try{likes=new Set(JSON.parse(localStorage.getItem('absurd-hearts')||'[]'))}catch{}
const liked=n=>likes.has(n)?'liked':''
function render(){
 const q=input.value.trim()
 sequence=all.filter(n=>(filter===0||(filter==='saved'?likes.has(n):vol(n)===filter))&&(!q||titles[n].includes(q)||Number(q)===n))
 $('#saved small').textContent=likes.size
 $('#saved').classList.toggle('liked',filter==='saved')
 $$('nav button').forEach((b,i)=>b.classList.toggle('active',i===filter))
 grid.innerHTML=sequence.map(n=>'<figure><button class="photo" data-id="'+n+'"><img loading="lazy" width="480" style="height:auto" src="t/'+n+'.webp" alt="'+titles[n]+'"></button><figcaption><small>'+num(n)+'</small>'+titles[n]+'<button class="'+liked(n)+'" aria-label="收藏'+titles[n]+'" aria-pressed="'+likes.has(n)+'" data-save="'+n+'"><i>'+icon('heart')+'</i></button></figcaption></figure>').join('')
 $('#empty').hidden=!!sequence.length
 $('#empty').textContent=filter==='saved'&&!likes.size?'还没有收藏，点作品旁的爱心就能存到这里。':'没找到这张图，试试其他名称或编号。'
}
function toggle(n){
 if(likes.has(n))likes.delete(n);else likes.add(n)
 try{localStorage.setItem('absurd-hearts',JSON.stringify([...likes]))}catch{}
 $('#keep').className=liked(n);$('#keep').setAttribute('aria-pressed',likes.has(n))
 render()
}
function select(i){filter=i;input.value='';$('#find').hidden=true;render();$('.bar').scrollIntoView()}
$$('nav button').forEach((b,i)=>b.onclick=()=>select(i))
$('#saved').onclick=()=>select(filter==='saved'?0:'saved')
$('#view').onclick=e=>e.currentTarget.setAttribute('aria-pressed',grid.classList.toggle('dense'))
$('#search').onclick=()=>{
 $('#find').hidden=!$('#find').hidden
 input.value='';render();$('.bar').scrollIntoView()
 if(!$('#find').hidden)input.focus()
}
$('#find button').onclick=$('#search').onclick
input.oninput=render
$('#about').onclick=()=>$('#info').showModal()
$('#info .close').onclick=()=>$('#info').close()
function show(n){
 current=n;actions.hidden=true;$('output').textContent=''
 large.src='p/'+n+'.webp';large.alt=titles[n]
 $('.caption small').textContent='VOL. 0'+vol(n)+'  /  № '+num(n)
 $('.caption strong').textContent=titles[n]
 $('#keep').className=liked(n);$('#keep').setAttribute('aria-pressed',likes.has(n))
 $('#download').href=large.src;$('#download').download=num(n)+'-'+titles[n]+'.webp'
 if(!viewer.open)viewer.showModal()
}
function openItem(n){
 history[viewer.open?'replaceState':'pushState']({fromGrid:viewer.open?history.state?.fromGrid:true},'','#'+n)
 show(n)
}
function sync(){
 const n=Number(location.hash.slice(1))
 if(all.includes(n))show(n);else viewer.close()
}
function closeItem(){
 if(history.state?.fromGrid)history.back()
 else{history.replaceState(null,'',location.pathname);viewer.close()}
}
function move(d){
 let a=sequence.includes(current)&&sequence.length>1?sequence:all
 if(!a.length)return
 openItem(a[(a.indexOf(current)+d+a.length)%a.length])
}
window.onhashchange=sync
viewer.oncancel=e=>{e.preventDefault();if(!actions.hidden)actions.hidden=true;else closeItem()}
viewer.onclick=e=>{if(e.target===viewer)closeItem()}
$('#viewer .close').onclick=closeItem
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
$('#keep').onclick=()=>toggle(current)
document.onclick=e=>{
 let b=e.target.closest('[data-id],[data-save]')
 if(b)b.dataset.id?openItem(+b.dataset.id):toggle(+b.dataset.save)
}
$('.random').onclick=()=>{let a=sequence.length?sequence:all;openItem(a[Math.floor(Math.random()*a.length)])}
document.onkeydown=e=>{if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)}
let touch
large.ontouchstart=e=>touch=e.touches.length===1?e.touches[0]:null
large.ontouchend=e=>{if(!touch)return;let p=e.changedTouches[0],dx=p.clientX-touch.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(p.clientY-touch.clientY))move(dx<0?1:-1)}
$('#share').onclick=()=>actions.hidden=!actions.hidden
$('#dismiss').onclick=()=>actions.hidden=true
function notify(t){clearTimeout(timer);$('output').textContent=t;timer=setTimeout(()=>$('output').textContent='',2200)}
$('#copy').onclick=async()=>{
 actions.hidden=true
 try{await navigator.clipboard.writeText(location.href);notify('链接已复制')}catch{prompt('复制作品链接',location.href)}
}
$('#card').onclick=async()=>{
 const n=current,qr=new Image(),photo=new Image()
 qr.src='qr/'+n+'.png';photo.src=large.src;actions.hidden=true
 try{
 await Promise.all([photo.decode(),qr.decode()])
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1080;c.height=1560;g.fillStyle='#f8f7f0';g.fillRect(0,0,1080,1560)
 g.drawImage(photo,48,48,984,1312);g.fillStyle='#1c1b18';g.font='bold 57px sans-serif';g.fillText(titles[n],50,1449)
 g.fillStyle='#d43815';g.font='bold 29px sans-serif';g.fillText('荒诞日常   /   № '+num(n)+'   ·   AI 影像',52,1514)
 g.drawImage(qr,856,1372,176,176)
 const a=document.createElement('a');a.href=c.toDataURL();a.download=titles[n]+'-分享卡.png';a.click()
 }catch{notify('分享卡生成失败，请稍后重试')}
}
render();sync()

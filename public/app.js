const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
down:"m6 9 6 6 6-6",
heart:"M12 21 3 12C-3 5 6 0 12 6C18 0 27 5 21 12Z",
out:"M6 18 18 6M6 6h12v12",shuffle:"M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3",
search:"M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0",
grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
close:"M5 5 19 19M19 5 5 19",back:"m15 5-7 7 7 7",next:"m9 5 7 7-7 7",
zoom:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",
shrink:"M9 3v6H3m12-6v6h6M3 15h6v6m12-6h-6v6",
link:"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5m2 6a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19",
card:"M4 3h16v18H4zM4 15l5-5 5 5 2-2 4 4M15 7h1v1h-1z",
download:"M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6",share:"M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3"}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
$$('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
const grid=$('#grid'),input=$('input')
const vol=n=>volumes.findIndex(v=>n<=v.end)+1,num=n=>String(n).padStart(3,'0')
const groups=$('#groups')
const newVolumes=volumes.slice(13).map((_,i)=>i+14)
const order=[...newVolumes,11,12,13,9,10,7,8,1,2,3,4,5,6]
const ids=Object.keys(titles).map(Number)
const all=order.flatMap(i=>ids.filter(n=>vol(n)===i))
function topic(n){
 const i=vol(n)-1
 const start=(volumes[i-1]?.end??0)+1
 return volumes[i].groups?.[Math.floor((n-start)/10)]??''
}
let likes=new Set(),filter=0,group='',sequence=[]
try{likes=new Set(JSON.parse(localStorage.getItem('absurd-hearts')||'[]'))}catch{}
const liked=n=>likes.has(n)?'liked':''
function render(){
 const q=input.value.trim()
 sequence=all.filter(n=>(filter===0||(filter==='saved'?likes.has(n):vol(n)===filter))
  &&(!group||topic(n)===group)
  &&(!q||titles[n].includes(q)||Number(q)===n||topic(n).includes(q)||volumes[vol(n)-1].name.includes(q)))
 $('#saved small').textContent=likes.size
 $('#saved').classList.toggle('liked',filter==='saved')
 for(const b of $$('[data-vol], #groups button')){
  const active=b.hasAttribute('data-vol')?+b.dataset.vol===filter:b.dataset.group===group
  b.classList.toggle('active',active)
  b.setAttribute('aria-pressed',active)
 }
 grid.innerHTML=sequence.map(n=>'<figure><button class="photo" data-id="'+n+'"><img loading="lazy" width="480" style="height:auto" src="t/'+n+'.webp" alt="'+titles[n]+'"></button><figcaption><small>'+num(n)+'</small>'+titles[n]+'<button class="'+liked(n)+'" aria-label="收藏'+titles[n]+'" aria-pressed="'+likes.has(n)+'" data-save="'+n+'"><i>'+icon('heart')+'</i></button></figcaption></figure>').join('')
 $('#empty').hidden=!!sequence.length
 $('#empty').textContent=filter==='saved'&&!likes.size?'还没有收藏，点作品旁的爱心就能存到这里。':'没找到这张图，试试其他名称或编号。'
}
function toggle(n){
 if(likes.has(n))likes.delete(n);else likes.add(n)
 try{localStorage.setItem('absurd-hearts',JSON.stringify([...likes]))}catch{}
 if(filter==='saved')return render()
 $('#saved small').textContent=likes.size
 const heart=grid.querySelector('[data-save="'+n+'"]')
 if(heart){
  heart.className=liked(n)
  heart.setAttribute('aria-pressed',likes.has(n))
 }
}
const filterScrollY=()=>scrollY+Math.min(0,$('.hero').getBoundingClientRect().bottom)
function select(i){
 const y=filterScrollY()
 filter=i;group='';input.value='';$('#find').hidden=true
 const topics=volumes[i-1]?.groups
 groups.hidden=!topics
 groups.replaceChildren()
 if(topics)for(const name of ['',...topics]){
  const button=document.createElement('button')
  button.textContent=name||'本辑全部'
  button.dataset.group=name
  button.onclick=()=>{group=name;input.value='';render()}
  groups.append(button)
 }
 render();scrollTo(0,y)
 const active=nav.querySelector('.active')
 if(active){
  const left=active.offsetLeft-nav.scrollLeft
  if(left<0||left+active.offsetWidth>nav.clientWidth-24)
   nav.scrollLeft=active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2
 }else nav.scrollLeft=0
}
const nav=$('nav'),albums=$('#albums'),list=$('#album-list')
const allButton=$('[data-vol="0"]')
allButton.querySelector('sup').textContent=all.length
allButton.onclick=()=>select(0)
for(const i of order){
 const {name}=volumes[i-1]
 const tab=document.createElement('button')
 tab.dataset.vol=i
 tab.textContent=name
 tab.onclick=()=>select(i)
 nav.append(tab)
}
for(const i of [...newVolumes,...volumes.slice(0,13).map((_,i)=>i+1)]){
 const {name,end}=volumes[i-1]
 const count=end-(volumes[i-2]?.end??0)
 const entry=document.createElement('button')
 entry.dataset.album=i
 entry.innerHTML='<small>'+String(i).padStart(2,'0')+' · '+count+' 张</small>'+name
 entry.onclick=()=>{albums.close();select(i)}
 list.append(entry)
}
$('#browse').onclick=()=>{
 for(const b of list.children)b.setAttribute('aria-pressed',+b.dataset.album===filter)
 albums.showModal()
 list.scrollTop=0
 const selected=list.querySelector('[aria-pressed="true"]')
 if(selected)selected.focus()
}
$('.album-head button').onclick=()=>albums.close()
albums.onclick=e=>{if(e.target===albums)albums.close()}
$('#saved').onclick=()=>select(filter==='saved'?0:'saved')
$('#view').onclick=e=>e.currentTarget.setAttribute('aria-pressed',grid.classList.toggle('dense'))
$('#search').onclick=()=>{
 const y=filterScrollY()
 $('#find').hidden=!$('#find').hidden
 input.value='';render();scrollTo(0,y)
 if(!$('#find').hidden)input.focus()
}
$('#find button').onclick=$('#search').onclick
input.oninput=render
$('#about').onclick=()=>$('#info').showModal()
$('#info .close').onclick=()=>$('#info').close()
render()

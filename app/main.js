const $=s=>document.getElementById(s), panel=$('panel'), days=Array.from({length:365},(_,i)=>i)
const date=i=>new Date(2027,0,i+1), fmt=i=>date(i).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
const now=new Date(),today=now.getFullYear()==2027?Math.round((new Date(now.getFullYear(),now.getMonth(),now.getDate())-date(0))/86400000):0
const starter=[['Career','Build my first app',60,'min'],['Learning','Read every morning',20,'pages'],['Health','Train for a 10K',45,'min'],['Finance','Save for a trip to Goa',200,'₹'],['Creativity','Sketch a city scene',30,'min']]
const colors=['#7abaff','#c59aff','#ff9964','#6ce6cc','#ff91c5']
let state=JSON.parse(localStorage.orbit||'null'); if(state?.demo)localStorage.orbitLegacyBackup=localStorage.orbit; if(!state||state.demo)state={goals:state?.goals||structuredClone(starter),logs:{},day:today}
let {goals,logs,day}=state

if(now.getFullYear()==2027)day=today
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const val=(d,i)=>logs[d]?.v[i]||0, score=d=>goals.reduce((a,g,i)=>a+Math.min(1,val(d,i)/g[2]),0)/5
const icons=()=>lucide.createIcons()
let scale=1,paused=state.paused??matchMedia('(prefers-reduced-motion:reduce)').matches
function zoom(n){scale=n?Math.min(1.45,Math.max(.7,scale+n)):1;$('space').style.transform='scale('+scale+')'}
function goHome(){zoom(0);day=today;draw()}
function toggleMotion(){paused=!paused;state.paused=paused;draw()}
function draw(){
 panel.close();state.day=day;localStorage.orbit=JSON.stringify(state)
 $('motion').innerHTML='<i data-lucide="'+(paused?'play':'pause')+'"></i>'

 $('dateBtn').innerHTML='<i data-lucide="calendar-days"></i>'+fmt(day)
 $('count').textContent=Object.keys(logs).length+' / 365 days'
 $('days').innerHTML=days.map(d=>`<button class="${state.photos["d"+d]?"memory ":""}${d==day?'selected':''}" aria-label="${fmt(d)}" title="${fmt(d)} • ${Math.round(score(d)*100)}%" onclick="day=${d};draw();logDay()" style="${logs[d]?'--star:'+['#6456a5','#987afa','#c0aaff','#9edfff','#fff'][Math.floor(score(d)*4)]:''}"></button>`).join('')
 $('months').innerHTML=days.filter(d=>date(d).getDate()==1).map(d=>`<span style="grid-column:${innerWidth<=700?'auto':1+Math.round(d/5)}">${fmt(d).slice(0,3)}</span>`).join('')
 const pos=innerWidth<=700?[[50,51,31],[23,29,16],[77,28,14],[21,72,14],[78,71,17]]:[[50,50,19],[26,37,8.2],[73,29,7.2],[19,70,6],[80,68,8.8]]
 $('worlds').innerHTML=goals.map(([name,,target],i)=>{
 let [x,y,size]=pos[i],ring=i==1?'<div class=ring></div>':''
 return `<button class=world onclick="mission(${i})" style="left:${x}%;top:${y}%;--size:min(${size}vw,${size*2.25}vh);--c:${colors[i]}">${ring}<img alt="" src="${i}.webp">${i==0?'<canvas width=400 height=400></canvas>':''}${ring.replace('=ring','="ring front"')}${state.photos['p'+i]?'<img class=mini alt="" data-photo="p'+i+'">':''}<div class=tag><span>${esc(name)}</span> <em>${Math.round(val(day,i)/target*100)}%</em></div></button>`
 }).join('')
 icons();loadPhotos()
}
function show(title,body){
 panel.innerHTML='<button aria-label="Close" class=close onclick="panel.close()"><i data-lucide=x></i></button><h2>'+title+'</h2>'+body
 icons();panel.showModal();panel.scrollTop=0
}
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()}
function logDay(){
 show(fmt(day),`<p>Day ${day+1} of 365 · Enter your daily totals.</p><form id=entry>${goals.map(([name,goal,target,unit],i)=>`<label class=row><img src="${i}.webp" alt=""><div>${esc(name)}<span>${esc(goal)} · ${target} ${esc(unit)}</span></div><input type=number min=0 max=100000000 step=any placeholder=0 value="${val(day,i)||''}"></label>`).join('')}<label>Milestone title (optional)<input id=milestone maxlength=70 placeholder="My first 5K" value="${esc(logs[day]?.title||'')}"></label><label>Reflection<textarea placeholder="What moved you forward?">${esc(logs[day]?.note||'')}</textarea></label><button class=primary>Save day</button></form>${logs[day]?'<button onclick="removeLog()">Remove this log</button>':''}`)
 $('entry').onsubmit=e=>{e.preventDefault();logs[day]={v:[...panel.querySelectorAll('input[type=number]')].map(t=>+t.value),title:$('milestone').value.trim(),note:panel.querySelector('textarea').value};draw()}
 attach($('entry'),'d'+day)
}
function missions(){
 show('Missions','<p>Choose a planet to set its vision and daily target.</p>'+goals.map(([name,goal,target,u],i)=>`<button class=row onclick="mission(${i})"><img src="${i}.webp" alt=""><div>${esc(name)}<span>${esc(goal)}</span></div>${target} ${esc(u)} ›</button>`).join(''))
}
function mission(i){
 const [name,goal,target,u]=goals[i]
 show(esc(name),`<div class=row><img src="${i}.webp" alt=""><div>${esc(goal)}<span>${fmt(day)} · ${val(day,i)} / ${target} ${esc(u)}</span></div></div><button class=primary onclick="logDay()">Log progress</button><p>Edit your mission for 2027</p><form id=edit>${['Planet name','Vision','Daily target','Unit'].map((label,j)=>`<label>${label}<input required ${j==2?'type=number min=.01 max=100000000 step=any':'pattern=".*\\S.*" maxlength='+[14,90,0,10][j]} value="${esc(goals[i][j])}"></label>`).join('')}<span>Changes apply to the full year, including past logs.</span><button class=primary>Save mission</button></form>`)
 $('edit').onsubmit=e=>{e.preventDefault();goals[i]=[...panel.querySelectorAll('input:not([type=file])')].map((t,j)=>j==2?+t.value:t.value.trim());draw()}
 attach($('edit'),'p'+i)
}
function insights(){
 const n=Object.keys(logs).length
 let best=0,run=0;days.forEach(d=>{run=logs[d]?run+1:0;best=Math.max(run,best)})
 show('2027 insights',`<p>${n} day${n===1?"":"s"} logged · ${best} day best streak</p>`+goals.map(([name,,target,u],i)=>`<div class=row><img src="${i}.webp" alt=""><div>${esc(name)}<span>${days.filter(d=>val(d,i)>=target).length} days at target</span></div>${days.reduce((a,d)=>a+val(d,i),0).toLocaleString()} ${esc(u)}</div>`).join('')+'<p>Planet percentages show the selected day. Brighter stars mean you met more of your five daily targets.</p>')
}
function calendar(m=date(day).getMonth()){
 const month=new Date(2027,m),title=month.toLocaleDateString('en-US',{month:'long',year:'numeric'})
 const people=birthdays.slice(m*2,m*2+2)
 const dates=days.filter(d=>date(d).getMonth()===m)
 const cells=dates.map(d=>{
  const num=date(d).getDate(),person=people.find(p=>+p.dob.slice(-2)===num)
  const label=fmt(d)+(person?' • '+person.name+'’s birthday':'')+(logs[d]?' • Logged':'')
  return `<button aria-label="${label}" title="${label}" class="${logs[d]?'done':''} ${day===d?'selected':''} ${person?'birthday':''}" onclick="day=${d};draw();logDay()">${num}</button>`
 }).join('')
 show('Star calendar',`<div class=calLayout><div><div class=calNav><button aria-label="Previous month" ${m?'':'disabled'} onclick="calendar(${m-1})">‹</button>${title}<button aria-label="Next month" ${m<11?'':'disabled'} onclick="calendar(${m+1})">›</button></div>
 <div class=grid>${'SMTWTFS'.split('').map(x=>'<center>'+x+'</center>').join('')}${'<div></div>'.repeat(month.getDay())}${cells}</div>
 <div class=legend><span>● &nbsp;Logged</span><span>✦ &nbsp;Birthday</span> Select a date to log</div></div>
 <div class=spotlight><small>✦ &nbsp; BORN THIS MONTH</small>
 ${people.map(p=>`<article><img src="${portraits[p.id]}" alt="${p.name}"><div><time datetime="${p.dob}">${fmt(dates[+p.dob.slice(-2)-1]).split(',')[0]} · ${p.dob.slice(0,4)}</time><a href="${p.bio}" target="_blank" rel="noopener noreferrer">${p.name} ↗</a></div><p>${p.fact}</p></article>`).join('')}
 <details><summary>Portrait credits</summary>${people.map(p=>`<p><a href="${p.photo}" target="_blank" rel="noreferrer">${p.name}</a> · ${p.by} · <a href="${p.url}" target="_blank" rel="noreferrer">${p.license}</a></p>`).join('')}Wikimedia Commons thumbnails, displayed in circular frames.</details></div></div>`)
}
function settings(){
 show('My universe','<p>Your progress is saved in this browser on this device.</p><button onclick="missions()">Customize planets ›</button><button onclick="downloadData()">Download backup ↓</button>')
}

async function downloadData(){const images={};for(const key in state.photos)images[key]=await media(key);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...state,images})],{type:'application/json'}));a.download='orbit-2027.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
state.photos ||= {}
let dbPromise
function media(key,src){
 dbPromise ||= new Promise((resolve,reject)=>{
  const q=indexedDB.open('orbit-photos',1)
  q.onupgradeneeded=()=>q.result.createObjectStore('images')
  q.onerror=()=>reject(q.error)
  q.onsuccess=()=>resolve(q.result)
 })
 return dbPromise.then(db=>new Promise((resolve,reject)=>{
  const tx=db.transaction('images',src===undefined?'readonly':'readwrite'),s=tx.objectStore('images')
  const req=src===undefined?s.get(key):src?s.put(src,key):s.delete(key)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
 }))
}
function loadPhotos(){
 document.querySelectorAll('img[data-photo]').forEach(img=>{
  media(img.dataset.photo).then(src=>{if(src)img.src=src}).catch(()=>img.alt='Photo unavailable')
 })
}
function gallery(){
 const cards=Object.keys(state.photos).filter(k=>state.photos[k]).sort((a,b)=>b[0].localeCompare(a[0])||Number(b.slice(1))-Number(a.slice(1)))
 show('My board','<p>Choose a planet to pin a vision photo. Add a photo or screenshot to a daily log to mark a milestone with a gold star.</p><div class=photos>'+cards.map(k=>{
 const i=Number(k.slice(1)),goal=k.startsWith('p')
 return `<button onclick="${goal?'mission('+i+')':'day='+i+';draw();logDay()'}"><img data-photo="${k}" alt=""><span>${goal?esc(goals[i][0]):fmt(i)}</span>${esc(goal?goals[i][1]:logs[i]?.title||'Milestone')}</button>`
 }).join('')+'</div><button class=primary onclick="logDay()">Log a milestone · '+fmt(day)+'</button><button onclick="missions()">Choose a planet</button><p>Images stay in this browser and are included in downloaded backups.</p>')
 loadPhotos()
}
function attach(form,key){
 const box=document.createElement('div')
 box.className='photoBox'
 box.innerHTML=`<b>${key[0]=='p'?'Vision photo':'Personal milestone'}</b><img hidden class=preview alt="Image preview"><input type=file accept="image/png,image/jpeg,image/webp"><button type=button>Add photo or screenshot</button><button type=button hidden>Remove</button><div role=status></div>`
 form.prepend(box)
 const file=box.querySelector('input'),img=box.querySelector('img'),[pick,remove]=box.querySelectorAll('button'),status=box.lastChild,save=form.querySelector('.primary')
 let pending,version=0
 function preview(src){
  if(src)img.src=src
  img.hidden=remove.hidden=!src;remove.style.display=src?'inline-flex':'none'
  pick.textContent=src?'Replace image':'Add photo or screenshot'
 }
 preview(null)
 if(state.photos[key])media(key).then(src=>{if(!version)preview(src)}).catch(()=>status.textContent='Could not load photo.')
 pick.onclick=()=>file.click()
 remove.onclick=()=>{version++;pending=null;preview(null);status.textContent='Save to remove the image.'}
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return
  version++;file.value='';pick.disabled=remove.disabled=save.disabled=true
  try{
   if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>20000000)throw Error()
   const bitmap=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height))
   c.width=Math.max(1,Math.round(bitmap.width*scale));c.height=Math.max(1,Math.round(bitmap.height*scale))
   c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close()
   pending=c.toDataURL('image/webp',.9);preview(pending);status.textContent='Save to keep this image on this device.'
  }catch{status.textContent='Choose a valid PNG, JPEG or WebP up to 20 MB.'}
  finally{pick.disabled=remove.disabled=save.disabled=false}
 }
 const submit=form.onsubmit
 form.onsubmit=async e=>{
  e.preventDefault();if(save.disabled)return
  if(pending!==undefined){
   save.disabled=true
   try{await media(key,pending);if(pending)state.photos[key]=true;else delete state.photos[key]}
   catch{status.textContent='Cannot save image. Check browser storage and try again.';return}
   finally{save.disabled=false}
  }
  if(form.isConnected)submit(e)
 }
}
async function removeLog(){
 if(!confirm('Remove this daily entry and its milestone?'))return
 const d=day
 if(state.photos['d'+d])await media('d'+d,null)
 delete state.photos['d'+d];delete logs[d];draw()
}

draw();let mobile=innerWidth<=700;onresize=()=>{if(!panel.open&&mobile!=(innerWidth<=700)){mobile=!mobile;draw()}}
$('paths').innerHTML='<defs><radialGradient id="shine"><stop stop-color="white"/><stop offset=".2" stop-color="#b0caff"/><stop offset="1" stop-color="#7aaaff" stop-opacity="0"/></radialGradient><circle id="spark" r="7" fill="url(#shine)"/></defs>'+[[260,120,-11],[360,164,12],[460,198,-12],[610,242,10]].map(([rx,ry,a],i)=>`<g transform="translate(500 250) rotate(${a})"><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#abbfff" stroke-opacity="${.38-i*.056}" stroke-width=".8"/>${[0,1,2].map(j=>`<use href="#spark"><animateMotion dur="${65+i*22}s" begin="-${j*22+i*7}s" repeatCount="indefinite" path="M ${rx} 0 A ${rx} ${ry} 0 1 1 -${rx} 0 A ${rx} ${ry} 0 1 1 ${rx} 0"/></use>`).join('')}</g>`).join('')
let last=0,phase=0
function animate(t){
 requestAnimationFrame(animate)
 const paths=$('paths')
 if(paused){if(!paths.animationsPaused())paths.pauseAnimations();return}
 if(paths.animationsPaused())paths.unpauseAnimations()
 if(t-last<55||panel.open)return
 last=t;phase+=.021
 const c=document.querySelector('canvas'),img=c.previousElementSibling
 if(!img.naturalWidth)return
 const ctx=c.getContext('2d')
 img.style.opacity=0;ctx.clearRect(0,0,400,400)
 for(let y=0;y<400;y+=2){
 const normal=Math.sin(y*.067+phase)*Math.cos(y*.019-phase)
 ctx.drawImage(img,0,y*2,800,4,normal*2, y,400,2)
 }
}
requestAnimationFrame(animate)
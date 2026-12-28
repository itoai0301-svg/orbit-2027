const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});let p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(90000);p.on('pageerror',console.log)
try{
await p.route('http://localhost:4173/**',r=>r.fulfill({path:'Orbit.html',contentType:'text/html'}))
await p.goto('http://localhost:4173/')
await p.evaluate(()=>document.fonts.ready)
for(const width of [320,360,384,390,412,430,700,768]){
await p.setViewportSize({width,height:800})
await p.waitForTimeout(150)
for(let n of [0,100]){
const problems=await p.evaluate(n=>{
logs[day]={v:goals.map(g=>g[2]*n/100)};draw()
return [...document.querySelectorAll('.tag')].filter(t=>{
const r=t.getBoundingClientRect()
return r.height>24||r.left<0||r.right>innerWidth||t.firstElementChild.scrollWidth>t.firstElementChild.clientWidth
}).map(t=>t.innerText)
},n)
if(problems.length)throw Error(width+' '+problems)
if(width===384&&!n)await p.screenshot({path:'mobile-fixed.png',fullPage:true})
}
console.log(width,'passed')
}
}finally{await b.close()}})()

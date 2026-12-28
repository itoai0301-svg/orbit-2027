const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});let p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(90000);p.on('pageerror',console.log)
try{
await p.route('http://localhost:4173/**',r=>r.fulfill({path:'Orbit.html',contentType:'text/html'}))
await p.goto('http://localhost:4173/')
p.setDefaultTimeout(9000)
for(let width of [1300,390]){
 await p.setViewportSize({width,height:850})
 await p.click('#dateBtn')
 for(let m=0;m<12;m++){
 if(m)await p.click('[aria-label="Next month"]')
 await p.waitForFunction(()=>[...document.querySelectorAll('article img')].filter(x=>x.naturalWidth>0).length===2)
 if(await p.locator('.birthday').count()!=2)throw Error('birthday')
 if(m===6)await p.screenshot({path:'scratch/calendar'+width+'.png'})
 }
 await p.click('.birthday');console.log(width,await p.textContent('h2'));await p.click('#entry .primary');await p.click('#dateBtn');console.log(await p.locator('.birthday.done').count());await p.click('.close');await p.click('nav button')
}
}finally{await b.close()}})()

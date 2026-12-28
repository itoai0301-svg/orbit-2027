const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});let p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(90000);p.on('pageerror',console.log)
try{
await p.route('http://localhost:4173/**',r=>r.fulfill({path:'Orbit.html',contentType:'text/html'}))
await p.goto('http://localhost:4173/')
p.setDefaultTimeout(12000)
for(let width of [1400,390]){
await p.setViewportSize({width,height:860})
for(let sel of ['.world','.actions .primary']){
await p.click(sel)
if(sel!='.world')await p.fill('#milestone','First 5K')
await p.setInputFiles('form input[type=file]',sel=='.world'?'app/2.webp':'app/sky.webp')
await p.waitForSelector('.preview:visible')
await p.click('form .primary')
await p.waitForSelector('dialog',{state:'hidden'})
}
await p.reload()
await p.click('#album')
await p.waitForSelector('.photos button:nth-child(2) img[src]')
console.log(width,await p.innerText('.photos'),await p.locator('.memory').count())
await p.screenshot({path:'scratch/gallery'+width+'.png'})
await p.click('.close');await p.click('.avatar')
let [dl]=await Promise.all([p.waitForEvent('download'),p.click('text=Download backup')])
console.log(Object.keys(JSON.parse(require('fs').readFileSync(await dl.path())).images))
await p.click('.close')
for(let sel of ['.world','.actions .primary']){
await p.click(sel);await p.click('.photoBox button:last-of-type');await p.click('form .primary');await p.waitForSelector('dialog',{state:'hidden'})
}
await p.reload();console.log(await p.locator('.mini,.memory').count())
}
}finally{await b.close()}})()

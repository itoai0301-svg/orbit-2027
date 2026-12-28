const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});let p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(90000);p.on('pageerror',console.log)
await p.goto(process.argv[2]||'http://127.0.0.1:4173')
for(let [width,height] of [[1440,900],[390,844]]){
await p.setViewportSize({width,height});await p.waitForTimeout(350);await p.screenshot({path:width+'.png',fullPage:true})}
await p.click("#days button:last-child");await p.fill("#entry input[type=number]","90");await p.fill("textarea","tested");await p.click("text=Save day");await p.reload();console.log(await p.textContent("#count"),await p.textContent("#dateBtn"),await p.textContent(".tag"));await p.click(".world");await p.fill("#edit input:not([type=file])","Focus");await p.click("text=Save mission");await p.click("text=Insights");console.log(await p.textContent("dialog"));await p.click(".close");await p.click("#dateBtn");await p.click(".grid .selected");console.log(await p.inputValue("textarea"));
await b.close()})()

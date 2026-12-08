const assert=require('assert/strict'),fs=require('fs');
(async()=>{
const http=require('http'),path=require('path');const server=http.createServer((req,res)=>{const name=req.url.split('?')[0],file=path.join(__dirname,name==='/'?'index.html':name);fs.readFile(file,(e,d)=>{res.statusCode=e?404:200;res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');res.end(e?'missing':d)})});await new Promise(r=>server.listen(0,'127.0.0.1',r));

const c=(await import('/workspace/scratch/1865dfe8a7cf/browser-tools/node_modules/@sparticuz/chromium/build/index.js')).default;
const {chromium}=require('/workspace/scratch/1865dfe8a7cf/browser-tools/node_modules/playwright-core');const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
fs.mkdirSync('/tmp/qa-art5',{recursive:true});let checks=0;
for(const [width,height]of [[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
const p=await b.newPage({viewport:{width,height}});let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.TEST_URL||'http://127.0.0.1:'+server.address().port+'/');await p.waitForFunction(()=>typeof Idioms!=='undefined');
await p.evaluate(()=>{world='idiom';target=10;newRound('idiom-rebus-all');Adventure.showStep('play',false);start();});
for(let n=41;n<=50;n++){
 await p.evaluate(n=>{phase='playing';completed=0;questions=Idioms.deck('idiom-rebus-all');turn=questions.findIndex(q=>q.id==='rebus-v1-'+n);idiomReading=false;showQuestion();},n);
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(80);
 const result=await p.evaluate(()=>{const pic=document.querySelector('.idiomPicture'),buttons=[...document.querySelectorAll('#choices button')];return {texts:[...pic.querySelectorAll('text')].map(x=>x.textContent),href:pic.querySelector('image').getAttribute('href'),ratio:pic.getBoundingClientRect().width/pic.getBoundingClientRect().height,contain:pic.querySelector('image').getAttribute('preserveAspectRatio'),viewBox:pic.getAttribute('viewBox'),overflow:document.documentElement.scrollWidth>innerWidth+2,buttonOK:buttons.every(b=>{const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&b.scrollWidth<=b.clientWidth+2}),idx:questions[turn].options.indexOf(questions[turn].value)};});
 assert(!result.overflow,`${width} q${n} overflow`);assert(result.buttonOK,`${width} q${n} buttons`);assert(result.ratio>0,'visible image');assert.equal(result.contain,'xMidYMid meet');assert.equal(result.viewBox,'0 0 320 320');
 const response=await p.request.get(new URL(result.href,p.url()).href);assert(response.ok());

 if(width===390||width===1366)await p.screenshot({path:`/tmp/qa-art5/${width}-${n}.png`,fullPage:true});
 if(width===1366)await p.locator('.idiomPicture').screenshot({path:`/tmp/qa-art5/card-${n}.png`});
 await p.locator('#choices button').nth(result.idx).click();assert(await p.evaluate(()=>idiomReading&&!document.getElementById('idiomReview').hidden));
 const box=await p.locator('.idiomPicture').boundingBox();assert(Math.abs(box.width-box.height)<1,'reading image square');assert(box.width>=160,'reading image readable');
 const time=await p.evaluate(()=>({remaining,elapsedTenths}));await p.waitForTimeout(130);assert.deepEqual(await p.evaluate(()=>({remaining,elapsedTenths})),time,'reading pause');
 await p.locator('#next').click();assert(!(await p.evaluate(()=>idiomReading)));checks++;
}
await p.evaluate(()=>returnHome());assert.equal(await p.evaluate(()=>phase),'ready');
// Countdown mode also pauses while the explanation is visible.
await p.evaluate(()=>{world='idiom';target=0;newRound('idiom-rebus-all');Adventure.showStep('play',false);start();});
const answer=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(answer).click();const remaining=await p.evaluate(()=>window.eval('remaining'));await p.waitForTimeout(1100);assert.equal(await p.evaluate(()=>window.eval('remaining')),remaining);await p.locator('#next').click();
await p.evaluate(()=>returnHome());
assert.deepEqual(errors,[]);await p.close();
}
await b.close();server.close();console.log('PASS '+checks+' answer/review/next flows; 5 viewports; fixed/timed reading pause; full square images; readable touch buttons. Browser simulation only.');
})().catch(e=>{console.error(e);process.exit(1)});

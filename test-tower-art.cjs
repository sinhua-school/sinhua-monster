const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
(async()=>{
const deps=process.env.BROWSER_DEPS||'/tmp/sinhua-browser/node_modules';const{chromium}=require(deps+'/playwright-core');const c=(await import(deps+'/@sparticuz/chromium/build/index.js')).default;
const server=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.statusCode=e?404:200;r.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');r.end(e?'missing':d)})});await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const base=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port;
try{for(const[width,height]of[[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]]){
const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.waitForFunction(()=>window.TowerArt);
if(await p.locator('#enterCourse').isVisible()){
  await p.locator('#enterCourse').click();
  await p.locator('#chooseCourseGame').click();
}else if(await p.locator('#scopeNext').count()){
  await p.locator('#scopeNext').click();
}
await p.locator('[data-adventure=tower]').click();
await p.evaluate(()=>{tower={blocks:0,stars:[]};stackLayout=[];stackSky=Array(6).fill(0);raceType='race';target=5;newRound('mixed');start()});
assert.equal(await p.evaluate(()=>TowerArt.assets.length),2);
assert(await p.locator('.towerBackdrop').evaluate(e=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth===900);i.onerror=()=>r(false);i.src=getComputedStyle(e).backgroundImage.slice(5,-2)})));
const wrong=await p.evaluate(()=>questions[turn].options.findIndex(x=>x!==questions[turn].value));await p.locator('#choices button').nth(wrong).click();
for(let n=0;n<5;n++){await p.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,n);const i=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(i).click();}
await p.waitForFunction(()=>phase==='finished');assert.deepEqual(await p.evaluate(()=>[completed,independent,mistakes,tower.blocks]),[5,4,1,5]);
await p.evaluate(()=>{returnHome();world='tower';newRound('mixed');start()});
for(const count of[1,7,25,100]){await p.evaluate(n=>{tower.blocks=n;drawWorld(false)},count);assert(await p.locator('#worldScene .shapePiece').count()>0);assert(await p.locator('#worldScene .shapePiece').evaluateAll(xs=>xs.every(x=>x.dataset.material==='wood'&&getComputedStyle(x).opacity==='1')));assert(await p.locator('#choices button').evaluateAll(xs=>xs.every(x=>{const r=x.getBoundingClientRect();return r.height>=44&&r.x>=0&&r.right<=innerWidth+1})));assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));if(count===1){const ground=await p.locator('#worldScene').evaluate(e=>{const b=e.querySelector('.risingStack'),r=e.getBoundingClientRect();return {actual:r.bottom-b.getBoundingClientRect().bottom,expected:r.height*.165,tile:parseFloat(getComputedStyle(e).getPropertyValue('--tile')), sceneWidth:e.clientWidth}});assert(Math.abs(ground.actual-ground.expected)<2,'stack baseline must rest on generated platform');assert(ground.tile>=7&&ground.tile*8<=ground.sceneWidth,'blocks fit the responsive stage width');}if(count===7)await p.screenshot({path:`/tmp/tower-art-${width}.png`,fullPage:true});}
const old=await p.evaluate(()=>{const board=document.querySelector('#worldScene .risingStack');window.savedBoard=board;window.savedPiece=board.lastElementChild;return board.children.length});
await p.evaluate(()=>drawWorld(false));assert(await p.evaluate(()=>savedBoard===document.querySelector('#worldScene .risingStack')&&savedPiece.isConnected),'stable nodes, no redraw flicker');
await p.emulateMedia({reducedMotion:'no-preference'});assert(await p.evaluate(()=>{document.body.classList.remove('reducedEffects');tower.blocks++;drawWorld(true);return !!document.querySelector('#worldScene .shapePiece[data-drop-start]')}));await p.waitForFunction(()=>!document.querySelector('#worldScene .shapePiece[data-drop-start]'));
await p.evaluate(()=>{document.body.classList.add('reducedEffects');tower.blocks++;drawWorld(true)});assert.equal(await p.locator('#worldScene .shapePiece[data-drop-start]').count(),0);
// Fast repeated rendering retains board and existing nodes, and one frame clock settles.
await p.evaluate(()=>{document.body.classList.remove('reducedEffects');for(let n=0;n<8;n++){tower.blocks++;drawWorld(true)}});await p.waitForTimeout(360);assert.equal(await p.locator('#worldScene .shapePiece[data-drop-start]').count(),0);
await p.evaluate(()=>{target=0;duration=60;newRound('mixed');start()});const time=await p.evaluate(()=>remaining);await p.waitForTimeout(1100);assert((await p.evaluate(()=>remaining))<time);await p.evaluate(()=>returnHome());
assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,height,'complete round, 1/7/25/100 blocks, images, stable DOM, fast drops, reduced effects, countdown, return');}
console.log('PASS six browser simulations; not real devices.');}finally{await b.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});

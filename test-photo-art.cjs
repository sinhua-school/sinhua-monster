const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict'),cp=require('child_process');
(async()=>{
const {chromium}=require('playwright');const server=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.statusCode=e?404:200;r.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');r.end(e?'missing':d)});});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
for(const [width,height]of[[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForFunction(()=>window.PhotoArt);
await p.locator('[data-adventure=photo]').click();await p.evaluate(()=>{raceType='race';target=15;newRound('mixed');start();});
const wrong=await p.evaluate(()=>questions[turn].options.findIndex(x=>x!==questions[turn].value));await p.locator('#choices button').nth(wrong).click();assert.equal(await p.evaluate(()=>openTiles.length),0,'wrong answer does not reveal');
let expected=[];
for(let n=0;n<15;n++){
 await p.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,n);
 const before=await p.evaluate(()=>({photo:photoNumber,combo,open:[...openTiles]}));
 const i=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(i).click();
 if(expected.length===12)expected=[];
 const order=(before.combo+1)%3===0?[5,6,4,7,1,2,9,10,0,3,8,11]:[0,3,8,11,1,2,9,10,4,7,5,6];expected.push(order.find(x=>!expected.includes(x)));
 assert.deepEqual(await p.evaluate(()=>[...openTiles]),expected,'unchanged reveal and combo order');
 assert.equal(await p.locator('#worldScene .photoArtImage .clear').count(),expected.length);
 if(n===2||n===11)await p.screenshot({path:`/tmp/photo-art-${width}-${n+1}.png`,fullPage:true});
}
await p.waitForFunction(()=>phase==='finished');assert.deepEqual(await p.evaluate(()=>[completed,independent,mistakes,photoNumber,openTiles.length]),[15,14,1,1,3]);
await p.evaluate(()=>{returnHome();world='photo';target=5;newRound('mixed');start();});
for(let pic=0;pic<9;pic++){
 await p.evaluate(pic=>{photoOrder=[pic];photoNumber=0;openTiles=Array.from({length:12},(_,i)=>i);drawWorld(false);},pic);
 const shape=await p.locator('#worldScene .photoArtImage').evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect(),scene=e.closest('#worldScene').getBoundingClientRect();return{src:s.backgroundImage,fit:s.backgroundSize,inside:r.left>=scene.left&&r.right<=scene.right&&r.top>=scene.top&&r.bottom<=scene.bottom,w:r.width,h:r.height}});
 assert.equal(shape.fit,'contain');assert(shape.inside);assert(shape.w>30&&shape.h>25);
 assert(await p.evaluate(src=>new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i.naturalWidth>0);i.onerror=()=>resolve(false);i.src=src.slice(5,-2)}),shape.src),'original photo decodes');
}
const view=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,buttons:[...document.querySelectorAll('#choices button')].map(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.width>=44&&r.height>=44&&(hit===e||e.contains(hit))})}));assert(!view.overflow);assert(view.buttons.every(Boolean));
await p.evaluate(()=>{window.oldPhoto=document.querySelector('#worldScene .photoArtImage');window.oldTile=oldPhoto.children[0];drawWorld(false)});assert(await p.evaluate(()=>oldPhoto===document.querySelector('#worldScene .photoArtImage')&&oldTile.isConnected),'stable DOM');
await p.emulateMedia({reducedMotion:'no-preference'});await p.evaluate(()=>{openTiles=[];drawWorld(false);openTiles=[0];drawWorld(true)});assert(await p.evaluate(()=>document.querySelector('#worldScene .photoArtImage').getAnimations({subtree:true}).length>0));await p.waitForTimeout(230);assert.equal(await p.evaluate(()=>document.querySelector('#worldScene .photoArtImage').getAnimations({subtree:true}).length),0);
await p.evaluate(()=>{document.body.classList.add('reducedEffects');openTiles=[0,1];drawWorld(true)});assert.equal(await p.evaluate(()=>document.querySelector('#worldScene .photoArtImage').getAnimations({subtree:true}).length),0);
await p.evaluate(()=>{target=0;duration=60;newRound('mixed');start()});const t=await p.evaluate(()=>remaining);await p.waitForTimeout(1100);assert((await p.evaluate(()=>remaining))<t);await p.evaluate(()=>returnHome());assert.equal(await p.evaluate(()=>phase),'ready');assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,height,'15 answers, original 9 photos, reveal order, correction, stable nodes, motion, timed and return');
}
for(const f of ['idioms.js','rebus-extra.js','rebus-cards.js','sayings-data.js','sayings-cards.js','sorting-data.js','game.js','style.css'])assert.equal(fs.readFileSync(path.join(__dirname,f),'utf8'),cp.execFileSync('git',['show','origin/main:'+f],{cwd:__dirname,encoding:'utf8'}),f+' must remain unchanged');
console.log('PASS five browser simulations (not real devices); question, score and photo source files unchanged.');
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

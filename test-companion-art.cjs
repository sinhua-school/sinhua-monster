const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
(async()=>{
 const server=http.createServer((req,res)=>{const file=path.join(__dirname,req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0]);fs.readFile(file,(e,d)=>{res.statusCode=e?404:200;res.end(e?'missing':d)})});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const {chromium}=require('playwright');const launch={headless:true};if(process.env.CHROMIUM_MODULE){const c=(await import(process.env.CHROMIUM_MODULE)).default;launch.executablePath=await c.executablePath();launch.args=c.args;}
 const browser=await chromium.launch(launch),base=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port+'/',out=process.env.QA_OUTPUT||'/tmp/companion-art';fs.mkdirSync(out,{recursive:true});let rounds=0;
 try{
 for(const [width,height]of [[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.locator('[data-adventure=monster]').click();
  for(let member=0;member<6;member++){
   await p.locator('#familyHome').evaluate(e=>e.open=true);await p.locator('#familyChoices button').nth(member).click();
   assert.equal(await p.evaluate(()=>localStorage.getItem('sinhua-companion')),String(member));
   await p.evaluate(()=>{target=5;newRound('mixed');start()});await p.waitForFunction(()=>phase==='playing');
   const state=()=>p.locator('#companionPortrait').getAttribute('data-pose');assert.equal(await state(),'idle');
   const inspect=await p.locator('#companionPortrait').evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {fit:s.backgroundSize,display:s.display,w:r.width,h:r.height,url:s.backgroundImage}});assert.equal(inspect.fit,'contain');assert.notEqual(inspect.display,'none');assert(inspect.w>0&&inspect.h>0);assert(inspect.url.includes(member+'-idle.webp'));
   const loaded=await p.evaluate(async member=>Promise.all(['idle','encourage','correct','victory'].map(pose=>new Promise(resolve=>{const i=new Image;i.onload=()=>resolve(i.naturalWidth===384&&i.naturalHeight===384);i.onerror=()=>resolve(false);i.src='companion-v1-'+member+'-'+pose+'.webp'}))),member);assert(loaded.every(Boolean));
   const wrong=await p.evaluate(()=>questions[turn].options.findIndex(x=>x!==questions[turn].value));await p.locator('#choices button').nth(wrong).click();assert.equal(await state(),'encourage');
   await p.screenshot({path:path.join(out,`${width}-${member}-encourage.png`)});
   for(let n=0;n<5;n++){
    const correct=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(correct).click();if(n<4)assert.equal(await state(),'correct');else assert(['correct','victory'].includes(await state()));
    if(n===0&&member===3)await p.screenshot({path:path.join(out,`${width}-correct.png`)});
    if(n<4){await p.waitForFunction(n=>completed===n+1&&!answered,n);assert.equal(await state(),'idle');}
   }
   await p.waitForFunction(()=>phase==='finished');assert.deepEqual(await p.evaluate(()=>[completed,independent,mistakes]),[5,4,1]);assert.equal(await p.locator('.resultHero .familyPortrait').getAttribute('data-pose'),'victory');assert.equal(await p.locator('.resultHero .familyPortrait').getAttribute('data-member'),String(member));assert.equal(await p.locator('.resultHero .familyPortrait').evaluate(e=>e.getAnimations().length),0);
   if(member===3)await p.screenshot({path:path.join(out,`${width}-victory.png`)});
   await p.evaluate(()=>returnHome());assert.equal(await state(),'idle');await p.locator('[data-adventure=monster]').click();rounds++;
  }
  await p.reload();assert.equal(await p.locator('#companionPortrait').getAttribute('data-member'),'5');assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,height,'six partners actual wrong/correct/new-question/finish/restart and reload');
 }
 const p=await browser.newPage({viewport:{width:1366,height:900}});await p.goto(base);await p.locator('[data-adventure=monster]').click();await p.evaluate(()=>{document.body.classList.add('reducedEffects');Family.strike(true)});assert.equal(await p.locator('#battleHero').evaluate(e=>e.getAnimations().length),0);await p.evaluate(()=>{document.body.classList.remove('reducedEffects');Family.strike(true)});assert(await p.locator('#battleHero').evaluate(e=>e.getAnimations().length)>0);await p.evaluate(()=>Family.question());assert.equal(await p.locator('#battleHero').evaluate(e=>e.getAnimations().length),0);
 await p.evaluate(()=>{for(let i=0;i<50;i++){Family.say('correct');Family.question()}});assert.equal(await p.locator('#heroPortrait').getAttribute('data-pose'),'idle');await p.waitForTimeout(350);assert.equal(await p.locator('#heroPortrait').getAttribute('data-pose'),'idle');await p.close();
 console.log('PASS',rounds,'complete rounds; 24 assets, contain, poses, independent/correction counts, selection persistence, reduced motion/effects and rapid reset. Chromium simulation only.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

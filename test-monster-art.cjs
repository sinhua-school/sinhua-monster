const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
(async()=>{
 const root=process.env.BROWSER_TOOLS;if(!root)throw Error('Set BROWSER_TOOLS to directory with playwright-core and @sparticuz/chromium');
 const server=http.createServer((req,res)=>{const name=req.url.split('?')[0],file=path.join(__dirname,name==='/'?'index.html':name);fs.readFile(file,(e,d)=>{res.statusCode=e?404:200;res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');res.end(e?'missing':d)})});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const c=(await import(root+'/node_modules/@sparticuz/chromium/build/index.js')).default,{chromium}=require(root+'/node_modules/playwright-core');const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const base=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port+'/';let checks=0;
 try{
 for(const [width,height] of [[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
  const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.locator('[data-adventure=monster]').click();
  const modes=await p.evaluate(()=>['mixed','strokes',...['science','social'].map(s=>Object.keys(TermSubjects.units).find(k=>TermSubjects.units[k].subject===s))]);
  for(const mode of modes){
   await p.evaluate(m=>{world='monster';target=5;newRound(m);start()},mode);
   await p.waitForFunction(()=>phase==='playing'&&!answered);
   assert.equal(await p.evaluate(()=>MonsterArt.version),5);
   const subject=await p.locator('#arena').getAttribute('data-subject');
   const info=await p.locator('.beastImage').evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect(),a=e.parentElement.getBoundingClientRect();return {fit:s.backgroundSize,image:s.backgroundImage,inside:r.left>=a.left&&r.right<=a.right&&r.top>=a.top&&r.bottom<=a.bottom,w:r.width,h:r.height}});
   assert.equal(info.fit,'contain');assert(info.image.startsWith('url("data:image/webp;base64,'));assert(info.inside,JSON.stringify({width,height,subject,info}));assert(info.w>=50&&info.h>=50);
   const loaded=await p.locator('.beastImage').evaluate(e=>new Promise(resolve=>{const i=new Image;i.onload=()=>resolve(i.naturalWidth===384);i.onerror=()=>resolve(false);i.src=getComputedStyle(e).backgroundImage.slice(5,-2)}));assert(loaded);
   assert(await p.locator('#choices button').evaluateAll(xs=>xs.every(x=>{const r=x.getBoundingClientRect();return r.height>=44&&r.x>=0&&r.right<=innerWidth})));assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.screenshot({path:'/tmp/art5-'+width+'-'+subject+'.png'});
   const wrong=await p.evaluate(()=>questions[turn].options.findIndex(x=>x!==questions[turn].value));await p.locator('#choices button').nth(wrong).click();
   for(let i=0;i<5;i++){
    await p.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,i);
    const index=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(index).click();
    assert.equal(await p.locator('.beastImage').evaluate(e=>e.getAnimations().length),0);
   }
   await p.waitForFunction(()=>phase==='finished');assert.deepEqual(await p.evaluate(()=>[completed,independent,mistakes]),[5,4,1]);assert(await p.evaluate(()=>defeated>=1));
   await p.evaluate(()=>returnHome());await p.locator('[data-adventure=monster]').click();checks++;
  }
  assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,height,'four subjects, complete rounds, images, geometry and reduced motion');
 }
 const p=await b.newPage();await p.goto(base);await p.locator('[data-adventure=monster]').click();await p.evaluate(()=>{world='monster';target=5;newRound('mixed');start();Adventure.hit(true,false,3)});assert(await p.locator('.beastImage').evaluate(e=>e.getAnimations().length)>0);
 await p.evaluate(()=>{document.body.classList.add('reducedEffects');Adventure.hit(false,true,4)});assert.equal(await p.locator('.beastImage').evaluate(e=>e.getAnimations().length),0);assert.equal(await p.locator('.arenaFeedback').textContent(),'擊敗成功！');await p.evaluate(()=>{resetWorld()});assert(await p.locator('.arenaFeedback').isHidden());await p.close();
 console.log('PASS',checks,'complete rounds; animation enabled/disabled/reset. Browser simulations only.');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

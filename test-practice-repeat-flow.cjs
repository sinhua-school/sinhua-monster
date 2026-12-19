'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const sizes=process.env.ONE_SIZE?[JSON.parse(process.env.ONE_SIZE)]:[[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]];
(async()=>{
 const server=http.createServer((req,res)=>{
  const f=path.join(__dirname,req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0]);
  fs.readFile(f,(err,data)=>{res.statusCode=err?404:200;res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');res.end(err?'missing':data);});
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox'],headless:true});
 const url=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port;
 const open=async(p,w='monster',s=1,key=s===1?'g1kfinal6':'g1s115s2k-u02')=>{
  console.log('open',w,s,key);
  await p.locator('#enterCourse').click();
  await p.locator('#courseSemester').selectOption(String(s));
  await p.locator('#courseGrade').selectOption('g1');
  await p.locator('#courseSubject').selectOption('math');
  await p.locator('#courseMathPractice').selectOption('course');
  await p.locator('#courseEdition').selectOption(s===1?'g1k':'g1s115s2k');
  await p.locator('#courseScope').selectOption(key);
  assert.equal(await p.evaluate(()=>mode),key);
  await p.locator('#chooseCourseGame').click();
  await p.locator('[data-adventure="'+w+'"]').click();
 };
 const answer=async(p,n,keys,wrong=false)=>{
  await p.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,n);
  const info=await p.evaluate(()=>({key:Practice.id(questions[turn]),right:questions[turn].options.indexOf(questions[turn].value),num:questions[turn].options.length}));
  keys.push(info.key);
  const bs=p.locator('#choices button');
  if(wrong)await bs.nth((info.right+1)%info.num).click();
  const box=await bs.nth(info.right).boundingBox();
  assert(box.width>=44&&box.height>=44,'touch target');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'page overflow');
  await bs.nth(info.right).click();
  if(await p.evaluate(()=>idiomReading)){const before=await p.evaluate(()=>({remaining,elapsedTenths}));await p.waitForTimeout(70);assert.deepEqual(await p.evaluate(()=>({remaining,elapsedTenths})),before);await p.locator('#next').click();}
 };
 const history=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('practice-seen-v2')||'{}'));
 const records=p=>p.evaluate(()=>JSON.stringify(readRecords().records));
 try{
  for(const [width,height] of sizes){
   const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});p.setDefaultTimeout(15000);
   const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(url);
   await p.evaluate(()=>{localStorage.setItem('legacy-unrelated-save','preserve');localStorage.setItem('practice-seen-v2',JSON.stringify({'legacy:other':1}));});await p.reload();
   await open(p);assert.deepEqual(await history(p),{'legacy:other':1},'preview should never mark');
   await p.evaluate(()=>{target=5;newRound(mode)});await p.locator('#launchGame').click();
   const first=[],second=[],third=[],rescue=[];
   for(let n=0;n<5;n++)await answer(p,n,first,n===0);
   await p.waitForFunction(()=>phase==='finished');
   assert.equal(new Set(first).size,5);assert.equal(await p.evaluate(()=>independent),4);
   console.log('first round',width,first);const saved=await records(p),before=await history(p);
   await p.getByRole('button',{name:/救回錯題/}).click();
   await answer(p,0,rescue);await p.waitForFunction(()=>phase==='finished');
   console.log('rescue',width,rescue);assert.deepEqual(rescue,[first[0]]);assert.equal(await records(p),saved);assert.deepEqual(await history(p),before);
   assert.equal(await p.getByRole('button',{name:/救回錯題/}).count(),0);
   await p.locator('.learningActions summary').click();
   await p.getByRole('button',{name:'堆積木',exact:true}).click();
   for(let n=0;n<5;n++)await answer(p,n,second);
   await p.waitForFunction(()=>phase==='finished');
   console.log('second',width,second);assert.equal(new Set([...first,...second]).size,10);
   await p.reload();await open(p,'photo');
   assert.equal(await p.evaluate(()=>localStorage.getItem('legacy-unrelated-save')),'preserve');
   await p.evaluate(()=>{target=5;newRound(mode)});await p.locator('#launchGame').click();
   for(let n=0;n<5;n++)await answer(p,n,third);
   await p.waitForFunction(()=>phase==='finished');
   console.log('third',width,third);assert.equal(new Set([...first,...second,...third]).size,15);
   assert.equal(await p.evaluate(()=>mode),'g1kfinal6');
   await p.reload();await open(p,'monster',2);
   const s2=await p.evaluate(()=>questions.map(Practice.id));assert.equal(s2.length,80);assert(s2.every(k=>k.startsWith('s115-s2-')));assert(!s2.some(k=>[...first,...second,...third].includes(k)));
   await p.evaluate(()=>{target=5;newRound(mode)});await p.locator('#launchGame').click();
   const lower=[];for(let n=0;n<5;n++)await answer(p,n,lower);await p.waitForFunction(()=>phase==='finished');assert.equal(new Set(lower).size,5);
   assert.deepEqual(errs,[]);console.log('PASS',width,height,'20 unique normal questions across three worlds, reload, semester separation; one correct rescue excluded from history/rank, actual full rounds, pause, touch');
   await p.close();
  }
  // Small legal/synthetic pool: actual timed flow crosses the exhaustion boundary.
  const p=await browser.newPage({viewport:{width:1024,height:650},reducedMotion:'reduce'});await p.goto(url);await open(p);
  await p.evaluate(()=>{ const original=makeDeck;window.originalDeck=original;const small=original(mode).slice(0,2);makeDeck=(m,last)=>Practice.order(small,last);target=0;duration=30;newRound(mode);});
  await p.locator('#launchGame').click();const loop=[];for(let n=0;n<5;n++)await answer(p,n,loop);
  assert.equal(new Set(loop).size,2);assert.notEqual(loop[0],loop[1]);assert.notEqual(loop[1],loop[2]);assert.equal(loop[0],loop[2]);
  await p.evaluate(()=>{deadline=Date.now();tick();});await p.waitForFunction(()=>phase==='finished');
  await p.evaluate(()=>{document.getElementById('dialog').close();makeDeck=()=>[];newRound(mode);start();});
  assert.equal(await p.evaluate(()=>phase),'ready');assert.match(await p.locator('#prompt').evaluate(e=>{const c=e.cloneNode(true);c.querySelectorAll('.wordPhonetic,rt').forEach(x=>x.remove());return c.textContent}),/沒有可用題目/);
  await p.close();
  console.log('PASS small pool: legal timed cycling at two cards, timed settlement, zero pool cannot start or broaden');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});

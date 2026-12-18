const assert=require('assert/strict'),fs=require('fs'),http=require('http'),path=require('path'),crypto=require('crypto');
const {chromium}=require('playwright');
const bank=require('./semester-2-g1-k-math-u02.json'),key='g1s115s2k-u02';
(async()=>{
const server=http.createServer((req,res)=>{const file=path.join(__dirname,decodeURI(req.url.split('?')[0]));fs.readFile(file,(e,d)=>{res.statusCode=e?404:200;res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');res.end(e?'missing':d)});});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox']});let checks=0,rounds=0;const sizes=[[390,664],[844,390],[768,940],[1024,650],[1366,900]];
try{
for(const [width,height] of sizes){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(12000);
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
 await p.waitForFunction(()=>window.CoursePicker&&window.Semester2Bank);
 assert.equal(await p.locator('#courseSemester').count(),1);assert.equal(await p.locator('#courseSemester').inputValue(),'1');
 await p.evaluate(()=>{localStorage.setItem('semester2-old-save','unchanged');document.getElementById('enterCourse').click()});
 await p.selectOption('#courseSemester','2');
 assert.equal(await p.evaluate(()=>mode),'g1s115s2k-u01');
 assert.equal(await p.locator('#courseScope option').count(),2);await p.selectOption('#courseScope',key);assert.equal(await p.evaluate(()=>mode),key);
 assert.deepEqual(await p.locator('#courseGrade option').allTextContents(),['一年級']);
 assert.deepEqual(await p.locator('#courseSubject option').allTextContents(),['數學']);
 assert.deepEqual(await p.locator('#courseEdition option').allTextContents(),['康軒']);
 assert(await p.locator('#courseNotice').textContent().then(x=>x.includes('準備中')));
 await p.locator('#rangeButton').click();assert.equal(await p.locator('#dialogBody input[type=checkbox]').count(),2);await p.locator('#dialogBody input[type=checkbox]').first().check();await p.locator('#dialogBody input[type=checkbox]').last().check();await p.getByRole('button',{name:'套用自訂範圍',exact:true}).click();
 const ids=await p.evaluate(()=>{const ids=new Set;for(let i=0;i<1000;i++)for(const q of makeDeck(mode))ids.add(q.id);return [...ids]});assert.equal(ids.length,160);assert(ids.some(id=>id.includes('count50'))&&ids.some(id=>id.includes('add18')));
 assert(await p.evaluate(()=>makeDeck(mode).every(q=>q.semester===2&&q.schoolYear===115)));
 const lowerRange=await p.evaluate(()=>rangeContext(mode).key);
 await p.selectOption('#courseSemester','1');assert(await p.evaluate(()=>!makeDeck(mode).some(q=>q.semester2)));assert.notEqual(await p.evaluate(()=>rangeContext(mode).key),lowerRange);
 await p.selectOption('#courseSemester','2');await p.selectOption('#courseScope',key);await p.evaluate(()=>{delete savedRanges[rangeContext(mode).key];newRound(mode)});
 await p.locator('#chooseCourseGame').click();await p.locator('[data-adventure=monster]').click();await p.locator('#launchGame').click();await p.waitForFunction(()=>phase==='playing');assert(await p.locator('#worldCard').isVisible());assert(await p.locator('#companion').isVisible());
 for(let i=0;i<80;i++){
  await p.evaluate(i=>{idiomReading=false;document.body.classList.remove('idiomReading');completed=0;target=5;phase='playing';turn=0;questions=[structuredClone(Semester2Bank.pools["g1s115s2k-u02"][i])];showQuestion();},i);
  assert.equal(await p.locator('#equation').getAttribute('aria-label'),bank.questions[i].stem);
  const b=await p.locator('#choices button').evaluateAll(bs=>bs.map(b=>({w:b.clientWidth,h:b.clientHeight,overflow:b.scrollWidth>b.clientWidth+2})));
  assert(b.every(b=>b.w>=44&&b.h>=44&&!b.overflow),`${width} ${i+1} choices ${JSON.stringify(b)}`);
  if(bank.questions[i].art){assert.equal(await p.locator('#equation svg').count(),1);assert(await p.locator('#equation svg').evaluate(svg=>{const a=svg.getBoundingClientRect();return [...svg.children].every(e=>{const b=e.getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1&&b.top>=a.top-1&&b.bottom<=a.bottom+1})}),`${width} ${i+1} SVG`);}
  await p.locator('#choices button').nth(bank.questions[i].options.indexOf(bank.questions[i].answer)).click();assert.equal(await p.evaluate(()=>idiomReading),true);
  assert.equal(await p.evaluate(()=>completed),1);
  if(bank.questions[i].art){const geometry=await p.locator('#equation svg').evaluate(s=>{const a=s.getBoundingClientRect(),e=s.closest('#equation').getBoundingClientRect();return {height:a.height,inside:a.top>=e.top-1&&a.bottom<=e.bottom+1&&a.left>=e.left-1&&a.right<=e.right+1}});if(!geometry.inside)await p.screenshot({path:'/tmp/semester-fail.png',fullPage:true});assert(geometry.height>=60&&geometry.inside,`${width} ${i+1} reading figure ${JSON.stringify(geometry)}`);}
  if(width===390||width===844){await p.waitForTimeout(35);const action=await p.locator('#next').evaluate(e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,h:r.height,hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}});assert(action.top>=0&&action.bottom<=height+1&&action.h>=44&&action.hit,`${width} ${i+1} next ${JSON.stringify(action)}`);}
  checks++;
  if(i===62){await p.screenshot({path:`/tmp/semester2-u02-int-${width}.png`});}
 }
 for(const w of ['monster','tower','photo']){
  await p.evaluate(w=>{world=w;target=5;newRound("g1s115s2k-u02");Adventure.showStep('play',false);start()},w);
  for(let i=0;i<5;i++){
   const idx=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));
   if(i===0){await p.locator('#choices button').nth((idx+1)%3).click();}
   await p.locator('#choices button').nth(idx).click();assert.equal(await p.evaluate(()=>idiomReading),true);
   if(i===0){const clock=await p.evaluate(()=>elapsedTenths);await p.waitForTimeout(150);assert.equal(await p.evaluate(()=>elapsedTenths),clock);await p.locator('#globalRubyToggle').click();await p.locator('#globalRubyToggle').click();}
   await p.locator('#next').click();
  }
  await p.waitForFunction(()=>phase==='finished');assert.equal(await p.evaluate(()=>independent),4);rounds++;
  const records=await p.evaluate(()=>JSON.stringify(readRecords().records));await p.evaluate(()=>{showResults();showResults()});assert.equal(await p.evaluate(()=>JSON.stringify(readRecords().records)),records);
  await p.getByRole('button',{name:/救回錯題/}).click();assert.equal(await p.evaluate(()=>target),1);assert.equal(await p.evaluate(()=>questions[0].semester2),true);
  await p.locator('#choices button').nth(await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value))).click();await p.locator('#next').click();await p.waitForFunction(()=>phase==='finished');assert.equal(await p.evaluate(()=>JSON.stringify(readRecords().records)),records);
  await p.evaluate(()=>returnHome());
 }
 await p.evaluate(()=>{world='monster';target=0;duration=1;newRound("g1s115s2k-u02");Adventure.showStep('play',false);start()});
 await p.locator('#choices button').nth(await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value))).click();const snap=await p.evaluate(()=>JSON.stringify({turn,remaining,completed}));await p.waitForTimeout(1200);assert.equal(await p.evaluate(()=>JSON.stringify({turn,remaining,completed})),snap);await p.locator('#next').click();await p.waitForFunction(()=>phase==='finished');
 await p.evaluate(()=>returnHome());await p.reload();assert.equal(await p.evaluate(()=>localStorage.getItem('semester2-old-save')),'unchanged');assert.equal(await p.locator('#courseSemester').inputValue(),'1');assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,height,'80 questions, 3 complete rounds/rescue, timed pause, isolation');
}
const hashes=Object.fromEntries(['index.html','semester-2-data.js','game.js','home-flow.js','course-picker.js','ranges.js','park-relay.js','semester-2-runtime.js','semester-2-runtime.css','semester-2-g1-k-math-u01.json','semester-2-g1-k-math-u02.json','semester-2-figures.js'].map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')]));fs.writeFileSync('semester-2-u02-integration-test-results.json',JSON.stringify({status:'pass',checkedAt:'2026-12-18',environment:'Chromium simulated; not physical device',sizes,questionChecks:checks,completeFixedRounds:rounds,hashes,releaseCandidateIndex:true,productionDeployed:false},null,2)+'\n');
}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});

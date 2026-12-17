'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const sizes=[[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]];
(async()=>{
 const server=http.createServer((req,res)=>{
  const f=path.join(__dirname,req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0]);
  fs.readFile(f,(err,data)=>{res.statusCode=err?404:200;res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');res.end(err?'missing':data);});
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox'],headless:true});
 const url=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port;
 try{
  for(const [i,[width,height]] of sizes.entries()){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url);await page.locator('#enterCourse').click();
   await page.locator('#courseGrade').selectOption('g1');
   await page.locator('#courseSubject').selectOption('zh');
   await page.locator('#courseEdition').selectOption('k');
   assert.equal(await page.locator('#courseType option[value="zhmix"]').textContent(),'混合題型');
   // The six existing single-lesson scopes and their original question pools are untouched.
   await page.locator('#courseType').selectOption('strokes');
   await page.locator('#courseScope').selectOption('3');
   await page.locator('#courseType').selectOption('zhmix');
   assert.equal(await page.locator('#courseScope').inputValue(),'3');
   const audit=await page.evaluate(()=>{
    const kind=q=>q.polyphone?'polyphones':q.simpleWord?'words':q.nextPart?'paired':q.radical?'radicals':'strokes';
    const issues=[],counts={};
    for(const n of firstMixedLessons){
     const id='zhmix'+n,deck=makeDeck(id,null,true);
     const original=new Map(firstMixedTypes.flatMap(t=>(t==='polyphones'?Polyphones.deckForKeys(Polyphones.defaultKeys.filter(k=>String(Polyphones.metadata[k].lesson)===n)):makeDeck(t+n,null,true)).map(q=>[Practice.id(q),q])));
     const ids=new Set(deck.map(Practice.id));counts[id]=ids.size;
     if(ids.size!==deck.length||ids.size!==original.size)issues.push(id+' count');
     for(const q of deck){
      if(original.get(Practice.id(q))?.value!==q.value||q.options.filter(x=>x===q.value).length!==1)issues.push(id+' answer or scope');
     }
     const expected=new Set([...original.values()].map(kind));
     if(new Set(deck.slice(0,expected.size).map(kind)).size!==expected.size)issues.push(id+' variety');
    }
    const all=makeDeck('zhmix',null,true);
    if(new Set(all.map(Practice.id)).size!==all.length||new Set(all.slice(0,4).map(kind)).size!==4)issues.push('all');
    counts.all=all.length;
    return {issues,counts};
   });
   assert.deepEqual(audit.issues,[]);
   await page.locator('#courseScope').selectOption('all');
   assert.equal(await page.evaluate(()=>mode),'zhmix');
   assert.equal(await page.locator('#courseScope option').count(),7);
   // Reject an empty scope (lesson 1 only, polyphones only) rather than falling back to other lessons.
   await page.locator('#rangeButton').click();
   for(const box of await page.locator('.rangeGroup input').all())await box.uncheck();
   await page.locator('.rangeGroup input[value="1"]').check();
   await page.locator('.rangeGroup input[value="polyphones"]').check();
   await page.getByRole('button',{name:'套用自訂範圍',exact:true}).click();
   assert.match((await page.locator('#dialog [role="alert"]').textContent()).replace(/[ㄅ-ㄩˊˇˋ˙]/g,''),/沒有所選題型/);
   await page.locator('.rangeGroup input[value="2"]').check();
   for(const type of ['strokes','radicals','words','paired'])await page.locator('.rangeGroup input[value="'+type+'"]').check();
   await page.getByRole('button',{name:'套用自訂範圍',exact:true}).click();
   assert(await page.evaluate(()=>!!activeRange(mode)));
   assert.equal(await page.evaluate(()=>new Set(questions.slice(0,5).map(q=>q.polyphone?'poly':q.simpleWord?'words':q.nextPart?'paired':q.radical?'radical':'stroke')).size),5);
   await page.locator('#clearCourseRange').click();
   assert.equal(await page.evaluate(()=>activeRange(mode)),null);
   // Standard game choice, no forced conversion to proofreading or sorting.
   await page.locator('#chooseCourseGame').click();
   assert(!(await page.locator('[data-adventure="proof"]').isVisible()));
   const worldName=['monster','tower','photo'][i%3];
   await page.locator('[data-adventure="'+worldName+'"]').click();
   assert.equal(await page.evaluate(()=>mode),'zhmix');
   await page.evaluate(()=>{target=5;newRound(mode)});
   await page.locator('#launchGame').click();
   let kinds=new Set();
   for(let n=0;n<5;n++){
    await page.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,n);
    const q=await page.evaluate(()=>({kind:questions[turn].polyphone?'polyphones':questions[turn].simpleWord?'words':questions[turn].radical?'radicals':'strokes',index:questions[turn].options.indexOf(questions[turn].value)}));
    kinds.add(q.kind);
    const buttons=page.locator('#choices button');
    const box=await buttons.nth(q.index).boundingBox();
    assert(box.width>=44&&box.height>=44);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    if(n===0){
     await page.locator('#globalRubyToggle').click();assert.equal(await page.locator('#globalRubyToggle').getAttribute('aria-pressed'),'false');
     await page.locator('#globalRubyToggle').click();
    }
    await buttons.nth(q.index).click();
   }
   await page.waitForFunction(()=>phase==='finished');
   assert.equal(kinds.size,4);
   assert.equal(await page.evaluate(()=>result.independent),5);
   assert.equal(await page.evaluate(()=>result.mode),'zhmix');
   assert.equal(await page.evaluate(()=>readRecords().records.filter(r=>r.mode==='zhmix').length),1);
   await page.evaluate(()=>returnHome());
   assert.deepEqual(errors,[]);
   console.log('PASS',width,height,worldName,JSON.stringify(audit.counts));
   await page.close();
  }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});

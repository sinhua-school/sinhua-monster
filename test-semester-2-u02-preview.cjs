const assert=require('assert/strict'),fs=require('fs'),http=require('http'),path=require('path');
const {chromium}=require('playwright');
const bank=require('./semester-2-g1-k-math-u02.json');

(async()=>{
 const server=http.createServer((req,res)=>{
  const file=path.join(process.cwd(),decodeURI(req.url.split('?')[0]));
  try{res.setHeader('Content-Type',file.endsWith('.js')?'application/javascript':file.endsWith('.json')?'application/json':file.endsWith('.html')?'text/html':'application/octet-stream');res.end(fs.readFileSync(file));}
  catch(e){res.statusCode=404;res.end();}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 let checks=0;
 const counted={10:15,11:12,12:15,29:13,48:13,52:13,53:16,64:13,80:15};
 try{
  for(const [width,height] of [[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(`http://127.0.0.1:${server.address().port}/semester-2-u02-preview.html`);
   await page.waitForFunction(n=>document.querySelectorAll('#pick option').length===n,bank.questions.length);
   await page.evaluate(()=>localStorage.setItem('sinhua-test-existing','preserve'));
   for(let i=0;i<bank.questions.length;i++){
    await page.selectOption('#pick',String(i));
    const q=bank.questions[i];
    const dimensions=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,buttons:[...document.querySelectorAll('#choices button')].map(x=>({w:x.getBoundingClientRect().width,h:x.getBoundingClientRect().height,overflow:x.scrollWidth>x.clientWidth+2})),ruby:document.querySelectorAll('#stem small').length}));
    assert(!dimensions.overflow);assert(dimensions.buttons.every(x=>x.w>=44&&x.h>=44&&!x.overflow),`${width} q${i+1} buttons`);assert.equal(dimensions.ruby, [...q.stem].filter(c=>/\p{Script=Han}/u.test(c)).length);
    if(q.art){
     const withinBounds=await page.locator('#figure svg').evaluate(svg=>{const vb=svg.getBoundingClientRect();return [...svg.children].every(el=>{const b=el.getBoundingClientRect();return b.left>=vb.left-1&&b.top>=vb.top-1&&b.right<=vb.right+1&&b.bottom<=vb.bottom+1;});});
     assert(withinBounds,`SVG bounds ${q.id}`);
     if(q.art.type==='groups'){
      const groups=await page.locator('[data-group]').evaluateAll(gs=>gs.map(g=>{const b=g.querySelector('rect').getBBox();return [...g.querySelectorAll('circle')].every(c=>{const d=c.getBBox();return d.x>=b.x&&d.y>=b.y&&d.x+d.width<=b.x+b.width&&d.y+d.height<=b.y+b.height;});}));
      assert(groups.every(Boolean),`${q.id} dots stay inside their group`);
     }
     if(counted[i+1])assert.equal(await page.locator('[data-countable]').count(),counted[i+1],`${q.id} countable objects`);
    }
    const options=await page.locator('#choices button').evaluateAll(es=>es.map(x=>x.dataset.value));
    await page.locator('#choices button').nth(options.indexOf(q.answer)).click();
    assert(await page.locator('#review').isVisible());assert((await page.locator('#status').textContent()).includes('閱讀暫停'));checks++;
   }
   const before=await page.locator('#status').textContent();await page.waitForTimeout(1200);assert.equal(await page.locator('#status').textContent(),before);
   await page.click('#ruby');assert.equal(await page.locator('#stem small').first().isVisible(),false);await page.click('#ruby');assert.equal(await page.locator('#stem small').first().isVisible(),true);
   await page.click('#next');assert((await page.locator('#status').textContent()).includes(`首次答對 ${bank.questions.length} 題`));
   await page.locator('#choices button').first().click();assert((await page.locator('#status').textContent()).includes(`首次答對 ${bank.questions.length} 題`));
   assert.equal(await page.evaluate(()=>localStorage.getItem('sinhua-test-existing')),'preserve');assert.deepEqual(errors,[]);
   await page.selectOption('#pick','9');await page.screenshot({path:`/tmp/semester2-u02-${width}x${height}.png`,fullPage:true});await page.close();
   console.log(`${width}x${height}:${bank.questions.length} render/answer, SVG, reading pause, ruby, no duplicate score, storage isolation PASS`);
  }
  fs.writeFileSync('semester-2-u02-preview-test-results.json',JSON.stringify({date:'2026-12-18',dataSha256:require('crypto').createHash('sha256').update(fs.readFileSync('semester-2-g1-k-math-u02.json')).digest('hex'),figuresSha256:require('crypto').createHash('sha256').update(fs.readFileSync('semester-2-figures.js')).digest('hex'),engine:'Chromium browser simulation, not physical devices',questionChecks:checks,viewports:[[390,664],[844,390],[768,940],[1024,650],[1366,900]],status:'pass',scope:'standalone preview only; production games not integrated'},null,2)+'\n');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});

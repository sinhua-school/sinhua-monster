'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
// Independent analytic coefficients: exact circumference/area = constant + multiplier×π.
// Validate against actual drawn SVG path geometry as well as rounded classroom answers.
const expected=[[64,16],[26,3],[40,4],[12,6],[64,-16],[20,4],[0,32],[6,9],[0,12],[4,9],[-64,32],[0,24],[0,8],[8,8],[-16,25],[24,6],[36,-9],[12,4.5],[36,0],[32,6]];
const sizes=[[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]];
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.join(__dirname,req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0]);fs.readFile(f,(err,data)=>{res.statusCode=err?404:200;res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');res.end(err?'missing':data);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox'],headless:true});
 const url=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port;
 try{
  const audit=await browser.newPage();await audit.goto(url);await audit.waitForFunction(()=>typeof MathVisual!=='undefined');
  const data=await audit.evaluate(()=>{
   const pool=MathVisual.pools['g6visual-combine'], all=MathVisual.pools['g6visual-all'];
   return {counts:[pool.length,all.length,MathVisual.pools['g6visual-proof'].length],ids:all.map(q=>q.id),deck:makeDeck('g6visual-combine',null,true).map(q=>q.id),rows:pool.filter(q=>q.geometry.kind==='composite').map(q=>{
    const svg=MathVisual.diagram(q.geometry),g=q.geometry;
    document.body.append(svg);
    const areas=[],lengths=[];
    // Measure each closed path separately to avoid the discontinuity of separate holes.
    for(const d of g.contours){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);svg.append(p);const length=p.getTotalLength();lengths.push(length);let a=0,prev=p.getPointAtLength(0);for(let i=1;i<=4096;i++){const pt=p.getPointAtLength(length*i/4096);a+=(prev.x*pt.y-pt.x*prev.y)/2;prev=pt;}areas.push(Math.abs(a));p.remove();}
    const ink=svg.querySelector('g').getBBox();const matrix=svg.querySelector('g').transform.baseVal.consolidate().matrix;
    const bounds=[ink.x*matrix.a+matrix.e,ink.y*matrix.d+matrix.f,(ink.x+ink.width)*matrix.a+matrix.e,(ink.y+ink.height)*matrix.d+matrix.f];
    for(const label of svg.querySelectorAll('text')){const b=label.getBBox();bounds[0]=Math.min(bounds[0],b.x);bounds[1]=Math.min(bounds[1],b.y);bounds[2]=Math.max(bounds[2],b.x+b.width);bounds[3]=Math.max(bounds[3],b.y+b.height);}
    svg.remove();return {id:q.id,concept:q.concept,value:Number(q.value),options:q.options,metric:g.metric,measure:g.metric==='area'?areas[0]-areas.slice(1).reduce((a,b)=>a+b,0):lengths.reduce((a,b)=>a+b,0),bounds,explanation:q.explanation};
   })};
  });
  assert.deepEqual(data.counts,[40,80,12]);assert.equal(new Set(data.ids).size,80);assert.equal(new Set(data.deck).size,40);assert.equal(new Set(data.rows.map(x=>x.concept)).size,20);
  for(const [i,row]of data.rows.entries()){const [c,k]=expected[i];assert(Math.abs(row.value-(c+k*3.14))<1e-8,row.id+' classroom answer');assert(Math.abs(row.measure-(c+k*Math.PI))<0.07,JSON.stringify(row));assert(row.bounds[0]>=0&&row.bounds[1]>=0&&row.bounds[2]<=320&&row.bounds[3]<=220,JSON.stringify(row));assert.equal(new Set(row.options).size,3);assert.equal(row.options.filter(x=>Number(x)===row.value).length,1);assert(row.explanation);}
  console.log('PASS geometry: 20 exact numerical answers, drawn boundaries and areas, label bounds, distinct IDs and 40-question deck');await audit.close();
  for(const [i,[width,height]]of sizes.entries()){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});page.setDefaultTimeout(12000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url);await page.locator('#enterCourse').click();await page.locator('#courseGrade').selectOption('g6');await page.locator('#courseSubject').selectOption('math');await page.locator('#courseMathPractice').selectOption('visual');await page.locator('#courseScope').selectOption('g6visual-combine');
   assert.equal(await page.evaluate(()=>mode),'g6visual-combine');assert.equal(await page.evaluate(()=>questions.length),40);
   await page.locator('#chooseCourseGame').click();assert(!(await page.locator('[data-adventure="proof"]').isVisible()));const worldName=['monster','tower','photo'][i%3];await page.locator('[data-adventure="'+worldName+'"]').click();
   // Deterministically cover every NEW question, while using the real launch, choose, review, next and settlement handlers.
   await page.evaluate(()=>{target=20;newRound(mode);questions=questions.filter(q=>q.geometry.kind==='composite').sort((a,b)=>Number(a.id.split('-').at(-1))-Number(b.id.split('-').at(-1)));});
   await page.locator('#launchGame').click();
   for(let n=0;n<20;n++){
    await page.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,n);
    const m=await page.evaluate(()=>{const svg=document.querySelector('#equation svg'),r=svg.getBoundingClientRect(),q=questions[turn],buttons=[...document.querySelectorAll('#choices button')].map(b=>{const r=b.getBoundingClientRect();return {w:r.width,h:r.height,top:r.top,bottom:r.bottom,overflow:b.scrollWidth>b.clientWidth+2}});return {id:q.id,index:q.options.indexOf(q.value),svg:{w:r.width,h:r.height,top:r.top,bottom:r.bottom},buttons,overflow:document.documentElement.scrollWidth>innerWidth+2};});
    try{assert(!m.overflow&&m.svg.h>=75,JSON.stringify(m));assert(m.buttons.every(b=>b.w>=44&&b.h>=44&&!b.overflow&&b.top>=0&&b.bottom<=height+2),JSON.stringify({width,height,m}));}catch(e){await page.screenshot({path:'/tmp/composite-fail-'+width+'.png'});throw e;}
    if(n===10||n===19)await page.screenshot({path:'/tmp/composite-'+width+'-'+n+'.png'});
    if(n===0){const svg=await page.locator('#equation svg').evaluate(e=>e.outerHTML);await page.locator('#globalRubyToggle').click();assert.equal(await page.locator('#equation svg').evaluate(e=>e.outerHTML),svg);await page.locator('#globalRubyToggle').click();}
    await page.locator('#choices button').nth(m.index).click();assert(await page.evaluate(()=>idiomReading));assert.equal(await page.evaluate(()=>completed),n+1);
    if(n===0){const before=await page.evaluate(()=>elapsedTenths);await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>elapsedTenths),before);}
    await page.locator('#next').click();
   }
   await page.waitForFunction(()=>phase==='finished');assert.equal(await page.evaluate(()=>result.independent),20);assert.equal(await page.evaluate(()=>result.mode),'g6visual-combine');assert.equal(await page.evaluate(()=>readRecords().records.filter(r=>r.mode==='g6visual-combine').length),1);await page.evaluate(()=>returnHome());assert.deepEqual(errors,[]);
   console.log('PASS',width,height,worldName,'20 answers, review pause, next, score/return, no page errors');await page.close();
  }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});

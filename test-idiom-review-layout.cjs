const assert=require('assert/strict'),fs=require('fs');
(async()=>{
 const root=process.env.BROWSER_TOOLS, {chromium}=require(root+'/node_modules/playwright-core');
 const c=(await import(root+'/node_modules/@sparticuz/chromium/build/index.js')).default;
 const browser=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
 fs.mkdirSync('/tmp/idiom-review-qa',{recursive:true});let count=0;
 for(const [width,height] of [[390,664],[844,390],[768,940],[810,1040],[1024,650],[1366,900],[1440,900]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.TEST_URL||'http://localhost:8777/'); await page.evaluate(()=>document.fonts.ready);
  for(const [category,id] of [['rebus','rebus-v1-13'],['rebus','rebus-v1-21'],['rebus','rebus-v1-100'],['xiehou','xiehou-v1-1'],['proverb','proverb-v1-1']])for(const fixed of [true,false]){
   await page.evaluate(({category,id,fixed})=>{world='idiom';target=fixed?5:0;duration=60;newRound('idiom-'+category+'-all');Adventure.showStep('play',false);start();let row=Idioms.deck(mode).find(q=>q.id===id);if(!row)throw Error('missing '+id);questions=[row,...questions.filter(q=>q.id!==id)];turn=0;showQuestion();},{category,id,fixed});
   const answer=await page.evaluate(()=>questions[turn].options.indexOf(questions[turn].value)); await page.locator('#choices button').nth(answer).click();
   assert(await page.evaluate(()=>idiomReading));
   const data=await page.evaluate(()=>{const rect=s=>{let e=document.querySelector(s),r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,right:r.right,scroll:e.scrollHeight,client:e.clientHeight}};return{pic:rect('.rebusCard'),eq:rect('#equation'),review:rect('#idiomReview'),next:rect('#next'),header:rect('.letterhead'),overflow:document.documentElement.scrollWidth>innerWidth+1,clock:document.getElementById('clock').textContent,score:independent};});
   const label=`${width}x${height} ${id} fixed=${fixed}`;
   assert(!data.overflow,label+' page overflow');assert(Math.abs(data.pic.w-data.pic.h)<1,label+' square');assert(data.pic.w>=160,label+' small picture '+data.pic.w);
   assert(data.review.h>=90,label+' review area');assert(data.pic.y>=data.header.b-1,label+' overlaps header');assert(data.pic.b<=data.next.y+1,label+' overlaps next');
   if(width<900&&height>520)assert(data.review.y-data.eq.b>=0&&data.review.y-data.eq.b<=14,label+' blank gap');
   assert(data.next.b<=height&&data.next.h>=44,label+' next outside');assert(data.next.right<=width,label+' horizontal crop');
   await page.waitForTimeout(id==='rebus-v1-13'?1100:180);assert.equal(await page.locator('#clock').textContent(),data.clock,label+' clock not paused');assert.equal(await page.evaluate(()=>independent),data.score);
   await page.locator('#idiomReview').evaluate(e=>e.scrollTop=e.scrollHeight);assert(await page.locator('#idiomReview small').isVisible());
   if(fixed&&id==='rebus-v1-13')await page.locator('#idiomReview').evaluate(e=>e.scrollTop=0);if(fixed&&id==='rebus-v1-13')await page.screenshot({path:`/tmp/idiom-review-qa/${width}-${height}.png`,fullPage:true});
   await page.locator('#next').click();assert.equal(await page.evaluate(()=>idiomReading),false);assert.equal(await page.evaluate(()=>turn),1);
   await page.evaluate(()=>returnHome());count++;
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 await browser.close();console.log('PASS '+count+' correct/read/pause/next/return flows across 7 simulated viewports; square full cards, readable scrollable review, reachable next, fixed+timed, no JS errors.');
})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('assert/strict');
(async()=>{
 const root=process.env.BROWSER_TOOLS;
 const c=(await import(root+'/node_modules/@sparticuz/chromium/build/index.js')).default;
 const {chromium}=require(root+'/node_modules/playwright-core');
 const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
 let checks=0;
 for(const [width,height] of [[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
  const p=await b.newPage({viewport:{width,height}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.TEST_URL||'http://localhost:8765/');await p.waitForFunction(()=>typeof QuestionBankMultiply!=='undefined');
  await p.evaluate(()=>{world='monster';target=5;newRound('g2kfinal7');window.Adventure.showStep('play',false);start();});
  for(let i=0;i<35;i++){
   await p.evaluate(i=>{phase='playing';completed=0;independent=0;questions=[QuestionBankMultiply.rows[i]];turn=0;showQuestion();},i);
   const check=await p.evaluate(()=>{const e=document.getElementById('equation'),bs=[...document.querySelectorAll('#choices button')];return {hasChinese:/[\u4e00-\u9fff]/.test(questions[turn].text),ruby:e.querySelectorAll('.wordRuby').length,overflow:e.scrollWidth>e.clientWidth+2,buttons:bs.map(x=>({width:x.getBoundingClientRect().width,height:x.getBoundingClientRect().height,overflow:x.scrollWidth>x.clientWidth+2})),answer:questions[turn].value};});
   if(check.hasChinese)assert(check.ruby>0);assert(!check.overflow,`${width} q${i} equation`);assert(check.buttons.every(x=>x.width>=44&&x.height>=44&&!x.overflow),`${width} q${i} buttons`);
   await p.locator('#choices button').nth(0).click();
   assert(await p.evaluate(()=>independent===1),`answer ${i}`);checks++;
  }
  await p.evaluate(()=>returnHome());assert.equal(await p.evaluate(()=>phase),'ready');assert.deepEqual(errors,[]);
  await p.close();
 }
 await b.close();console.log('PASS '+checks+' question render/click checks across five simulated viewports; return home; no page errors. Not physical device tests.');
})().catch(e=>{console.error(e);process.exit(1)});

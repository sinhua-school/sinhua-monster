const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict');
(async()=>{
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const c=process.env.CHROMIUM_MODULE?(await import(process.env.CHROMIUM_MODULE)).default:null;
const server=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.statusCode=e?404:200;r.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');r.end(e?'missing':d)});});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const b=await chromium.launch({headless:true,...(c?{executablePath:await c.executablePath(),args:c.args}:{})});
const out=process.env.QA_OUTPUT||'/tmp/proof-art-qa';fs.mkdirSync(out,{recursive:true});let flows=0;
try{for(const [width,height]of(process.env.ONE_SIZE?JSON.parse(process.env.ONE_SIZE):[[390,664],[844,390],[768,940],[1024,650],[1440,1000]])){
const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.locator('[data-adventure=proof]').click();
for(const professional of [false,true]){
 await p.evaluate(pro=>{document.getElementById('proofLevel').value=pro?'professional':'lesson';target=5;newRound(pro?'proof-pro':mode);if(pro){questions=['single','clean','double','single','clean'].map(t=>structuredClone(ProfessionalProof.find(q=>q.proofTask===t)));}},professional);
 await p.locator('#launchGame').click();
 for(let n=0;n<5;n++){
  await p.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,n);
  const data=await p.evaluate(()=>{const q=questions[turn];return{errors:q.proof.errors||[q.proof],sentence:q.proof.sentence}});
  if(data.errors.length===0)await p.locator('.proofNoError').click();
  else for(let k=0;k<data.errors.length;k++){
   const e=data.errors[k];await p.locator(`.proofChar[aria-label^="第 ${e.index+1} 字"]`).click();
   await p.screenshot({path:path.join(out,'current.png'),fullPage:true});
   const metrics=await p.locator('#choices button').evaluateAll(bs=>bs.map(b=>{const r=b.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{w:r.width,h:r.height,bottom:r.bottom,inside:r.right<=innerWidth+1&&r.left>=0,hit:hit===b||b.contains(hit),font:parseFloat(getComputedStyle(b).fontSize),overflow:b.scrollWidth>b.clientWidth+2}}));
   for(const m of metrics){assert(m.w>=44&&m.h>=44&&m.bottom<=height+1&&m.inside&&m.hit&&!m.overflow,JSON.stringify({width,professional,m}));assert(m.font>=20);}
   assert(await p.locator('.proofChar.circled').count()>0);
   if(n===0&&k===0){await p.screenshot({path:path.join(out,`${width}-${professional?'professional':'course'}.png`),fullPage:true});const wrong=await p.locator('#choices button').evaluateAll((bs,correct)=>bs.findIndex(b=>b.getAttribute('aria-label')!==correct),e.correct);await p.locator('#choices button').nth(wrong).click();assert.equal(await p.evaluate(()=>completed),0);}
   await p.locator('#choices button').filter({hasText:e.correct}).first().click();
   if(k<data.errors.length-1)assert.equal(await p.evaluate(()=>completed),n,'double correction counts only as whole task');
  }
  assert.equal(await p.evaluate(()=>completed),n+1);assert(await p.locator('#equation.proofFinished').count()===1);
  assert.equal(await p.locator('.proofLabel').evaluate(e=>getComputedStyle(e,'::after').animationName),'none');
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);assert(!overflow);
 }
 await p.waitForFunction(()=>phase==='finished');assert.deepEqual(await p.evaluate(()=>[completed,independent,mistakes]),[5,4,1]);
 await p.evaluate(()=>returnHome());await p.locator('[data-adventure=proof]').click();flows++;
}
assert.deepEqual(errors,[]);await p.close();}
console.log(`PASS ${flows} full 5-task sessions; course/professional including clean and double errors; unchanged first-correct scoring; five sizes; touch, overflow, reduced-motion. Browser simulation only.`);
}finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});

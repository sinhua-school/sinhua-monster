const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict');
(async()=>{
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const c=process.env.CHROMIUM_MODULE?(await import(process.env.CHROMIUM_MODULE)).default:null;
const server=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.statusCode=e?404:200;r.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');r.end(e?'missing':d)});});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const b=await chromium.launch({headless:true,...(c?{executablePath:await c.executablePath(),args:c.args}:{})});
const out=process.env.QA_OUTPUT||'/tmp/proof-art-qa';fs.mkdirSync(out,{recursive:true});let flows=0;
try{for(const [width,height]of[[390,664],[844,390],[768,940],[1024,650],[1440,1000]]){
const p=await b.newPage({viewport:{width,height}});await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.locator('[data-adventure=proof]').click();await p.evaluate(()=>{document.getElementById('proofLevel').value='math';target=5;newRound('g6visual-proof');});await p.locator('#launchGame').click();
await p.locator('.mathProofSteps button').nth(1).click();let idx=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(idx).click();assert(await p.evaluate(()=>idiomReading));await p.locator('#next').click();await p.evaluate(()=>returnHome());await p.locator('[data-adventure=proof]').click();await p.evaluate(()=>{document.getElementById('proofLevel').value='professional';target=0;duration=60;newRound('proof-pro');questions=[structuredClone(ProfessionalProof.find(q=>q.proofTask==='clean'))];});await p.locator('#launchGame').click();await p.locator('.proofNoError').click();assert.equal(await p.evaluate(()=>completed),1);assert.equal(await p.locator('.proofLabel').evaluate(e=>getComputedStyle(e,'::after').animationName),'proofStampIn');
await p.evaluate(()=>{document.body.classList.add('reducedEffects');});assert.equal(await p.locator('.proofLabel').evaluate(e=>getComputedStyle(e,'::after').animationName),'none');
await p.evaluate(()=>{deadline=Date.now()-1;tick()});await p.waitForFunction(()=>phase==='finished');await p.evaluate(()=>returnHome());await p.close();flows++;}
console.log('PASS '+flows+' math proofreading reading/next and timed professional settlement; normal and reduced-effect stamp. Browser simulation.');
}finally{await b.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});

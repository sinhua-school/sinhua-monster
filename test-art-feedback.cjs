const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),vm=require('node:vm'),cp=require('node:child_process');
const baseline='44a2a4607257e63ffefe688ba908555ba664e64b';
const award=source=>{const c={};vm.createContext(c);vm.runInContext(source.split('window.Adventure=')[0],c);return c.adventureTitle;};
const before=award(cp.execFileSync('git',['show',baseline+':adventure.js'],{encoding:'utf8'})),after=award(fs.readFileSync('adventure.js','utf8'));
let cases=0;
for(const world of ['monster','tower','photo','proof','idiom','sorting'])for(let completed=0;completed<=25;completed++)for(let independent=0;independent<=completed;independent++)for(const bestCombo of [0,2,3,5,10,25])for(const mistakes of [0,1,5])for(const target of [0,5,10,12,20,24]){
 const s={world,completed,independent,bestCombo,mistakes,target,duration:60},a=before(s),b=after(s);
 for(const k of ['tier','rank','rate','goal','reason','rule'])assert.equal(b[k],a[k],k);cases++;
}
(async()=>{
 const {chromium}=require('playwright');
 const server=http.createServer((req,res)=>{const file=path.join(__dirname,req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0]);fs.readFile(file,(e,d)=>{res.statusCode=e?404:200;res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(e?'missing':d)});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox']});
 const rows=[];fs.mkdirSync('test-results/art9-feedback',{recursive:true});
 try{
 for(const [width,height] of [[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});await page.goto('http://127.0.0.1:'+server.address().port);await page.evaluate(()=>document.fonts.ready);
  const animation=await page.evaluate(()=>{
   document.body.classList.remove('reducedEffects');Adventure.feedbackCombo(0);Adventure.feedbackCombo(2);const two=getComputedStyle(document.getElementById('comboBar')).animationName;
   Adventure.feedbackCombo(3);const three=getComputedStyle(document.getElementById('comboBar')).animationName;
   document.body.classList.add('reducedEffects');const reduced=getComputedStyle(document.getElementById('comboBar')).animationName;
   return {two,three,reduced};
  });assert.equal(animation.two,'none');assert.equal(animation.three,'comboNotice');assert.equal(animation.reduced,'none');
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.evaluate(()=>{document.body.classList.remove('reducedEffects');Adventure.feedbackCombo(0);Adventure.feedbackCombo(3);return getComputedStyle(document.getElementById('comboBar')).animationName}),'none');
  // Synthetic result isolates display semantics; complete games run separately.
  await page.evaluate(()=>{world='monster';target=5;newRound('g2kfinal6');start();completed=5;independent=4;bestCombo=3;mistakes=1;finish();});
  const values=await page.locator('.resultScores .resultValue').allTextContents();assert.equal(values[0],'4');assert.equal(values[1],'1');assert.equal(values[2],'3');
  const plain=await page.locator('.resultScores').evaluate(e=>{const c=e.cloneNode(true);c.querySelectorAll('.wordPhonetic').forEach(x=>x.remove());return c.textContent});assert(plain.includes('首次答對'));assert(plain.includes('提示／訂正完成'));assert(!plain.includes('答對題數'));
  const saved=await page.evaluate(()=>JSON.stringify({records:readRecords().records,park:ParkLedger.create(localStorage).construction()}));await page.evaluate(()=>{showResults();showResults()});assert.equal(await page.evaluate(()=>JSON.stringify({records:readRecords().records,park:ParkLedger.create(localStorage).construction()})),saved);
  const buttons=await page.locator('.resultActions button').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return{height:r.height,visible:r.top>=0&&r.bottom<=innerHeight}}));assert(buttons.every(x=>x.height>=44&&x.visible));
  await page.screenshot({path:`test-results/art9-feedback/${width}-corrected-result.png`});
  rows.push({width,height,animation,firstCorrect:values[0],corrected:values[1],buttonsVisible:true});await page.close();
 }
 fs.writeFileSync('test-results/art9-feedback/report.json',JSON.stringify({baseline,awardBoundaryCases:cases,viewports:rows,simulation:true},null,2));console.log('PASS',cases,'unchanged award boundary cases; six viewports: 4 first + 1 corrected, repeated settlement, motion preference and game setting, 44px visible result actions.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

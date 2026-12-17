const assert=require('assert/strict'),fs=require('fs'),http=require('http'),path=require('path'),crypto=require('crypto');
const {chromium}=require('playwright');
const bank=require('./semester-2-g1-k-math-u01.json');
(async()=>{
const server=http.createServer((req,res)=>{const file=path.join(__dirname,decodeURI(req.url.split('?')[0]));fs.readFile(file,(e,d)=>{res.statusCode=e?404:200;res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');res.end(e?'missing':d)});});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox']});const p=await browser.newPage({viewport:{width:1024,height:650}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
try{
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');
 await p.waitForFunction(()=>window.Semester2Bank);
 const seen=await p.evaluate(()=>{const ids=new Set;for(let i=0;i<100;i++)makeDeck(Semester2Bank.key).forEach(q=>ids.add(q.id));return ids.size});assert.equal(seen,80);
 await p.evaluate(()=>{document.getElementById('enterCourse').click()});await p.selectOption('#courseSemester','2');
 await p.evaluate(()=>ParkRelay.open());assert(await p.locator('#relayDialog').textContent().then(s=>s.replace(/[^\u4e00-\u9fff]/g,'').includes('不適用接力')));await p.evaluate(()=>document.getElementById('relayDialog').close());
 await p.evaluate(()=>{localStorage.setItem(recordPrefix+'upper-legacy',JSON.stringify({id:'upper-legacy',name:'舊學期測試',mode:'mixed',world:'monster',target:5,completed:5,independent:5,bestCombo:5,mistakes:0,elapsedTenths:10,date:1}));playerName='下學期測試';document.getElementById('playerName').value=playerName;world='monster';target=5;newRound(Semester2Bank.key);Adventure.showStep('play',false);start()});
 for(let i=0;i<5;i++){await p.locator('#choices button').nth(await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value))).click();await p.locator('#next').click();}await p.waitForFunction(()=>phase==='finished');
 assert.equal(await p.getByRole('button',{name:/救回錯題/}).count(),0);
 await p.evaluate(()=>showLeaderboard());assert(await p.locator('#dialogBody').textContent().then(s=>s.replace(/[^\u4e00-\u9fff]/g,'').includes('下學期測試')&&!s.includes('舊學期測試')));await p.evaluate(()=>showResults());
 await p.locator('#dialogBody details summary').first().click();await p.locator('#dialogBody details button').first().click();assert.equal(await p.evaluate(()=>mode),'g1s115s2k-u01');assert.equal(await p.evaluate(()=>target),5);assert.equal(await p.evaluate(()=>playerName),'下學期測試');assert(await p.evaluate(()=>questions.every(q=>q.semester2)));
 for(let i=0;i<5;i++){await p.locator('#choices button').nth(await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value))).click();await p.locator('#next').click();}await p.waitForFunction(()=>phase==='finished');
 await p.evaluate(()=>{returnHome();newRound('mixed');showLeaderboard()});assert(await p.locator('#dialogBody').textContent().then(s=>s.replace(/[^\u4e00-\u9fff]/g,'').includes('舊學期測試')&&!s.includes('下學期測試')));
 await p.evaluate(()=>{document.getElementById('dialog').close();newRound(Semester2Bank.key);target=5;Adventure.showStep('play',false);start();window.originalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw Error('test quota')}});
 for(let i=0;i<5;i++){await p.locator('#choices button').nth(await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value))).click();await p.locator('#next').click();}await p.waitForFunction(()=>phase==='finished');assert(await p.evaluate(()=>!!saveError));assert.equal(await p.evaluate(()=>saved),false);
 await p.evaluate(()=>{Storage.prototype.setItem=window.originalSetItem;saveResult();showResults()});assert.equal(await p.evaluate(()=>saved),true);assert.equal(await p.evaluate(()=>saveError),'');
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html');await p.waitForFunction(()=>window.CoursePicker&&window.HomeFlow);assert.equal(await p.locator('#courseSemester').count(),1);assert.equal(await p.evaluate(()=>!!window.Semester2Bank),true);assert.equal(await p.locator('#courseSemester').inputValue(),'1');assert(await p.evaluate(()=>!makeDeck(mode).some(q=>q.semester2)));assert(await p.evaluate(()=>readRecords().records.some(r=>r.id==='upper-legacy')));
 assert.deepEqual(errors,[]);fs.writeFileSync('semester-2-edge-test-results.json',JSON.stringify({status:'pass',checkedAt:'2026-12-17',checks:['all80Reachable','incompatibleRelay','zeroWrongNoRescue','compatibleSwitchPreservesScope','upperLowerRankingIsolation','quotaFailureRetry','productionCandidateDefaultsUpper'],productionDeployed:false},null,2)+'\n');console.log('PASS all 80 reachable, relay rejection, switch, ranking isolation, quota retry, upper index');
}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});

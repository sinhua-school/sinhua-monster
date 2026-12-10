const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
(async()=>{
const root=process.env.BROWSER_TOOLS||'/tmp/park-browser',c=(await import(root+'/node_modules/@sparticuz/chromium/build/index.js')).default,{chromium}=require(root+'/node_modules/playwright-core');
const server=http.createServer((req,res)=>{const f=path.join(__dirname,req.url.split('?')[0]==='/'?'index.html':req.url.split('?')[0]);fs.readFile(f,(e,d)=>{res.statusCode=e?404:200;res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');res.end(e?'missing':d)})});await new Promise(r=>server.listen(0,r));const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const base=process.env.TEST_URL||'http://localhost:'+server.address().port;let count=0;
try{for(const [width,height]of [[390,664],[844,390],[768,940],[1024,650],[1366,900]]){
const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.locator('[data-adventure="monster"]').click();await p.locator('#playerName').fill('接力測試');const original=await p.evaluate(()=>{localStorage.setItem('unrelated-old-save','retain');return JSON.stringify({...localStorage})});
for(const teams of [2,3,4]){await p.locator('#parkRelayButton').click();await p.locator('#relayTeams').selectOption(String(teams));await p.locator('#relayRounds').selectOption('2');await p.getByRole('button',{name:'開始接力',exact:true}).click();let seen={};
for(let r=0;r<2;r++)for(let t=0;t<teams;t++){
assert.equal(await p.locator('.relayQuestion').count(),0);assert(await p.locator('.relayPortrait').evaluate(x=>x.complete&&x.naturalWidth>0&&getComputedStyle(x).objectFit==='contain'));await p.getByRole('button',{name:'第 '+(t+1)+' 隊準備好了',exact:true}).click();
for(let i=0;i<3;i++){
const txt=await p.locator('.relayQuestion').innerText();if(t===0)seen[r+','+i]=txt;else assert.equal(txt,seen[r+','+i]);
await p.getByRole('button',{name:'暫停',exact:true}).click();assert.equal(await p.locator('.relayChoices').count(),0);await p.getByRole('button',{name:'繼續作答',exact:true}).click();
const nums=txt.match(/(\d+)\s*([+−-])\s*(\d+)/);assert(nums,txt);const value=String(nums[2]==='+'?+nums[1]+ +nums[3]:+nums[1]- +nums[3]);const choices=p.locator('.relayChoices button');
for(const bt of await choices.all()){const box=await bt.boundingBox();assert(box.height>=44);assert(box.width>=44);}
if(i===0){const wrong=choices.filter({hasNotText:new RegExp('^'+value+'$')}).first();await wrong.click();assert(await wrong.isDisabled());}
await p.locator('.relayChoices').getByRole('button',{name:value,exact:true}).evaluate(b=>{b.click();b.click()});assert(await choices.evaluateAll(xs=>xs.every(x=>x.disabled)));const state=await p.evaluate(()=>ParkRelay.snapshot());assert.equal(state.teams[t].completed,r*3+i+1);
await p.getByRole('button',{name:i===2?'完成本隊回合':'下一題',exact:true}).evaluate(b=>{b.click();b.click()});count++;
}
}
assert.equal(await p.locator('#relayDialog li').count(),teams);assert((await p.locator('#relayDialog li').allTextContents()).every(x=>x.includes('第 1 名')&&x.includes('首次 4／6 題，訂正 2 題')));assert.equal(await p.evaluate(()=>JSON.stringify({...localStorage})),original);await p.getByRole('button',{name:'返回原範圍',exact:true}).click();assert.equal(await p.locator('#playerName').inputValue(),'接力測試');}
assert.deepEqual(errors,[]);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.locator('#parkRelayButton').click();await p.getByRole('button',{name:'開始接力',exact:true}).click();await p.getByRole('button',{name:'返回設定',exact:true}).click();await p.getByRole('button',{name:'繼續接力',exact:true}).click();await p.getByRole('button',{name:'繼續作答',exact:true}).click();assert(await p.getByRole('button',{name:'第 1 隊準備好了',exact:true}).isVisible());await p.screenshot({path:'/tmp/relay-'+width+'.png'});await p.reload();assert.equal(await p.evaluate(()=>ParkRelay.snapshot()),null);assert.equal(await p.evaluate(()=>JSON.stringify({...localStorage})),original);
for(const w of ['proof','idiom','sorting']){await p.evaluate(w=>{world=w;ParkRelay.open()},w);assert(await p.getByText(/此範圍目前不適用接力/).count());assert.equal(await p.getByRole('button',{name:'開始接力',exact:true}).count(),0);await p.getByRole('button',{name:'返回設定',exact:true}).click();}
await p.close();console.log('PASS',width,height,'2/3/4 teams, 2 rounds, first/corrected/ties, pause, handoff, reload, no storage mutation');}
const p=await b.newPage();await p.goto(base);await p.evaluate(()=>{window.originalDeck=makeDeck;makeDeck=()=>[{a:1,op:'+',b:1,value:2,options:[1,2,3]}];ParkRelay.open()});assert(await p.getByText(/不足 3 題/).count());await p.getByRole('button',{name:'返回設定',exact:true}).click();await p.evaluate(()=>{makeDeck=window.originalDeck;Storage.prototype.setItem=()=>{throw Error('denied')};ParkRelay.open()});await p.getByRole('button',{name:'開始接力',exact:true}).click();assert(await p.getByRole('button',{name:'第 1 隊準備好了',exact:true}).isVisible());await p.close();console.log('PASS',count,'actual answers across five simulated viewports; narrow scope rejected; storage write disabled is supported');
}finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

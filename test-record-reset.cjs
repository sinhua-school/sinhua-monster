const assert=require('assert/strict'),fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('playwright');
const sizes=[[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]];
const seed=()=>{
 const records={};for(const id of ['a','b'])records['star-mail-combo-v1:'+id]=JSON.stringify({id,name:'測試',mode:'mixed',target:0,duration:60,completed:5,independent:4,bestCombo:3,mistakes:1,date:1});
 const awards={};for(let i=1;i<=15;i++)awards['round:r'+i]=1;
 return {...records,'practice-seen-v2':JSON.stringify({'seeded-q':100}),'sky-tower-1':JSON.stringify({blocks:12,stars:[3,6,9,12]}),'sinhua-park-v1':JSON.stringify({version:1,stamps:15,awards,equipped:[true,true,true,true,true,true]}),'sinhua-home-preferences-v1':JSON.stringify({name:'保留暱稱',round:'10',pace:'normal'}),'sinhua-companion':'3','unrelated-key':'keep'};
};
const keys=['star-mail-combo-v1:a','star-mail-combo-v1:b','practice-seen-v2','sky-tower-1','sinhua-park-v1','sinhua-home-preferences-v1','sinhua-companion','unrelated-key'];
const state=p=>p.evaluate(ks=>Object.fromEntries(ks.map(k=>[k,localStorage.getItem(k)])),keys);
const open=p=>p.locator('#resetRecords').click();
const order=p=>p.evaluate(()=>Practice.prioritize([{id:'seeded-q'},{id:'unseen-q'}]).map(q=>q.id));
(async()=>{
 const server=http.createServer((q,r)=>{const f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0]);fs.readFile(f,(e,d)=>{r.statusCode=e?404:200;r.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream');r.end(e?'missing':d);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox']});
 try{
  for(const [width,height] of sizes){
   const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(base);const original=seed();await p.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v);},original);await p.reload();
   assert.deepEqual(await order(p),['unseen-q','seeded-q']);assert.equal(await p.evaluate(()=>tower.blocks),12);assert.equal(await p.evaluate(()=>readRecords().records.length),2);
   await p.locator('#enterSettings').click();await open(p);assert(await p.locator('#confirmRecordReset').isDisabled());
   assert(await p.locator('#dialog[data-kind="record-reset"]').isVisible());
   for(const id of ['ranking','practice','tower']){const b=await p.locator('#resetRecord-'+id).locator('..').boundingBox();assert(b.height>=44&&b.width>=44);}
   await p.locator('#resetRecord-ranking').check();await p.locator('#cancelRecordReset').click();assert.deepEqual(await state(p),original);
   await open(p);await p.locator('#resetRecord-ranking').check();await p.locator('#confirmRecordReset').click();
   let after={...original,'star-mail-combo-v1:a':null,'star-mail-combo-v1:b':null};assert.deepEqual(await state(p),after);assert.equal(await p.evaluate(()=>readRecords().records.length),0);
   assert.deepEqual(await order(p),['unseen-q','seeded-q']);assert.equal(await p.evaluate(()=>tower.blocks),12);
   const second=width===390?await context.newPage():null;if(second){await second.goto(base);assert.deepEqual(await order(second),['unseen-q','seeded-q']);assert.equal(await second.evaluate(()=>tower.blocks),12);}
   await open(p);await p.locator('#resetRecord-practice').check();await p.locator('#resetRecord-tower').check();await p.locator('#confirmRecordReset').click();
   after={...after,'practice-seen-v2':null,'sky-tower-1':null};assert.deepEqual(await state(p),after);assert.deepEqual(await order(p),['seeded-q','unseen-q']);assert.equal(await p.evaluate(()=>tower.blocks),0);
   if(second){await second.waitForFunction(()=>tower.blocks===0&&Practice.prioritize([{id:'seeded-q'},{id:'unseen-q'}])[0].id==='seeded-q');await second.close();}
   // Reopening and resetting empty categories is harmless. State persists across reload.
   await open(p);for(const id of ['ranking','practice','tower'])await p.locator('#resetRecord-'+id).check();await p.locator('#confirmRecordReset').click();assert.deepEqual(await state(p),after);await p.reload();assert.deepEqual(await state(p),after);assert.deepEqual(await order(p),['seeded-q','unseen-q']);
   if(width===390){
    await p.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v);},original);await p.reload();await p.locator('#enterSettings').click();
    // A denied removal leaves the affected data intact; successful categories are reported separately.
    await p.evaluate(()=>{const remove=Storage.prototype.removeItem;Storage.prototype.removeItem=function(k){if(k==='star-mail-combo-v1:b'||k==='practice-seen-v2'||k==='sky-tower-1')throw Error('denied');return remove.call(this,k);};});
    await open(p);for(const id of ['ranking','practice','tower'])await p.locator('#resetRecord-'+id).check();await p.locator('#confirmRecordReset').click();
    assert.deepEqual(await state(p),{...original,'star-mail-combo-v1:a':null});assert.deepEqual(await order(p),['unseen-q','seeded-q']);assert.equal(await p.evaluate(()=>tower.blocks),12);
    const status=await p.locator('#recordResetStatus').evaluate(e=>e.textContent);assert.match(status,/1\s*筆.*1\s*筆.*未.*能.*清.*除/);assert.match(status,/無.*法.*重.*置/);
    // Restore normal storage by reloading; clear all records, then complete a real five-question round.
    await p.reload();await p.locator('#enterSettings').click();await open(p);for(const id of ['ranking','practice','tower'])await p.locator('#resetRecord-'+id).check();await p.locator('#confirmRecordReset').click();await p.locator('#settingsBack').click();
    await p.locator('#enterCourse').click();await p.locator('#chooseCourseGame').click();await p.locator('[data-adventure="tower"]').click();await p.evaluate(()=>{target=5;newRound(mode)});await p.locator('#launchGame').click();
    for(let i=0;i<5;i++){
     await p.waitForFunction(n=>phase==='playing'&&!answered&&completed===n,i);const index=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));assert(index>=0);await p.locator('#choices button').nth(index).click();
    }
    await p.waitForFunction(()=>phase==='finished');assert.equal(await p.evaluate(()=>tower.blocks),5);assert.equal(await p.evaluate(()=>readRecords().records.length),1);assert.equal(await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('practice-seen-v2'))).length),5);assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('sinhua-park-v1')).stamps),16);
   }
   assert.deepEqual(errors,[]);await context.close();console.log('PASS selective record reset',width,height);
  }
 }finally{await browser.close();server.close();}
 console.log('PASS cancel, none selected, actual ranking keys, selective history and tower reset, empty reset, reload, cross-tab caches, denied/partial storage removal; isolated browser simulation only.');
})().catch(e=>{console.error(e);process.exit(1)});

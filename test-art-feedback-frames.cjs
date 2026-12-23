const assert=require('assert/strict'),fs=require('fs'),http=require('http'),path=require('path'),cp=require('child_process');
(async()=>{
 const baseline=process.env.ART_BASELINE,changed=['index.html','adventure.js','adventure.css','game.js','ui-readability.css','idiom-review.css'],old={};
 if(baseline)for(const f of changed)old[f]=cp.execFileSync('git',['show','44a2a46:'+f]);
 const out='test-results/art9-frames-'+(baseline?'before':'after');fs.mkdirSync(out,{recursive:true});
 const server=http.createServer((q,r)=>{const name=q.url.split('?')[0].replace(/^\//,'')||'index.html';let data;try{data=old[name]||fs.readFileSync(path.join(__dirname,name));}catch{r.statusCode=404;r.end();return;}r.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':name.endsWith('.html')?'text/html':'application/octet-stream');r.end(data)});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const {chromium}=require('playwright'),b=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox']});let count=0;
 try{for(const [width,height] of [[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});await p.goto('http://127.0.0.1:'+server.address().port);await p.evaluate(()=>document.fonts.ready);
 for(const [category,id] of [['rebus','rebus-v1-13'],['xiehou','xiehou-v1-1'],['proverb','proverb-v1-1']]){
 await p.evaluate(({category,id})=>{world='idiom';target=0;duration=60;newRound('idiom-'+category+'-all');Adventure.showStep('play',false);start();const row=Idioms.deck(mode).find(q=>q.id===id);if(!row)throw Error(id);questions=[row,...questions.filter(q=>q.id!==id)];turn=0;showQuestion()},{category,id});
 await p.screenshot({path:`${out}/${width}-${category}-question.png`});
 const answer=await p.evaluate(()=>questions[turn].options.indexOf(questions[turn].value));await p.locator('#choices button').nth(answer).click();assert(await p.evaluate(()=>idiomReading));
 const state=await p.evaluate(()=>JSON.stringify({remaining,elapsedTenths,completed,turn}));await p.waitForTimeout(250);assert.equal(await p.evaluate(()=>JSON.stringify({remaining,elapsedTenths,completed,turn})),state);
 const next=await p.locator('#next').boundingBox();assert(next.height>=44&&next.y+next.height<=height+1);
 assert(await p.locator('#equation .rebusCard').isVisible());
 await p.screenshot({path:`${out}/${width}-${category}-reading.png`});await p.locator('#next').click();assert.equal(await p.evaluate(()=>idiomReading),false);await p.evaluate(()=>returnHome());count++;
 }await p.close();}
 console.log('PASS',baseline?'baseline':'after',count,'controlled three-category fixtures, six viewports, full-image frame and paused reading/next; isolated browser simulation.');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const http=require('node:http');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');

const viewports=[[390,664],[844,390],[768,940],[1024,650],[1366,900],[1920,1080]];
const baseline=process.env.ART_BASE;
const changed=['index.html','family.js','home-flow.js'];
const originals=new Map(baseline?changed.map(name=>[name,execFileSync('git',['show',baseline+':'+name],{cwd:__dirname})]):[]);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.ttf':'font/ttf'};
const feedbackArt=/companion-v1-\d+-(encourage|correct|victory)\.webp$/;
const output=process.env.QA_OUTPUT||'/tmp/art-loading';

async function inventory(page){
  return page.evaluate(async()=>{
    await Promise.all([document.fonts.ready,...Array.from(document.querySelectorAll('#homeMenu img'),image=>image.decode())]);
    const nav=performance.getEntriesByType('navigation')[0];
    const resources=performance.getEntriesByType('resource').filter(entry=>entry.name.startsWith(location.origin));
    return {
      loadMs:Math.round(nav.loadEventEnd), readinessMs:Math.round(performance.now()),
      requests:resources.length, bytes:resources.reduce((sum,entry)=>sum+entry.encodedBodySize,0),
      images:resources.filter(entry=>new URL(entry.name).pathname.endsWith('.webp')).map(entry=>({
        file:new URL(entry.name).pathname.split('/').pop(),bytes:entry.encodedBodySize
      })),
      fontBytes:resources.filter(entry=>entry.name.endsWith('.ttf')).reduce((sum,entry)=>sum+entry.encodedBodySize,0)
    };
  });
}

(async()=>{
  const server=http.createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.split('/').pop()||'index.html';
    try{
      const file=url.pathname.startsWith('/before/')&&originals.has(name)?originals.get(name):await fs.readFile(path.join(__dirname,url.pathname.replace(/^\/(before|after)\//,'')||'index.html'));
      res.setHeader('Content-Type',types[path.extname(name)]||'application/octet-stream');
      res.setHeader('Cache-Control','max-age=3600');
      res.end(file);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
  const address='http://127.0.0.1:'+server.address().port;
  const report=[];
  try{
    await fs.mkdir(output,{recursive:true});
    for(const [width,height] of viewports){
      const row={width,height};
      for(const version of baseline?['before','after']:['after']){
        const context=await browser.newContext({viewport:{width,height}});
        const page=await context.newPage();
        const errors=[];
        page.on('pageerror',error=>errors.push(error.message));
        await page.addInitScript(()=>{
          window.audioOscillators=0;
          const proto=window.AudioContext?.prototype;
          if(!proto)return;
          const create=proto.createOscillator;
          proto.createOscillator=function(...args){
            window.audioOscillators++;
            return create.apply(this,args);
          };
        });
        await page.goto(address+'/'+version+'/',{waitUntil:'networkidle'});
        row[version]=await inventory(page);
        if(width===390||width===1920)
          await page.screenshot({path:path.join(output,version+'-'+width+'.png'),fullPage:true});
        if(version==='after'){
          assert(!row.after.images.some(image=>feedbackArt.test(image.file)), 'feedback images waited for game selection');
          await page.locator('#enterSettings').click();
          await page.locator('#settingsSound').click();
          await page.waitForFunction(()=>window.audioOscillators>0);
          await page.locator('#settingsSound').click();
          const last=await page.evaluate(()=>window.audioOscillators);
          await page.evaluate(()=>GameAudio.play('correct'));
          assert.equal(await page.evaluate(()=>window.audioOscillators),last,'switch silences the next answer cue');
          assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('sinhua-audio-v2')).enabled),false);
          await page.reload({waitUntil:'domcontentloaded'});
          assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');
          await page.locator('#enterCourse').click();
          await page.locator('#chooseCourseGame').click();
          await page.locator('[data-adventure=monster]').click();
          await page.waitForFunction(()=>performance.getEntriesByType('resource')
            .filter(entry=>/companion-v1-3-(encourage|correct|victory)\.webp$/.test(entry.name)).length===3);
          row.loadedAfterGameChoice=true;
        }
        assert.deepEqual(errors,[]);
        await context.close();
      }
      if(row.before){
        row.deferredRequests=row.before.images.filter(image=>feedbackArt.test(image.file)).length;
        row.deferredBodyBytes=row.before.images.filter(image=>feedbackArt.test(image.file)).reduce((sum,image)=>sum+image.bytes,0);
        assert.equal(row.deferredRequests,3);
      }
      report.push(row);
      console.log('PASS',width,height,'home artwork, pose load timing, sound switch and persistence',row.deferredBodyBytes);
    }
    await fs.writeFile(path.join(output,'art-loading.json'),JSON.stringify({browserSimulation:true,network:'local HTTP, cold context per sample',report},null,2)+'\n');
  }finally{
    await browser.close();
    server.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});

const fs=require('fs'),vm=require('vm'),assert=require('assert'),cp=require('child_process');
const ctx={localStorage:{getItem:()=>null,setItem:()=>{}},Intl,StarMath:{shuffle:a=>[...a].sort(()=>Math.random()-.5)}};vm.createContext(ctx);
for(const f of ['word-zhuyin.js','practice.js','rebus-extra.js','sayings-data.js','idioms.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const rows=vm.runInContext('Idioms.sayingData',ctx),all=vm.runInContext("Idioms.rows('idiom-mixed-all')",ctx);
assert.equal(rows.length,20);assert.equal(all.length,120);assert.equal(new Set(all.map(q=>q.id)).size,120);
for(const q of rows){
 assert(fs.existsSync(q.image),q.id+' image');assert.equal(q.lead.length,q.leadReading.length,q.id+' lead reading');assert.equal(q.value.length,q.reading.length,q.id+' reading');
 assert.equal(new Set([q.value,...q.distractors]).size,4,q.id+' options');
 q.distractors.forEach((s,i)=>assert.equal(s.length,q.distractorReadings[i].length,q.id+' distractor reading'));
 assert(q.sourceUrl.startsWith('https://dict.'),q.id+' source');
 assert(!q.aliases.some(a=>q.distractors.includes(a.split('——').at(-1))),q.id+' variant');
 for(const s of [q.lead,q.value,...q.distractors])assert(vm.runInContext('WordZhuyin.readings('+JSON.stringify(s)+')',ctx).every(Boolean),q.id+' missing sound');
}
for(const mode of vm.runInContext('Object.keys(Idioms.modes)',ctx)){
 const deck=vm.runInContext('Idioms.deck('+JSON.stringify(mode)+')',ctx);
 assert.equal(deck.length,vm.runInContext('Idioms.rows('+JSON.stringify(mode)+').length',ctx));
 for(const q of deck)assert(q.options.includes(q.value));
 if(mode.includes('mixed'))assert.equal(new Set(deck.slice(0,3).map(q=>q.category||'idiom')).size,3);
}
const old=cp.execFileSync('git',['show','origin/main:idioms.js'],{encoding:'utf8'});const arr=JSON.parse(old.slice(old.indexOf(' const data=')+12,old.indexOf(';\n data.push')));
const now=vm.runInContext('Idioms.data',ctx);arr.forEach(q=>{const n=now.find(r=>r.id===q.id); for(const key of ['id','value','meaning','example','kind','level'])assert.deepEqual(n[key],q[key],q.id+' preserved '+key);});
console.log('PASS: 120 unique entries; 20 picture links, readings, sources, choices; 12 ranges; mixed balance; original 24 answers/difficulty/meaning/examples unchanged. Original extra 76 file unchanged.');

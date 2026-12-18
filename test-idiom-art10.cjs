const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),cp=require('child_process');
const base='1a3894ca7020ce12615f956bf506074b281f043f';
function load(old=false){const ctx={localStorage:{getItem:()=>null,setItem:()=>{}},Intl,StarMath:{shuffle:a=>a}};vm.createContext(ctx);for(const f of ['word-zhuyin.js','practice.js','rebus-extra.js','rebus-art6.js','rebus-art7.js','rebus-art8.js','rebus-art9.js',...(!old?['rebus-art10.js']:[]),'sayings-data.js','idioms.js'])vm.runInContext(old?cp.execFileSync('git',['show',base+':'+f],{encoding:'utf8'}):fs.readFileSync(f,'utf8'),ctx);return ctx;}
const ctx=load(),old=load(true),deck=vm.runInContext("Idioms.deck('idiom-rebus-all')",ctx);
assert.equal(deck.length,100);assert.equal(new Set(deck.map(q=>q.id)).size,100);
const orig=JSON.parse(vm.runInContext('JSON.stringify(Idioms.data)',old));const now=JSON.parse(vm.runInContext('JSON.stringify(Idioms.data)',ctx));
for(const q of now){const b=orig.find(x=>x.id===q.id);for(const key of ['value','level','meaning','example','reading'])assert.deepEqual(q[key],b[key],q.id+' '+key);}
for(const q of deck){assert.equal(q.options.filter(x=>x===q.value).length,1);assert.equal(new Set(q.options).size,q.options.length);assert(vm.runInContext('WordZhuyin.readings('+JSON.stringify(q.value)+')',ctx).every(Boolean),q.id+' readings');}
for(let i=91;i<=100;i++){assert(fs.statSync(`rebus-art-${String(i).padStart(3,'0')}.webp`).size>1000);const q=deck.find(x=>x.id==='rebus-v1-'+i);assert(q.clue&&q.solution);const source=now.find(x=>x.id===q.id);assert(source.sourceUrl.startsWith('https://dict.concised.moe.edu.tw/'));assert.equal(source.sourceCheckedAt,'2026-12-18');assert.equal(source.reading.length,[...source.value].length);assert(!source.aliases.some(a=>q.options.includes(a)),q.id+' alternate as distractor');}
for(const f of ['word-zhuyin.js','sayings-data.js','sayings-cards.js','game.js','sorting-data.js'])assert.equal(fs.readFileSync(f,'utf8'),cp.execFileSync('git',['show',base+':'+f],{encoding:'utf8'}));
console.log('PASS: 100 original items/answers/levels/meanings/examples/readings preserved; 10 new images; unique options, original sayings/scoring/sorting preserved');

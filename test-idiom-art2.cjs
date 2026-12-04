const fs=require('fs'),vm=require('vm'),assert=require('assert'),cp=require('child_process');
const ctx={localStorage:{getItem:()=>null,setItem:()=>{}},Intl,StarMath:{shuffle:a=>a}};vm.createContext(ctx);
for(const f of ['word-zhuyin.js','practice.js','rebus-extra.js','sayings-data.js','idioms.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const deck=vm.runInContext("Idioms.deck('idiom-rebus-all')",ctx);assert.equal(deck.length,100);
for(const q of deck){assert.equal(q.options.filter(x=>x===q.value).length,1);assert.equal(new Set(q.options).size,q.options.length);assert(vm.runInContext('WordZhuyin.readings('+JSON.stringify(q.value)+')',ctx).every(Boolean));}
for(let i=11;i<=20;i++){const q=deck.find(q=>q.id==='rebus-v1-'+i);assert(q);assert(fs.statSync(`rebus-art-${String(i).padStart(3,'0')}.webp`).size>1000);assert(q.clue&&q.solution);}
const old=cp.execFileSync('git',['show','7fb9601:idioms.js'],{encoding:'utf8'}),now=fs.readFileSync('idioms.js','utf8');
assert.equal(old.slice(old.indexOf(' WordZhuyin.addPhrases'),old.indexOf(' const sayingData')),now.slice(now.indexOf(' WordZhuyin.addPhrases'),now.indexOf(' const sayingData')),'all original readings preserved');
for(const f of ['rebus-extra.js','sayings-data.js','sayings-cards.js','game.js','sorting-data.js'])assert.equal(fs.readFileSync(f,'utf8'),cp.execFileSync('git',['show','7fb9601:'+f],{encoding:'utf8'}),f+' unchanged');
console.log('PASS: 100 original IDs, answers/options/readings; art2 10 images; extra76, sayings, scoring and sorting preserved');

const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),cp=require('child_process');
const c=vm.createContext({console,structuredClone,localStorage:{getItem:()=>null,setItem(){}},document:{getElementById:()=>null}});
for(const f of ['math.js','practice.js','chapter-math.js','mental-math.js','math-visual.js','sorting-data.js','math-sorting.js','sorting.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const run=s=>vm.runInContext(s,c),all=run("MathVisual.pools['g6visual-all']"),proof=run("MathVisual.pools['g6visual-proof']");
assert.equal(all.length,80);assert.equal(run("MathVisual.pools['g6visual-combine'].length"),40);assert.equal(proof.length,12);assert.equal(new Set([...all,...proof].map(q=>q.id)).size,92);
for(const q of [...all,...proof]){assert.equal(new Set(q.options).size,3,q.id);assert.equal(q.options.filter(x=>x===q.value).length,1);assert(q.hint&&q.explanation&&q.geometry);assert(!q.idiom);if(q.calculation){const v=q.calculation;if(v.arc)assert(Math.abs(v.arc-2*v.r*3.14*v.theta/360)<1e-8);if(v.perimeter)assert(Math.abs(v.perimeter-v.arc-2*v.r)<1e-8);if(v.full)assert.equal(v.area,v.full*v.theta/360);if(v.part)assert.equal(v.area,2*v.part);}}
for(let g=1;g<=6;g++){assert.equal(run(`ChapterMath.makeDeck('g${g}mental').length`),run(`MentalMath.pools.g${g}mental.length`));assert(run(`ChapterMath.pools.g${g}mental.length`)>0);}
const topics=run('Sorting.topics');let newCards=0;
for(const[k,t]of Object.entries(topics).filter(([k])=>k.startsWith('sort-mental-')||k==='sort-circle-goal')){newCards+=t.rows.length;assert(t.rows.length>=10);assert.equal(new Set(t.rows.map(r=>r.text)).size,t.rows.length);assert.equal(new Set(t.rows.map(r=>r.bin)).size,3);const d=run(`Sorting.deck('${k}')`);for(const q of d){assert.deepEqual([...q.options],[...t.bins]);assert(q.options.includes(q.value));}}
if(process.env.BASELINE_REF){
 const baseline=vm.createContext({console,structuredClone,localStorage:{getItem:()=>null,setItem(){}},document:{getElementById:()=>null}});
 for(const f of ['math.js','practice.js','chapter-math.js','mental-math.js'])vm.runInContext(fs.readFileSync(f,'utf8'),baseline,{filename:f});
 vm.runInContext(cp.execFileSync('git',['show',process.env.BASELINE_REF+':math-visual.js'],{encoding:'utf8'}),baseline);
 const old=vm.runInContext("[...MathVisual.pools['g6visual-all'],...MathVisual.pools['g6visual-proof']]",baseline),latest=new Map([...all,...proof].map(q=>[q.id,q]));
 for(const q of old)assert.equal(JSON.stringify(latest.get(q.id)),JSON.stringify(q),'existing question changed: '+q.id);
}
if(process.env.BASELINE_REF)for(const f of ['idioms.js','rebus-extra.js','rebus-cards.js','sayings-data.js','sayings-cards.js','sorting-data.js','word-zhuyin.js'])assert.equal(fs.readFileSync(f,'utf8'),cp.execFileSync('git',['show',process.env.BASELINE_REF+':'+f],{encoding:'utf8'}));
console.log(JSON.stringify({visual:all.length,proof:proof.length,mental:run('Object.fromEntries(Object.entries(MentalMath.pools).map(([k,v])=>[k,v.length]))'),newSortingTopics:7,newSortingCards:newCards,originalBanks:process.env.BASELINE_REF?'unchanged':'not compared (set BASELINE_REF)',answers:'verified'}));

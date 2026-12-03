const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>null},console});
for(const f of ['math.js','practice.js','sorting-data.js','sorting.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
vm.runInContext(`globalThis.testData={topics:Sorting.topics,deck:Sorting.deck,available:Sorting.available,resolve:Sorting.resolve}`,c);
const {topics,deck,available,resolve}=c.testData;let total=0;const ids=new Set();
for(const [key,t] of Object.entries(topics)){
 assert.ok(t.rows.length>=10);assert.ok(t.bins.length>=2&&t.bins.length<=3);assert.equal(new Set(t.bins).size,t.bins.length);
 const text=new Set();for(const row of t.rows){assert.ok(Number.isInteger(Number(row.bin)));assert.ok(Number(row.bin)>=0&&Number(row.bin)<t.bins.length);assert.ok(row.hint);assert.ok(!text.has(row.text),'duplicate '+row.text);text.add(row.text);}
 const d=deck(key);assert.equal(d.length,t.rows.length);for(const q of d){assert.ok(!ids.has(q.id));ids.add(q.id);assert.deepEqual([...q.options],[...t.bins]);assert.equal(q.options.filter(x=>x===q.value).length,1);}
 assert.notEqual(deck(key,d[0].id)[0].id,d[0].id);total+=d.length;
}
for(let g=1;g<=6;g++){assert.ok(available('g'+g).length);assert.ok(topics[resolve('mixed','g'+g)]);}
for(const r of topics['sort-half'].rows){const [n,d]=r.text.split('/').map(Number);assert.equal(Number(r.bin),n*2<d?0:n*2===d?1:2);}
for(const r of topics['sort-parity'].rows)assert.equal(Number(r.bin),Number(r.text)%2===0?1:0);
for(const r of topics['sort-multiple'].rows)assert.equal(Number(r.bin),Number(r.text)%3===0?0:1);
assert.equal(total,357);
for(const w of ['life','math'])for(const l of [1,2,3])assert.ok(available('g1',w,l).length);
for(let g=1;g<=6;g++)assert.equal(available('g'+g).length,Object.keys(topics).length);
for(const r of topics['sort-count-five'].rows)assert.equal(r.bin,r.dots>5?1:0);
for(const r of topics['sort-fraction-one'].rows){const [n,d]=r.text.split('/').map(Number);assert.equal(r.bin,n<d?0:n===d?1:2);}
for(const r of topics['sort-decimal-one'].rows)assert.equal(r.bin,Number(r.text)<1?0:Number(r.text)===1?1:2);
for(const r of topics['sort-life-delivery'].rows)assert.equal(r.bin,r.text.includes('冷藏')?0:r.text.includes('・易碎')?1:2);
assert.ok(topics['sort-life-picture'].rows.every(r=>r.icon&&r.ruby));console.log(JSON.stringify({topics:Object.keys(topics).length,cards:total,uniqueIds:ids.size,grades:6,fixedBins:true,mathChecks:'passed'}));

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
for(let g=1;g<=6;g++){assert.ok(available('g'+g).length);assert.ok(topics[resolve('mixed','g'+g)].grades.includes(g));}
for(const r of topics['sort-half'].rows){const [n,d]=r.text.split('/').map(Number);assert.equal(Number(r.bin),n*2<d?0:n*2===d?1:2);}
for(const r of topics['sort-parity'].rows)assert.equal(Number(r.bin),Number(r.text)%2===0?1:0);
for(const r of topics['sort-multiple'].rows)assert.equal(Number(r.bin),Number(r.text)%3===0?0:1);
assert.equal(total,248);console.log(JSON.stringify({topics:Object.keys(topics).length,cards:total,uniqueIds:ids.size,grades:6,fixedBins:true,mathChecks:'passed'}));

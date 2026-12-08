const assert=require('node:assert/strict');const {create,KEY}=require('./park-ledger.js');
const map=new Map([['sinhua-companion','3'],['star-mail-combo-v1:old','kept']]);let fail=false;
const store={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(fail)throw Error('quota');map.set(k,v)}};
let p=create(store);assert.equal(p.snapshot().stamps,0);assert(!p.finish({id:'a',finished:true,completed:4}));assert(!p.finish({id:'a',finished:true,review:true,completed:5}));assert(!p.finish({id:'a',finished:false,completed:5}));assert(p.finish({id:'a',finished:true,completed:5}));assert(!p.finish({id:'a',finished:true,completed:5}));p=create(store);assert(!p.finish({id:'a',finished:true,completed:5}));assert(!p.equip(1,true));assert(p.equip(0,true));assert(create(store).snapshot().equipped[0]);
assert(!p.correction({roundId:'a',questionId:'q1',correct:true,wasWrong:false}));assert(p.correction({roundId:'a',questionId:'q1',correct:true,wasWrong:true}));assert(!p.correction({roundId:'a',questionId:'q1',correct:true,wasWrong:true}));assert(create(store).snapshot().stamps===2);
fail=true;assert(!p.finish({id:'b',finished:true,completed:5}));assert.equal(p.snapshot().stamps,2);assert(!p.equip(0,false));assert(p.status().error);fail=false;assert(p.finish({id:'b',finished:true,completed:5}));assert.equal(p.snapshot().stamps,3);
assert.equal(map.get('sinhua-companion'),'3');assert.equal(map.get('star-mail-combo-v1:old'),'kept');
map.set(KEY,'corrupt');p=create(store);assert(p.status().blocked);assert(!p.finish({id:'z',finished:true,completed:5}));assert.equal(map.get(KEY),'corrupt');
const denied=create({getItem(){throw Error('denied')},setItem(){throw Error('denied')}});assert(denied.status().blocked);assert(!denied.finish({id:'z',finished:true,completed:5}));
console.log('PASS: qualifying round, duplicate/reload, corrections, equipment thresholds, quota retry, corrupt/denied storage and legacy keys.');

const shared=new Map();const storage={getItem:k=>shared.get(k)??null,setItem:(k,v)=>shared.set(k,v)};const tabA=create(storage),tabB=create(storage);assert(tabA.finish({id:'tab-a',finished:true,completed:5}));assert(tabB.finish({id:'tab-b',finished:true,completed:5}));assert(!tabA.finish({id:'tab-b',finished:true,completed:5}));assert.equal(create(storage).snapshot().stamps,2);

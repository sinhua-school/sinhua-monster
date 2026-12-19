'use strict';
// Read-only deterministic diagnosis; uses isolated in-memory history, never live localStorage.
const fs=require('fs'),vm=require('vm'),path=require('path');process.chdir(__dirname);let files=[];for(const [,f]of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)[^"]*"[^>]*><\/script>/g)){if(f==='semester-2-data.js'||f==='game.js')break;files.push(f);}
function context(){const c=vm.createContext({console,structuredClone,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>null}});for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});vm.runInContext('let t=10000;Date.now=()=>++t;let seed=183;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)',c);return c;}
for(const [label, make,pool]of [ ['一上康軒數學第6單元',"ChapterMath.makeDeck('g1kfinal6')","ChapterMath.pools.g1kfinal6"],['二上康軒數學第6單元',"ChapterMath.makeDeck('g2kfinal6')","ChapterMath.pools.g2kfinal6"],['六年級看圖原20複合圖形',"Practice.order(MathVisual.pools['g6visual-combine'].filter(q=>q.geometry.kind!=='composite'))","MathVisual.pools['g6visual-combine'].filter(q=>q.geometry.kind!=='composite')"],['六年級新40複合圖形',"ChapterMath.makeDeck('g6visual-combine')","MathVisual.pools['g6visual-combine']"]]){
 const r=vm.runInContext(`(()=>{const pool=${pool},seen=new Set(),rounds=[];let premature=0;const size=new Set(pool.map(Practice.id)).size;for(let i=0;i<4;i++){const deck=${make};let repeat=0;for(const q of deck.slice(0,10)){const id=Practice.id(q);if(seen.has(id)){repeat++;if(seen.size<size)premature++;}seen.add(id);Practice.mark(q);}rounds.push(repeat);}return {size,rounds,premature,distinct:seen.size}})()`,context()); console.log(label,JSON.stringify(r));
}

// Extended actual-pool audit: for each legal deck, consume short groups until
// all canonical keys have actually appeared, then confirm legitimate cycling.
const assert=require('node:assert/strict');
const more=context();
const reports=vm.runInContext(`(()=>{
 const cases=[
 ['數學自訂兩單元',()=>CurriculumUpgrade.mathDeck(['g1kfinal6','g1kfinal7']),null],
 ['自然',()=>TermSubjects.deck(Object.keys(TermSubjects.units).find(k=>TermSubjects.units[k].subject==='science'&&!TermSubjects.units[k].mix)),null],
 ['社會',()=>TermSubjects.deck(Object.keys(TermSubjects.units).find(k=>TermSubjects.units[k].subject==='social'&&!TermSubjects.units[k].mix)),null],
 ['國語混合',()=>Mandarin.makeDeck(Object.keys(Mandarin.modes).find(k=>Mandarin.modes[k].type==='mix')),null],
 ['專業批改',()=>Proofreading.proDeck(),null]
 ];
 return cases.map(([label,make])=>{
  const full=make(),allowed=new Set(full.map(Practice.id)),visited=new Set(),counts={};
  let premature=0,invalid=0,total=0;
  for(let j=0;j<Math.ceil(allowed.size/7)+1;j++){
   const deck=make();
   if(deck.length!==allowed.size)invalid++;
   for(const q of deck.slice(0,7)){
    const key=Practice.id(q);
    if(!allowed.has(key))invalid++;
    if(visited.has(key)&&visited.size<allowed.size)premature++;
    visited.add(key);total++;Practice.mark(q);
    const kind=q.questionType||q.proofTask||q.prompt||'其他';
    counts[kind]=(counts[kind]||0)+1;
   }
  }
  return {label,size:allowed.size,distinct:visited.size,total,premature,invalid,counts};
 });
})()`,more);
for(const r of reports){assert(r.size>0);assert.equal(r.premature,0,r.label);assert.equal(r.distinct,r.size,r.label);assert.equal(r.invalid,0,r.label);console.log('PASS',JSON.stringify(r));}

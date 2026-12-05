const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({console,structuredClone,localStorage:{getItem:()=>null},document:{getElementById:()=>null}});
for(const [,f] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)[^"]*"[^>]*><\/script>/g)){
 if(f==='game.js')break;
 vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
}
const run=s=>vm.runInContext(s,ctx),rows=run('QuestionBank80.rows'),pool=run('ChapterMath.pools.g1kfinal6');
assert.equal(rows.length,74);assert.equal(pool.length,80);
assert.equal(new Set(pool.map(q=>q.id)).size,80);
assert.equal(new Set(pool.map(q=>q.text+'|'+q.value)).size,80);
assert.equal(new Set(rows.map(q=>q.template)).size,9);
for(const q of rows){
 assert.equal(new Set(q.options).size,3,q.id);assert.equal(q.options.filter(x=>x===q.value).length,1,q.id);
 const {n,t,o,a,b}=q.facts;let answer;
 switch(q.template){
 case '十與一合成': answer=10*t+o;break;
 case '十與一分解': answer=`${Math.floor(n/10)}十${n%10}一`;break;
 case '順數補數': case '序數位置':answer=n+1;break;
 case '倒數補數':answer=n-1;break;
 case '比較大小':answer=Math.min(n,n+2,n+4);break;
 case '相鄰數':answer=`${n-1}、${n+1}`;break;
 case '相差幾個':answer=b-a;break;
 case '十個一組':answer=`${Math.floor(n/10)}束${n%10}根`;break;
 default:throw Error(q.template);
 }
 assert.equal(q.value,String(answer),q.id);
 assert(q.source&&q.hint&&q.explanation&&q.difficulty);
 assert(run('ChapterMath.pools.g1kfinal').some(x=>x.id===q.id));
}
vm.runInContext(fs.readFileSync('question-bank-80-math.js','utf8').replace('const QuestionBank80','const ReloadCheck'),ctx);
assert.equal(run('ChapterMath.pools.g1kfinal6.length'),80,'reloading must not duplicate questions');
const result={unit:'g1kfinal6',before:6,added:74,total:80,templates:9,difficulty:Object.fromEntries(['基礎','標準','進階'].map(d=>[d,rows.filter(q=>q.difficulty===d).length])),browser:'not tested',deployed:false};
console.log(JSON.stringify(result,null,2));
module.exports={ctx,run,result};

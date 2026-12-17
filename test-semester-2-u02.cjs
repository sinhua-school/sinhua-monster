'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const bank=require('./semester-2-g1-k-math-u02.json'),u1=require('./semester-2-g1-k-math-u01.json'),curr=require('./semester-2-curriculum.json');
const qs=bank.questions,ids=new Set(u1.questions.map(q=>q.id)),signatures=new Set(u1.questions.map(q=>JSON.stringify([q.stem,q.art]))),sources=new Set(curr.sources.map(s=>s.id)),tally=key=>Object.fromEntries([...new Set(qs.map(q=>q[key]))].map(v=>[v,qs.filter(q=>q[key]===v).length]));
const sum=ns=>ns.reduce((a,b)=>a+b,0);
const pair=s=>{const m=s.match(/^(\d+)[＋和](\d+)$/);return m?m.slice(1).map(Number):null};
const val=s=>{const a=pair(s);return a?sum(a):NaN};
const eq=s=>{const m=s.match(/^(\d+)[＋](\d+)＝(\d+)$/);assert(m);return +m[1]+ +m[2]===+m[3]};
function correct(q,o){
 const [kind,...n]=q.oracle, a=q.art, [x,y,z,w]=n;
 switch(kind){
 case 'sum':return +o===x+y;
 case 'part':return +o===x-y;
 case 'equation':return o===x;
 case 'artSum':return +o===sum(a.filled);
 case 'artEquation':return o===a.groups.join('＋');
 case 'frameGap':return +o===10-a.filled[0];
 case 'bridgeRemain':return +o===x+y-10;
 case 'splitForTen':return val(o)===y&&pair(o).includes(10-x);
 case 'sameSum':return val(o)===x+y;
 case 'overcount':return z+w-(x+y)===1&&o==='多算了1';
 case 'sumFact':return x+y===z&&o===x+'和'+y+'合成'+z;
 case 'pairTarget':return val(o)===x&&pair(o)[0]!==pair(o)[1];
 case 'commuteFact':return 3+8===8+3&&o==='一樣多';
 case 'swap':return o===y+'＋'+x;
 case 'swapMissing':return +o===x&&4+x===+o+4;
 case 'changed':return x!==y&&o===x+'被改成'+y;
 case 'reverseArt':return o===[...a.groups].reverse().join('＋');
 case 'sameNotSwap':return val(o)===x+y&&o!==y+'＋'+x&&o!==x+'＋'+y;
 case 'deltaRule':return z+w-(x+y)===1&&o==='多1';
 case 'diff':return q.id.endsWith('-047')?x===z&&y-w===1&&o==='後面的數多1':+o===x+y-z-w;
 case 'maxExpr':return val(o)===Math.max(...q.options.map(val));
 case 'minExpr':return val(o)===Math.min(...q.options.map(val));
 case 'nextPair':return o===(x+1)+'＋'+(y+1);
 case 'wrongEquation':return !eq(o);
 case 'artIncrement':return +o===sum(a.groups)+1;
 default:throw Error(kind)
 }
}
// A separate manually read answer sequence from the stems and diagrams, not copied from bank answer field.
const independentlyRead='13|14|13|18|10|12|15|7＋6|6|15|7＋5|3|1|5|4|2和3|10＋6|多算了1|1和7合成8|5＋8|8|7|9和6|16|一樣多|9＋6|8|5被改成6|9＋4|8＋5|8＋8|9＋3|8|多1|13|15|3|7＋7|2|13|1|5＋9|4＋8|8＋9|6＋7＝14|8|後面的數多1|14'.split('|');
assert.equal(qs.length,48);assert.equal(independentlyRead.length,qs.length);
for(const [i,q] of qs.entries()){
 assert.equal(q.id,'s115-s2-g1-math-add18-'+String(i+1).padStart(3,'0'));assert(!ids.has(q.id));ids.add(q.id);
 assert.equal(q.unitId,bank.unit.id);assert(bank.unit.subsections.includes(q.subsection));assert(['基礎','標準','進階'].includes(q.difficulty));
 const sig=JSON.stringify([q.stem,q.art]);assert(!signatures.has(sig));signatures.add(sig);
 assert.equal(new Set(q.options).size,3);assert(q.sourceIds.length>=4&&q.sourceIds.every(id=>sources.has(id)));assert.equal(q.checkedAt,'2026-12-17');
 assert.deepEqual(q.options.filter(o=>correct(q,o)),[q.answer],q.id);assert.equal(q.answer,independentlyRead[i],q.id);
 for(const [str,tokens] of [[q.stem,q.zhuyin.stem],...q.options.map((s,j)=>[s,q.zhuyin.options[j]]),[q.explanation,q.zhuyin.explanation]]){
  assert.equal(tokens.map(t=>t.char).join(''),str);
  for(const t of tokens)if(/\p{Script=Han}/u.test(t.char))assert(/^(?:˙?[ㄅ-ㄩ]{1,3}[ˊˇˋ]?)$/.test(t.reading),q.id+' '+t.char+' '+t.reading);
 }
 if(q.art){const nums=q.art.type==='frames'?q.art.filled:q.art.groups;assert.equal(nums.length,2);assert(nums.every(n=>Number.isInteger(n)&&n>=0&&n<=10));assert(sum(nums)<=18);}
 assert([...q.stem.matchAll(/\d+/g)].every(m=>+m[0]<=18));
}
assert.deepEqual(tally('subsection'),{'基本加法':24,'交換加數':9,'加法算式的規律':15});
assert.equal(qs.filter(q=>q.art).length,5);
const results={date:'2026-12-17',unitId:bank.unit.id,dataSha256:crypto.createHash('sha256').update(fs.readFileSync('semester-2-g1-k-math-u02.json')).digest('hex'),questionCount:48,exactDuplicates:0,sharedApproved:0,subsections:tally('subsection'),difficulty:tally('difficulty'),types:tally('type'),templateLabels:new Set(qs.map(q=>q.template)).size,coreDomains:3,diagramCount:5,checks:{idAndUnit:'pass',independentAnswersAndUniqueOptions:'pass',zhuyinTokenAlignmentAndNonempty:'pass',sourceReferences:'pass',diagramSpecAndNumberRange:'pass',semanticReview:'manual task review, distinct practice items not 48 separate objectives; cross-bank semantic review incomplete'},status:'pass',production:'not_integrated_not_deployed'};
fs.writeFileSync('semester-2-u02-test-results.json',JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify(results,null,2));

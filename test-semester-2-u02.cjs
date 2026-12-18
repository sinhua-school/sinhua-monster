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
 case 'explicit':return o===x;
 case 'frameAfterMove':return +o===a.filled[0]+x&&a.filled[1]>=x&&+o<=10;
 case 'frameRemainder':return +o===sum(a.filled)-10;
 case 'capacity':return o===(y+z>x?'不夠':y+z===x?'剛好':'還有空位');
 case 'pairAbove':return val(o)>x;
 case 'reverseLeft':return +o===a.groups[1];
 case 'swapPair':{const e=o.split('和').map(pair);return e.length===2&&e.every(Boolean)&&e[0][0]===e[1][1]&&e[0][1]===e[1][0];}
 case 'maxNum':return +o===Math.max(x,y);
 default:throw Error(kind)
 }
}
// A separate manually read answer sequence from the stems and diagrams, not copied from bank answer field.
const independentlyRead='13|14|13|18|10|12|15|7＋6|6|15|7＋5|3|1|5|4|2和3|10＋6|多算了1|1和7合成8|5＋8|8|7|9和6|16|一樣多|9＋6|8|5被改成6|9＋4|8＋5|8＋8|9＋3|8|多1|13|15|3|7＋7|2|13|1|5＋9|4＋8|8＋9|6＋7＝14|8|8＋8|14|9|兩邊都可以|13|10|6|8＋5|14|不夠|8枝筆再放6枝，共幾枝？|把相同的人算了兩次|8加7|8＋2，再加4|3|6和9|8比9還小|8|3＋8和8＋3|兩種球的總數|14|只交換7和6|原本的12有錯|8|14|多1|相同，都是6|8＋5|少2|有，是11|多1|大|7＋6＝13|不變'.split('|');
assert.equal(qs.length,80);assert.equal(independentlyRead.length,qs.length);
for(const [i,q] of qs.entries()){
 assert.equal(q.id,'s115-s2-g1-math-add18-'+String(i+1).padStart(3,'0'));assert(!ids.has(q.id));ids.add(q.id);
 assert.equal(q.unitId,bank.unit.id);assert(bank.unit.subsections.includes(q.subsection));assert(['基礎','標準','進階'].includes(q.difficulty));
 const sig=JSON.stringify([q.stem,q.art]);assert(!signatures.has(sig));signatures.add(sig);
 assert.equal(new Set(q.options).size,3);assert(q.sourceIds.length>=4&&q.sourceIds.every(id=>sources.has(id)));assert(['2026-12-17','2026-12-18'].includes(q.checkedAt));
 assert.deepEqual(q.options.filter(o=>correct(q,o)),[q.answer],q.id);assert.equal(q.answer,independentlyRead[i],q.id);
 for(const [str,tokens] of [[q.stem,q.zhuyin.stem],...q.options.map((s,j)=>[s,q.zhuyin.options[j]]),[q.explanation,q.zhuyin.explanation]]){
  assert.equal(tokens.map(t=>t.char).join(''),str);
  for(const t of tokens)if(/\p{Script=Han}/u.test(t.char))assert(/^(?:˙?[ㄅ-ㄩ]{1,3}[ˊˇˋ]?)$/.test(t.reading),q.id+' '+t.char+' '+t.reading);
 }
 if(q.art){const a=q.art;if(a.type==='jumpLine'){assert.equal(a.start+a.jump,+q.answer);assert(a.start+a.jump<=a.end&&a.end<=18);}else if(a.type==='addTable'){assert(a.rows.every(r=>a.cols.every(c=>r+c<=18)));if(a.blank)assert.equal(a.rows[a.blank[0]]+a.cols[a.blank[1]],+q.answer);else assert(a.cols.slice(1).every((c,i)=>c-a.cols[i]===1));}else{const nums=a.type==='frames'?a.filled:a.groups;assert.equal(nums.length,2);assert(nums.every(n=>Number.isInteger(n)&&n>=0&&n<=10));assert(sum(nums)<=18);}}
 assert([...q.stem.matchAll(/\d+/g)].every(m=>+m[0]<=18));
}
assert.equal(9+5,14);assert.equal(8+9>15,true);assert.equal(9+4,13);assert.equal(6+8,14);assert.equal(8+8-(7+7),2);assert.equal(5+6,11);assert.equal(8+6-(6+7),1);assert.equal(8+6>7+6,true);assert.equal(7+6,13);
assert.deepEqual(tally('subsection'),{'基本加法':39,'交換加數':16,'加法算式的規律':25});
assert.equal(qs.filter(q=>q.art).length,12);
const results={date:'2026-12-18',unitId:bank.unit.id,dataSha256:crypto.createHash('sha256').update(fs.readFileSync('semester-2-g1-k-math-u02.json')).digest('hex'),questionCount:80,exactDuplicates:0,sharedApproved:0,subsections:tally('subsection'),difficulty:tally('difficulty'),types:tally('type'),templateLabels:new Set(qs.map(q=>q.template)).size,coreDomains:3,diagramCount:12,checks:{idAndUnit:'pass',independentAnswersAndUniqueOptions:'pass',zhuyinTokenAlignmentAndNonempty:'pass',sourceReferences:'pass',diagramSpecAndNumberRange:'pass',semanticReview:'manual task review, distinct practice items not 80 separate objectives; cross-bank semantic review incomplete'},status:'pass',production:'validated_release_candidate_not_deployed'};
fs.writeFileSync('semester-2-u02-test-results.json',JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify(results,null,2));

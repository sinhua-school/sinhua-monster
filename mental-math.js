'use strict';
// Independent quick-practice banks. Existing curriculum banks are unchanged.
const MentalMath=(()=>{
 const names=['一年級','二年級','三年級','四年級','五年級','六年級'];
 const descriptions=['20 以內加減','100 以內加減、九九乘法','乘除法、整十整百','四則順序、湊整快算','小數、擴約分、分數加減','分數小數、百分率、比值'];
 const pools={};
 const fmt=n=>String(Math.round(n*100)/100);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const frac=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):`${n/g}/${d/g}`;};
 function add(g,text,value,wrong,hint){
  const key=`g${g}mental`,answer=String(value);
  const options=[answer,...new Set(wrong.map(String).filter(x=>x!==answer))].slice(0,3);
  if(options.length!==3)throw Error('心算選項不足 '+text);
  pools[key].push({advanced:true,id:key+'|'+text,text:text+'＝？',prompt:'心算一下，選出答案',value:answer,options,hint});
 }
 for(let g=1;g<=6;g++){pools[`g${g}mental`]=[];ChapterMath.labels[`g${g}mental`]=names[g-1]+'・心算挑戰';}
 for(let a=1;a<=19;a++)for(let b=1;b<=Math.min(9,20-a);b++){
  add(1,`${a}＋${b}`,a+b,[a+b+1,a+b-1],`先從 ${a} 往上數 ${b}，也可以先湊整十。`);
  add(1,`${a+b}－${b}`,a,[a+1,a-1],`${a}＋${b}＝${a+b}，所以答案是 ${a}。`);
 }
 for(let a=10;a<=80;a+=10)for(let b=1;b<=9;b++){
  add(2,`${a}＋${b}`,a+b,[a+b+10,a+b-1],'先看整十，再加上個位數。');
  add(2,`${a+b}－${b}`,a,[a+1,a-1],'個位數減完，留下整十。');
 }
 for(let a=2;a<=9;a++)for(let b=2;b<=9;b++){
  add(2,`${a}×${b}`,a*b,[a*b+a,a*b-1],`${a} 的 ${b} 倍是 ${a*b}。`);
  add(3,`${a*b}÷${a}`,b,[b+1,b-1],`想想 ${a}×幾＝${a*b}。`);
  add(3,`${a*10}×${b}`,a*b*10,[(a*b+1)*10,a*b],`先算 ${a}×${b}，再乘 10。`);
  add(3,`${a*b*100}÷${a}`,b*100,[(b+1)*100,b*10],`先算 ${a*b}÷${a}，再乘 100。`);
  add(4,`${a}＋${b}×2`,a+b*2,[(a+b)*2,a+b],`先乘後加，先算 ${b}×2。`);
  add(4,`${a*10-1}＋${b+1}`,a*10+b,[a*10+b-1,a*10+b+1],'把後面的 1 移到前面，先湊整十。');
  add(5,`${fmt(a/10)}＋${fmt(b/10)}`,fmt((a+b)/10),[fmt((a+b+1)/10),fmt((a+b-1)/10)],'十分位相加，滿十個十分之一就是 1。');
  add(6,`${fmt(a/10)}×${b}`,fmt(a*b/10),[fmt((a*b+1)/10),fmt((a*b-1)/10)],'先按整數乘法算，再確認小數點位置。');
  add(6,`${a*b}：${a} 的比值`,b,[b+1,b-1],`前項除以後項：${a*b}÷${a}。`);
 }
 for(const d of [3,4,5,6,8])for(let n=1;n<d;n++){
  add(5,`${n}/${d}＋1/${d}`,frac(n+1,d),[frac(n,d),frac(n+2,d)],'分母不變，分子相加。');
  add(5,`${n+1}/${d}－1/${d}`,frac(n,d),[frac(n+1,d),frac(n+2,d)],'分母不變，分子相減。');
  add(5,`${n}/${d}＝□/${d*2}`,n*2,[n,n*2+1],'分母乘 2，分子也乘 2。');
  add(5,`${n*2}/${d*2} 約成最簡分數`,frac(n,d),[frac(n+1,d),frac(n,d+1)],'分子分母同除以公因數，直到不能再約。');
  add(6,`${n}/${d}×${d}`,n,[n+1,n-1],'分母與相乘的整數相同，可以約掉。');
 }
 for(const p of [10,20,25,50,75])for(const n of [20,40,60,80,100]){
  const v=n*p/100;add(6,`${n} 的 ${p}%`,v,[v+1,v+5],`${p}% 就是 ${p}/100；${n}×${p}/100＝${v}。`);
 }
 for(const [key,rows]of Object.entries(pools))ChapterMath.pools[key]=rows;
 const original=ChapterMath.makeDeck;
 ChapterMath.makeDeck=(key,last)=>pools[key]?Practice.balanced([[pools[key]]],last):original(key,last);
 return {names,descriptions,pools};
})();

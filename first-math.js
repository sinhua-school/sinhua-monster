'use strict';
const FirstMath=(()=>{
 const labels={g1ten:'湊十',g1parts:'數的分與合',g1compare:'比大小',g1sequence:'前後數與缺數',g1blank:'加減填空'};
 const pools=ChapterMath.pools;
 for(const key of Object.keys(labels))pools[key]=[];
 function add(key,text,prompt,value,hint){
  const wrong=StarMath.shuffle([value-2,value-1,value+1,value+2].filter(n=>n>=0&&n<=20));
  pools[key].push({advanced:true,id:key+'|'+text+'|'+prompt,text,prompt,value:String(value),options:[value,...wrong.slice(0,2)].map(String),hint});
 }
 for(let n=0;n<=10;n++)add('g1ten',`${n} ＋ □ ＝ 10`,'□ 是多少？',10-n,`${n} 加 ${10-n} 是 10。`);
 for(let total=2;total<=10;total++)for(let a=1;a<total;a++)add('g1parts',`${total} 分成 ${a} 和 □`,'□ 是多少？',total-a,`${a} 和 ${total-a} 合起來是 ${total}。`);
 for(let a=0;a<10;a++)for(let b=a+1;b<=10;b++)for(const larger of [true,false]){
  const q={advanced:true,id:`g1compare|${a}|${b}|${larger}`,text:`${a}　和　${b}`,prompt:larger?'哪個比較大？':'哪個比較小？',value:String(larger?b:a),options:[String(a),String(b)],hint:`${b} 比 ${a} 大，${a} 比 ${b} 小。`};pools.g1compare.push(q);
 }
 for(let n=1;n<20;n++){
  add('g1sequence',`${n} 的後一個數`,'選出答案',n+1,`從 ${n} 再往後數一個，是 ${n+1}。`);
  add('g1sequence',`${n} 的前一個數`,'選出答案',n-1,`比 ${n} 少 1，是 ${n-1}。`);
  add('g1sequence',`${n-1}、□、${n+1}`,'中間缺哪個數？',n,`按順序數：${n-1}、${n}、${n+1}。`);
 }
 for(let total=1;total<=10;total++)for(let a=0;a<=total;a++){
  add('g1blank',`□ ＋ ${a} ＝ ${total}`,'□ 是多少？',total-a,`${total-a} 加 ${a} 是 ${total}。`);
  add('g1blank',`${total} − □ ＝ ${a}`,'□ 是多少？',total-a,`${total} 減 ${total-a} 是 ${a}。`);
 }
 Object.assign(ChapterMath.labels,labels);
 const original=ChapterMath.makeDeck;
 ChapterMath.makeDeck=(mode,last)=>labels[mode]?Practice.balanced([[pools[mode]]],last):original(mode,last);
 return {labels,pools};
})();

'use strict';
// Additional topics only. Existing fixed bins and scoring remain untouched.
(()=>{
 const value=s=>s.includes('/')?Number(s.split('/')[0])/Number(s.split('/')[1]):Number(s);
 const limits=[10,50,100,15,1,1];
 for(let g=1;g<=6;g++){
  const limit=limits[g-1],bins=[`小於 ${limit}`,`等於 ${limit}`,`大於 ${limit}`],rows=[];
  const groups=[[],[],[]];for(const q of MentalMath.pools[`g${g}mental`]){const n=value(q.value);if(!Number.isFinite(n))continue;const bin=n<limit?0:n===limit?1:2;groups[bin].push({text:q.text,bin,hint:`答案是 ${q.value}，${bins[bin]}。`});}
  for(const group of groups)rows.push(...group.slice(0,6));
  SortingTopics[`sort-mental-g${g}`]={title:`${MentalMath.names[g-1]}心算分類`,subject:'數學',grades:[g],warehouse:'math',level:g<=2?1:g<=4?2:3,bins,rule:`先心算，再把答案和 ${limit} 比大小。`,rows};
 }
 const groups=[
  ['沿扇形彎曲的邊貼線','只量半圓的彎曲部分','只量四分之一圓的弧','量圓形跑道的一半路線','只量扇形的弧形邊','沿四分之三圓的弧走'],
  ['沿扇形外圍圍一圈繩子','量半圓外圍，包含直線邊','替四分之一圓的所有邊貼邊條','量拼合圖形外圍一圈','沿挖空後圖形的所有邊走一圈','求扇形弧長加兩條半徑'],
  ['求扇形有色區域有多大','量半圓地毯覆蓋的大小','求四分之一圓的塗色範圍','求兩塊扇形合起來的區域大小','求正方形挖去扇形剩下的區域','求扇形紙片的表面大小']
 ];
 SortingTopics['sort-circle-goal']={title:'扇形・該求什麼',subject:'數學',grades:[6],warehouse:'math',level:3,bins:['弧長','周長','面積'],rule:'看任務要量哪裡，選弧長、周長或面積。',rows:groups.flatMap((a,bin)=>a.map(text=>({text,bin,hint:['只量彎曲的弧線，是弧長。','包含外圍全部邊界，是周長。','量區域大小，是面積。'][bin]})))};
})();

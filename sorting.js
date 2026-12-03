'use strict';
const Sorting = (() => {
 const topics=SortingTopics;
 const labels=Object.fromEntries(Object.entries(topics).map(([k,t])=>[k,'分貨站・'+t.title]));
 const el=id=>document.getElementById(id);
 const readings={'手':'ㄕㄡˇ','拍':'ㄆㄞ','拉':'ㄌㄚ','找':'ㄓㄠˇ','打':'ㄉㄚˇ','抱':'ㄅㄠˋ','推':'ㄊㄨㄟ','口':'ㄎㄡˇ','右':'ㄧㄡˋ','和':'ㄏㄜˊ','同':'ㄊㄨㄥˊ','向':'ㄒㄧㄤˋ','吃':'ㄔ','叫':'ㄐㄧㄠˋ','人':'ㄖㄣˊ','你':'ㄋㄧˇ','他':'ㄊㄚ','們':'ㄇㄣ˙','個':'ㄍㄜˋ','什':'ㄕㄣˊ','住':'ㄓㄨˋ'};
 const available=grade=>Object.entries(topics).filter(([,t])=>t.grades.includes(Number(grade.slice(1))));
 function resolve(key,grade){return available(grade).some(([k])=>k===key)?key:available(grade)[0][0];}
 function deck(key,last){const t=topics[key];return Practice.order(t.rows.map((r,i)=>({id:key+'-v1-'+i,sorting:true,topic:key,advanced:true,text:r.text,value:t.bins[Number(r.bin)],options:[...t.bins],prompt:t.rule,hint:r.hint,explanation:r.hint})),last);}
 function sync(key){
  const on=world==='sorting';document.body.classList.toggle('sortingMode',on);el('sortingMenu').hidden=!on;
  if(!on)return;
  const t=topics[key],grade=el('gradeSelect').value;
  for(const id of ['upperMenu','firstGradeSubjects','idiomMenu'])el(id).hidden=true;
  el('rangeButton').parentElement.hidden=true;el('rangeButton').disabled=true;
  el('sortingTopic').replaceChildren(...available(grade).map(([k,v])=>new Option(v.subject+'｜'+v.title,k)));
  el('sortingTopic').value=key;el('sortingTopic').disabled=phase==='playing';
  el('sortingRule').textContent='本局規則：'+t.rule;
  const example=t.rows[0];el('sortingExample').textContent='示範：「'+example.text+'」放進「'+t.bins[Number(example.bin)]+'」。';
  el('courseNotice').textContent='共用觀念練習，非各版本指定課次。每局只用一種分類規則，箱子位置固定。';
  el('lessonSummary').textContent=t.subject+'・'+t.title+'・'+t.rows.length+' 張貨物卡';
  el('scope').textContent=t.subject+'・'+t.title;
 }
 function render(q){
  el('equation').classList.toggle('sortQuestion',!!q.sorting);
  el('sortStatus').hidden=!q.sorting;el('choices').classList.toggle('sortBins',!!q.sorting);
  if(!q.sorting){el('choices').setAttribute('aria-label','答案選項');return;}
  let ticket=el('sortTicket');
  if(!ticket){el('equation').innerHTML='<span class="sortCargoTag">待分貨物</span><div class="sortBelt"><div id="sortTicket" class="sortTicket"></div></div>';ticket=el('sortTicket');}
  ticket.classList.remove('sorted');ticket.removeAttribute('data-bin');
  if(q.topic==='sort-radical')ticket.innerHTML=WordZhuyin.glyphHTML(q.text,readings[q.text]);
  else ticket.innerHTML=ChapterMath.html(q.text);
  ticket.classList.toggle('sortSingle',q.text.length<=2);
  el('equation').setAttribute('aria-label',q.text+'。'+q.prompt);
  el('choices').setAttribute('aria-label','分類箱，位置固定');
  // Keep destination locations stable, including error review.
  const bins=topics[q.topic].bins;
  const buttons=[...el('choices').children];
  buttons.sort((a,b)=>bins.indexOf(a.getAttribute('aria-label'))-bins.indexOf(b.getAttribute('aria-label')));
  el('choices').replaceChildren(...buttons);el('choices').style.setProperty('--sort-bins',bins.length);
  buttons.forEach((b,i)=>{b.dataset.bin=i;b.setAttribute('aria-label',bins[i]);if(q.topic==='sort-radical')b.innerHTML=WordZhuyin.glyphHTML(bins[i][0],readings[bins[i][0]])+WordZhuyin.glyphHTML('部','ㄅㄨˋ');});
  status();
 }
 function status(){
  el('sortStatus').textContent='首次答對 '+independent+' 件　｜　提示／訂正完成 '+(completed-independent)+' 件';
 }
 function drawScene(){
  const scene=el('worldScene');scene.className='sortScene';scene.setAttribute('aria-label','薪樺配送站，已配送 '+completed+' 件');
  if(!scene.querySelector('.deliveryTruck')){
   scene.innerHTML='<div class="sortDepotTitle">薪樺配送站</div><div class="deliveryTruck"><div class="truckLoad"></div><div class="truckCab"><span class="familyPortrait sortDriver"></span></div><i class="truckWheel wheelOne"></i><i class="truckWheel wheelTwo"></i></div><strong class="sortTruckLevel"></strong><p class="sortTruckNote"></p>';
   const source=el('heroPortrait');if(source)scene.querySelector('.sortDriver').style.cssText=source.style.cssText;
  }
  const tier=Math.min(3,Math.floor(bestCombo/3));scene.dataset.tier=tier;
  scene.querySelector('.truckLoad').replaceChildren(...Array.from({length:Math.min(10,completed===0?0:(completed-1)%10+1)},()=>{const box=document.createElement('span');box.textContent='✓';return box;}));
  scene.querySelector('.sortTruckLevel').textContent=['配送小卡車','星星配送車','閃亮配送車','超級配送車'][tier];
  scene.querySelector('.sortTruckNote').textContent=completed+' 件完成配送'+(completed?'・第 '+Math.ceil(completed/10)+' 車':'');
  el('stage').textContent='把貨物送對地方';el('beastName').textContent='怪獸分貨站';el('hpLabel').textContent=completed+' 件';el('defeated').textContent=completed;
 }
 function complete(q,button){
  button.classList.add('correct');el('sortTicket').classList.add('sorted');
  const reduced=document.body.classList.contains('reducedEffects')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced&&el('sortTicket').animate){
   const a=el('sortTicket').getBoundingClientRect(),b=button.getBoundingClientRect();
   el('sortTicket').animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(b.x+b.width/2-a.x-a.width/2)+'px,'+(b.y-a.y)+'px) scale(.4)',opacity:0}],{duration:240});
  }
  lastCorrection=usedHelp?correctionText(q):lastCorrection;
  feedback(usedHelp?'訂正完成：'+q.value+'。':combo%3===0?'三連擊！貨物順利送達！':'送對了！'+combo+' 連擊','good');
  status();
  // A brief visible delivery prevents the same tap from answering the next cargo.
  if(target)readingPauseStart=performance.now();
  advanceAt=Date.now()+(usedHelp?1100:280);
 }
 return {topics,labels,available,resolve,deck,sync,render,status,drawScene,complete};
})();

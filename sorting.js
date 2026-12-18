'use strict';
const Sorting = (() => {
 const topics=SortingTopics;
 const labels=Object.fromEntries(Object.entries(topics).map(([k,t])=>[k,'分貨站・'+t.title]));
 const el=id=>document.getElementById(id);
 const readings={'手':'ㄕㄡˇ','拍':'ㄆㄞ','拉':'ㄌㄚ','找':'ㄓㄠˇ','打':'ㄉㄚˇ','抱':'ㄅㄠˋ','推':'ㄊㄨㄟ','口':'ㄎㄡˇ','右':'ㄧㄡˋ','和':'ㄏㄜˊ','同':'ㄊㄨㄥˊ','向':'ㄒㄧㄤˋ','吃':'ㄔ','叫':'ㄐㄧㄠˋ','人':'ㄖㄣˊ','你':'ㄋㄧˇ','他':'ㄊㄚ','們':'ㄇㄣ˙','個':'ㄍㄜˋ','什':'ㄕㄣˊ','住':'ㄓㄨˋ'};
 const levelNames={1:'入門',2:'標準',3:'進階'};
 const paceTimes={slow:1200,normal:700,fast:300};
 let tutorialDone=false;
 const practice=()=>typeof world!=='undefined'&&world==='sorting'&&['practice','practice20'].includes(el('sortingPlay').value);
 const record=()=>({sortRules:2,sortPace:el('sortingPace')?.value||'slow',sortPractice:practice()});
 const available=(grade,warehouse,level)=>Object.entries(topics).filter(([,t])=>(!warehouse||t.warehouse===warehouse)&&(!level||t.level===Number(level)));
 function selection(){return available('',el('sortingWarehouse')?.value||'life',el('sortingLevel')?.value||1);}
 function resolve(key,grade){const list=selection();return list.some(([k])=>k===key)?key:(list[0]?.[0]||'sort-life-picture');}
 function adopt(key){const t=topics[key];if(!t)return;el('sortingWarehouse').value=t.warehouse;el('sortingLevel').value=t.level;}
 function configure(){tutorialDone=false;if(practice())target=el('sortingPlay').value==='practice20'?20:10;else{target=0;duration=Number(el('sortingPlay').value)||60;}}
 function deck(key,last){const t=topics[key];return Practice.order(t.rows.map((r,i)=>({id:key+'-v2-'+i,sorting:true,topic:key,advanced:true,text:r.text,value:t.bins[Number(r.bin)],options:[...t.bins],prompt:t.rule,hint:r.hint,explanation:r.hint,icon:r.icon,ruby:r.ruby,dots:r.dots})),last);}
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function cargoHTML(q){
  if(q.dots)return '<span class="sortDots" aria-hidden="true">'+Array.from({length:q.dots},()=>'<i></i>').join('')+'</span><span class="sr-only">'+escape(q.text)+'</span>';
  if(q.topic==='sort-radical')return WordZhuyin.glyphHTML(q.text,readings[q.text]);
  return (q.icon?'<span class="sortCargoIcon" aria-hidden="true">'+escape(q.icon)+'</span>':'')+'<span class="sortCargoWord">'+ChapterMath.html(q.text)+(q.ruby?'<small class="sortRuby">'+escape(q.ruby)+'</small>':'')+'</span>';
 }
 function binHTML(t,i){return (t.binIcons?'<span class="sortBinIcon" aria-hidden="true">'+t.binIcons[i]+'</span>':'')+'<span>'+escape(t.bins[i])+(t.binRuby?'<small class="sortRuby">'+escape(t.binRuby[i])+'</small>':'')+'</span>';}
 function sync(key){
  const on=world==='sorting';document.body.classList.toggle('sortingMode',on);el('sortingMenu').hidden=!on;
  el('raceType').parentElement.hidden=on;el('modeButton').hidden=on;el('rankButton').hidden=on&&practice();
  const gradeLabel=document.querySelector('label[for="gradeSelect"]');if(gradeLabel)gradeLabel.textContent=on?'年級參考（不限制難度）':'練習年級';
  if(!on)return;
  const t=topics[key];
  for(const id of ['upperMenu','firstGradeSubjects','idiomMenu'])el(id).hidden=true;
  el('rangeButton').parentElement.hidden=true;el('rangeButton').disabled=true;
  const wh=el('sortingWarehouse').value;
  for(const option of el('sortingLevel').options)option.disabled=!available('',wh,option.value).length;
  el('sortingTopic').replaceChildren(...selection().map(([k,v])=>new Option(v.title,k)));
  el('sortingTopic').value=key;
  for(const id of ['sortingTopic','sortingWarehouse','sortingLevel','sortingPlay','sortingPace'])el(id).disabled=phase==='playing';
  el('sortingRule').textContent='本局規則：'+t.rule;
  const example=t.rows[0];el('sortingExample').textContent='例如：「'+example.text+'」放進「'+t.bins[Number(example.bin)]+'」。';
  el('courseNotice').textContent='年級為建議，可自由選難度。灰色選項表示尚無主題。';
  el('lessonSummary').textContent=t.subject+'倉・'+levelNames[t.level]+'・'+t.title+'・'+t.rows.length+' 張貨物卡';
  el('scope').textContent=t.subject+'倉・'+levelNames[t.level]+'・'+t.title;
  el('introNote').textContent='看貨物，點分類箱；送對就裝車，三連擊讓配送車升級。';
  el('modeName').textContent=labels[key]+'・'+(practice()?'不計時練習':duration+' 秒');
  if(phase==='ready')feedback(practice()?'先練 3 件，再慢慢完成 '+target+' 件。':'先練 3 件，正式挑戰才開始倒數。');
 }
 function beforeStart(callback){
  if(tutorialDone||reviewMode)return true;
  const t=topics[mode],samples=t.rows.filter((r,i,a)=>a.findIndex(x=>Number(x.bin)===Number(r.bin))===i);
  while(samples.length<3)samples.push(t.rows[samples.length]);
  let step=0;
  function paint(){
   modal('sorting-demo','先練 3 件・不計分','star');
   const root=el('dialogBody'),note=document.createElement('p');note.textContent='第 '+(step+1)+'／3 件：'+t.rule;root.append(note);
   const card=document.createElement('div');card.className='sortTicket sortDemo';card.innerHTML=cargoHTML({...samples[step],topic:mode});root.append(card);
   const msg=document.createElement('p');msg.className='sortDemoFeedback';msg.setAttribute('role','status');msg.textContent='點一個分類箱。';
   const boxes=document.createElement('div');boxes.className='sortDemoBins';
   t.bins.forEach((name,i)=>{const button=document.createElement('button');button.innerHTML=binHTML(t,i);button.setAttribute('aria-label',name);button.onclick=()=>{
    if(i!==Number(samples[step].bin)){msg.textContent=samples[step].hint+' 再試一次。';return;}
    for(const b of boxes.children)b.disabled=true;
    msg.textContent='送對了！'+samples[step].hint;
    mainAction(step===2?'開始送貨':'下一件示範',()=>{step++;if(step===3){tutorialDone=true;el('dialog').close();callback();}else paint();});
   };boxes.append(button);});root.append(boxes,msg);
  }
  paint();return false;
 }
 function render(q){
  el('equation').classList.toggle('sortQuestion',!!q.sorting);
  el('sortStatus').hidden=!q.sorting;el('choices').classList.toggle('sortBins',!!q.sorting);
  if(!q.sorting){el('choices').setAttribute('aria-label','答案選項');return;}
  let ticket=el('sortTicket');
  if(!ticket){el('equation').innerHTML='<span class="sortCargoTag">待分貨物</span><div class="sortBelt"><div id="sortTicket" class="sortTicket"></div></div>';ticket=el('sortTicket');}
  ticket.getAnimations?.().forEach(a=>a.cancel());
  ticket.classList.remove('sorted');ticket.removeAttribute('data-bin');
  ticket.innerHTML=cargoHTML(q);
  ticket.classList.toggle('sortSingle',!q.icon&&!q.dots&&q.text.length<=2);
  el('equation').setAttribute('aria-label',q.text+'。'+q.prompt);
  el('choices').setAttribute('aria-label','分類箱，位置固定');
  // Keep destination locations stable, including error review.
  const bins=topics[q.topic].bins;
  const buttons=[...el('choices').children];
  buttons.sort((a,b)=>bins.indexOf(a.getAttribute('aria-label'))-bins.indexOf(b.getAttribute('aria-label')));
  el('choices').replaceChildren(...buttons);el('choices').style.setProperty('--sort-bins',bins.length);
  buttons.forEach((b,i)=>{b.dataset.bin=i;b.setAttribute('aria-label',bins[i]);if(topics[q.topic].binIcons||topics[q.topic].binRuby)b.innerHTML=binHTML(topics[q.topic],i);else if(q.topic==='sort-radical')b.innerHTML=WordZhuyin.glyphHTML(bins[i][0],readings[bins[i][0]])+WordZhuyin.glyphHTML('部','ㄅㄨˋ');});
  for(const b of buttons){if(b.querySelector('.sortBinLabel'))continue;const label=document.createElement('span');label.className='sortBinLabel';label.append(...b.childNodes);b.append(label);}
  status();
 }
 function status(){
  el('sortStatus').textContent='首次答對 '+independent+' 件　｜　提示／訂正完成 '+(completed-independent)+' 件';
 }
 function drawScene(){
  const scene=el('worldScene');scene.className='sortScene';scene.setAttribute('aria-label','薪樺配送站，已配送 '+completed+' 件');
  if(!scene.querySelector('.deliveryTruck')){
   scene.innerHTML='<div class="sortDepotTitle">薪樺配送站</div><div class="sortDepotStage"><img class="sortWarehouseArt" src="sorting-warehouse-v1.webp" alt="" aria-hidden="true"><div class="deliveryTruck"><img class="sortTruckArt" src="sorting-truck-v1.webp" alt="" aria-hidden="true"><div class="truckLoad" aria-hidden="true"></div><span class="familyPortrait sortDriver" aria-hidden="true"></span></div></div><strong class="sortTruckLevel"></strong><p class="sortTruckNote"></p>';
  }
  Family.paintPortrait(scene.querySelector('.sortDriver'));
  const tier=Math.min(3,Math.floor(bestCombo/3));scene.dataset.tier=tier;
  // Repaint and animate only a newly completed cargo, never on the render tick.
  if(scene.dataset.delivered!==String(completed)){
   const previous=Number(scene.dataset.delivered||0);scene.dataset.delivered=completed;
   const load=scene.querySelector('.truckLoad'),truck=scene.querySelector('.deliveryTruck');
   load.replaceChildren(...Array.from({length:Math.min(10,completed===0?0:(completed-1)%10+1)},()=>{const box=document.createElement('span');box.textContent='✓';return box;}));
   truck.getAnimations?.().forEach(a=>a.cancel());
   if(completed>previous&&!document.body.classList.contains('reducedEffects')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&truck.animate){
    truck.animate([{transform:'translateX(0)'},{transform:'translateX(18%)',offset:.55},{transform:'translateX(0)'}],{duration:260,easing:'ease-in-out'});
    load.lastElementChild?.animate([{transform:'translateY(-18px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:180,easing:'ease-out'});
   }
  }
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
  if(!reduced&&button.animate)button.animate([{filter:'brightness(1)'},{filter:'brightness(1.12)',offset:.5},{filter:'brightness(1)'}],{duration:240});
  lastCorrection=usedHelp?correctionText(q):lastCorrection;
  feedback(usedHelp?'訂正完成：'+q.value+'。':combo%3===0?'三連擊！貨物順利送達！':'送對了！'+combo+' 連擊','good');
  status();
  // A brief visible delivery prevents the same tap from answering the next cargo.
  if(target)readingPauseStart=performance.now();
  advanceAt=Date.now()+(usedHelp?Math.max(1400,paceTimes[el('sortingPace').value]):paceTimes[el('sortingPace').value]);
 }
 return {topics,labels,available,resolve,adopt,configure,practice,record,beforeStart,deck,sync,render,status,drawScene,complete,cargoHTML,binHTML};
})();

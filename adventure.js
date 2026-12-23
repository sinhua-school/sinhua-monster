"use strict";
// Pure award rules: completed questions are not the same as independent correct answers.
function adventureTitle(stats){
 const completed=Math.max(0,Number(stats.completed)||0);
 const independent=Math.min(completed,Math.max(0,Number(stats.independent)||0));
 const combo=Math.min(independent,Math.max(0,Number(stats.bestCombo)||0));
 const mistakes=Math.max(0,Number(stats.mistakes)||0);
 const rate=completed?independent/completed:0;
 const goal=Math.max(5,stats.target||Math.ceil((stats.duration||60)/6));
 const perfect=completed>=5&&independent===completed&&mistakes===0;
 let tier=completed?1:0;
 if(independent>=3&&rate>=.6)tier=2;
 if(independent>=5&&rate>=.8&&combo>=3)tier=3;
 if(independent>=5&&rate>=.95&&combo>=5)tier=4;
 if(perfect&&combo>=5)tier=5;
 if(perfect&&completed>=goal&&combo>=Math.min(goal,10))tier=6;
 const titles={
  sorting:["配送小學徒","分貨小幫手","分類小能手","分貨高手","配送達人","細心配送員","分類大師"],
  idiom:['妙語小學徒','看圖小幫手','妙語小能手','猜圖高手','妙語達人','超級妙語王','妙語大師'],
  monster:['練習小勇士','挑戰小勇士','答題小能手','連擊高手','挑戰達人','細心勇者','闖關大師'],
  tower:['練習小工匠','積木小幫手','堆高小能手','蓋塔高手','積木建築師','細心建築師','積木大師'],
  photo:['偵探實習生','尋寶小偵探','找圖小能手','觀察高手','照片偵探','細心偵探','圖像大師'],
  proof:['練習小老師','紅筆小幫手','找錯小能手','改錯高手','校對達人','細心小老師','校對大師']
 };
 const declarations=['先看清楚題目，再試一次。','完成練習，記住這次學會的內容。','已能自己答對多道題目，繼續練習。','多次連續答對，觀念更熟練了。','大部分題目能一次答對，繼續保持細心。','這一局每題都自己一次答對。','完成本局目標，每題都自己一次答對！'];
 return {tier,rank:['暖身中','1 星','2 星','3 星','4 星','5 星','6 星'][tier],title:(titles[stats.world]||titles.monster)[tier],declaration:declarations[tier],rate,goal,
  reason:'自己一次答對 '+independent+'／'+completed+' 題・最高連擊 '+combo+'・答錯 '+mistakes+' 次',
  rule:'最高階：完成至少 '+goal+' 題，每題不看提示、一次答對，零答錯，最高連擊達 '+Math.min(goal,10)+'。'+(stats.target?'':'限時局每 6 秒設定 1 題門檻，至少 5 題。')+' 稱號只代表本局冒險表現，不影響排行榜。'};
}
window.Adventure=(()=>{
 const el=id=>document.getElementById(id);
 el("launchGame").onclick=()=>{if(phase!=="ready")newRound(mode);start();};
 const cards=[...document.querySelectorAll('[data-adventure]')];
 function sync(){for(const card of cards){const selected=card.dataset.adventure===el('world').value;card.setAttribute('aria-pressed',String(selected));card.querySelector('.gateStatus').textContent=selected?'已選擇':'選擇冒險';}}
 for(const card of cards)card.onclick=()=>{if(el('world').disabled)return;el('world').value=card.dataset.adventure;el('world').dispatchEvent(new Event('change',{bubbles:true}));sync();showStep('setup');};
 el('world').addEventListener('change',sync);sync();
 el('world').parentElement.classList.add('legacyWorldSelect');
 function showStep(step,focus=true){
  if(window.HomeFlow)return HomeFlow.show(step==='setup'?'launch':'home');
  const setup=step==='setup';el('adventureHub').hidden=setup;el('setupScreen').hidden=!setup;
  el('gameStep').toggleAttribute('aria-current',!setup);el('setupStep').toggleAttribute('aria-current',setup);
  (setup?el('setupStep'):el('gameStep')).setAttribute('aria-current','step');
  el('selectedGameLabel').textContent='已選遊戲：'+worlds[world][0];
  if(focus){window.scrollTo(0,0);(setup?el('setupTitle'):document.querySelector('[data-adventure][aria-pressed=true]'))?.focus({preventScroll:true});}
 }
 el('backToGames').onclick=()=>showStep('games');
 showStep('games',false);

 function hit(critical,knockedOut,combo){
  const arena=el('arena');let fx=el('attackSpark');
  if(!fx){fx=document.createElement('span');fx.id='attackSpark';fx.setAttribute('aria-hidden','true');arena.append(fx);}
  fx.textContent=combo>=5&&combo%5===0?'✦ ✦ ✦':critical?'✦ ✦':'✦';
  if(document.body.classList.contains('reducedEffects')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(const a of fx.getAnimations())a.cancel();
  fx.animate([{opacity:0,transform:'translate(-65px,20px) scale(.5)'},{opacity:1,offset:.5,transform:'translate(30px,-10px) scale(1.2)'},{opacity:0,transform:'translate(75px,0) scale(.7)'}],{duration:critical?450:300});
  const enemy=arena.querySelector('.beastImage');
  for(const a of enemy.getAnimations())a.cancel();
  enemy.animate(knockedOut?[{transform:'scale(.85)',opacity:.5},{transform:'scale(1)',opacity:1}]:[{transform:'translateX(0)'},{transform:'translateX(9px)',offset:.3},{transform:'translateX(-4px)',offset:.65},{transform:'translateX(0)'}],{duration:300});
 }
 let lastFeedbackCombo=0;
 function feedbackCombo(value){
  const bar=el('comboBar'),changed=value!==lastFeedbackCombo;
  lastFeedbackCombo=value;
  if(!changed)return;
  bar.classList.remove('comboCelebrating');
  if(value<3||value%3!==0||document.body.classList.contains('reducedEffects')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  // A brief highlight stays inside the existing status bar; no overlay or delay.
  void bar.offsetWidth;
  bar.classList.add('comboCelebrating');
 }
 function results(stats){
  const body=el('dialogBody');const details=document.createElement('details');details.className='resultDetails';
  const summary=document.createElement('summary');summary.textContent='學習紀錄與錯題';details.append(summary);
  const children=[...body.children];const again=children.find(n=>n.tagName==='BUTTON'&&n.textContent==='再挑戰一次');
  children.forEach(n=>{if(n!==again)details.append(n);});
  const hero=document.createElement('div');hero.className='resultHero';
  const portrait=el('heroPortrait').cloneNode(true);portrait.removeAttribute('id');hero.append(portrait);
  const award=adventureTitle(stats);hero.dataset.tier=award.tier;
  const copy=document.createElement('div');copy.className='resultAwardCopy';
  const rank=document.createElement('span');rank.className='resultRank';rank.textContent=(stats.reviewMode?'複習稱號':'本局稱號')+' · '+award.rank;
  const message=document.createElement('strong');message.className='resultTitle';message.textContent=award.title;
  const declaration=document.createElement('p');declaration.className='resultDeclaration';declaration.textContent=award.declaration;
  copy.append(rank,message);hero.append(copy);details.append(declaration);
  const reason=document.createElement('p');reason.className='awardReason';reason.textContent=award.reason;
  const rule=document.createElement('p');rule.className='awardRule';rule.textContent=award.rule;
  details.insertBefore(rule,summary.nextSibling);details.insertBefore(reason,rule);
  const score=document.createElement('div');score.className='resultScores';
  for(const [label,value] of [['首次答對',stats.independent],['提示／訂正完成',stats.completed-stats.independent],['最高連擊',stats.bestCombo],...(stats.elapsed?[['完成時間',stats.elapsed]]:[])]){const box=document.createElement('div'),n=document.createElement('strong'),l=document.createElement('span');n.className='resultValue';n.dataset.noZhuyin='';n.textContent=value;l.className='resultLabel';l.textContent=label;box.append(n,l);score.append(box);}
  const actions=document.createElement('div');actions.className='resultActions';again.textContent='再玩一次';again.onclick=()=>{el('dialog').close();newRound(mode);start();};actions.append(again);
  const home=document.createElement('button');home.className='tool';home.textContent='回首頁';home.onclick=returnHome;actions.append(home);
  body.replaceChildren(hero,score,actions,details);
 }
 return {hit,results,showStep,feedbackCombo};
})();

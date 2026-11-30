"use strict";
window.Adventure=(()=>{
 const el=id=>document.getElementById(id);
 el("launchGame").onclick=()=>{if(phase!=="ready")newRound(mode);start();};
 const cards=[...document.querySelectorAll('[data-adventure]')];
 function sync(){for(const card of cards){const selected=card.dataset.adventure===el('world').value;card.setAttribute('aria-pressed',String(selected));card.querySelector('.gateStatus').textContent=selected?'已選擇':'選擇冒險';}}
 for(const card of cards)card.onclick=()=>{if(el('world').disabled)return;el('world').value=card.dataset.adventure;el('world').dispatchEvent(new Event('change',{bubbles:true}));sync();showStep('setup');};
 el('world').addEventListener('change',sync);sync();
 el('world').parentElement.classList.add('legacyWorldSelect');
 function showStep(step,focus=true){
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
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(const a of fx.getAnimations())a.cancel();
  fx.animate([{opacity:0,transform:'translate(-65px,20px) scale(.5)'},{opacity:1,offset:.5,transform:'translate(30px,-10px) scale(1.2)'},{opacity:0,transform:'translate(75px,0) scale(.7)'}],{duration:critical?450:300});
  const enemy=arena.querySelector('.beastImage');
  for(const a of enemy.getAnimations())a.cancel();
  enemy.animate(knockedOut?[{transform:'scale(.85)',opacity:.5},{transform:'scale(1)',opacity:1}]:[{transform:'translateX(0)'},{transform:'translateX(9px)',offset:.3},{transform:'translateX(-4px)',offset:.65},{transform:'translateX(0)'}],{duration:300});
 }
 function results(stats){
  const body=el('dialogBody');const details=document.createElement('details');details.className='resultDetails';
  const summary=document.createElement('summary');summary.textContent='學習紀錄與錯題';details.append(summary);
  const children=[...body.children];const again=children.find(n=>n.tagName==='BUTTON'&&n.textContent==='再挑戰一次');
  children.forEach(n=>{if(n!==again)details.append(n);});
  const hero=document.createElement('div');hero.className='resultHero';
  const portrait=el('heroPortrait').cloneNode(true);portrait.removeAttribute('id');hero.append(portrait);
  const message=document.createElement('strong');message.textContent=stats.completed?'挑戰完成！':'暖身完成，再試一次！';hero.append(message);
  const score=document.createElement('div');score.className='resultScores';
  for(const [label,value] of [['答對題數',stats.completed],['最高連擊',stats.bestCombo],...(stats.elapsed?[['完成時間',stats.elapsed]]:[])]){const box=document.createElement('div'),n=document.createElement('strong'),l=document.createElement('span');n.textContent=value;l.textContent=label;box.append(n,l);score.append(box);}
  const actions=document.createElement('div');actions.className='resultActions';again.textContent='再玩一次';again.onclick=()=>{el('dialog').close();newRound(mode);start();};actions.append(again);
  const home=document.createElement('button');home.className='tool';home.textContent='回首頁';home.onclick=returnHome;actions.append(home);
  body.replaceChildren(hero,score,actions,details);
 }
 return {hit,results,showStep};
})();

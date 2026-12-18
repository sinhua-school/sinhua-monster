/* Stage 2: deterministic local collection, cosmetic only. */
const ParkCollection=(()=>{
 const names=['書蟲寶','運動將','詩書仙','數學王','英文達','科學家'];
 const items=['閱讀書籤','運動獎章','詩羽胸針','星星獎章','世界胸章','探索徽章'];
 const ledger=ParkLedger.create({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)});let message='',activePanel='collection';const pending=[];
 const asset=i=>'park-accessory-'+i+'.png';
 function decorate(node){const i=Number(node.dataset.member);if(!Number.isInteger(i))return;node.querySelector('.parkEquipped')?.remove();if(ledger.snapshot().equipped[i]){const img=document.createElement('img');img.className='parkEquipped';img.src=asset(i);img.alt=items[i];node.append(img);}}
 function refresh(){document.querySelectorAll('.familyPortrait[data-member]').forEach(decorate);}
 function render(){
  modal('collection','學習樂園與夥伴收藏','star');const body=document.getElementById('dialogBody');
  const lead=document.createElement('p');lead.className='parkNotice';lead.textContent='本機共用・不跨裝置同步';
  const count=document.createElement('p');count.className='parkStampCount';count.textContent='學習印章 '+ledger.snapshot().stamps+' 枚';
  const rule=document.createElement('details');rule.className='smallnote';const summary=document.createElement('summary');summary.textContent='如何獲得配件？';rule.append(summary);const rules=document.createElement('p');rules.textContent='六位夥伴一開始都能選，配件不影響分數。完成一局且答完至少5題：1枚；救回曾答錯的題目：每題1枚。同一局、同一訂正不重複發放。達到門檻自動解鎖，不扣除印章。';rule.append(rules);
  const status=document.createElement('p');status.setAttribute('role','status');status.textContent=ledger.status().error||message;
  const grid=document.createElement('div');grid.className='parkCollectionGrid';
  names.forEach((name,i)=>{const card=document.createElement('section');card.className='parkCollectionCard';const title=document.createElement('h3');title.textContent=name;const pic=document.createElement('span');pic.className='familyPortrait parkPreview';pic.dataset.member=i;pic.style.backgroundPosition=(i*20)+'% 0%';decorate(pic);
   const art=document.createElement('img');art.className='parkAccessoryPreview';art.src=asset(i);art.alt=items[i]+'配件預覽';
   const text=document.createElement('p');text.append(document.createTextNode(items[i]),document.createElement('br'),document.createTextNode((i+1)+'枚解鎖'));const b=document.createElement('button');b.type='button';b.className='tool';const unlocked=ledger.snapshot().stamps>=i+1;b.disabled=!unlocked||ledger.status().blocked;b.textContent=!unlocked?'還差'+(i+1-ledger.snapshot().stamps)+'枚':ledger.snapshot().equipped[i]?'卸下配件':'裝備配件';b.onclick=()=>{ledger.equip(i,!ledger.snapshot().equipped[i]);message='';refresh();render();};card.append(title,pic,art,text,b);grid.append(card);});
  const tabs=document.createElement('div');tabs.className='parkPanelTabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','樂園區域');
  const collection=document.createElement('section');collection.className='parkCollectionContent';const summaryBar=document.createElement('div');summaryBar.className='parkCollectionSummary';summaryBar.append(count,lead);collection.append(summaryBar,status,grid,rule);const build=constructionPanel();
  function selectPanel(value){activePanel=value;collection.hidden=value!=='collection';build.hidden=value!=='construction';tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.panel===value)));}
  [['collection','夥伴收藏'],['construction','全班建設']].forEach(([value,label])=>{const b=document.createElement('button');b.type='button';b.className='tool';b.dataset.panel=value;b.textContent=label;b.onclick=()=>selectPanel(value);tabs.append(b)});body.append(tabs,collection,build);selectPanel(activePanel);if(pending.length&&!ledger.status().blocked){const retry=document.createElement('button');retry.className='tool';retry.textContent='重試儲存印章';retry.onclick=()=>{const tasks=pending.splice(0);tasks.forEach(task=>grant(task.kind,task.data));refresh();render();};status.append(retry);}mainAction('回到遊戲',()=>document.getElementById('dialog').close());
 }
 function constructionPanel(){
  const state=ledger.construction(),box=document.createElement('section');box.className='parkConstruction';box.setAttribute('aria-label','全班建設');
  const title=document.createElement('h3');title.textContent='一起建樂園';const note=document.createElement('p');note.textContent=state.blocked?'建設紀錄暫時無法讀取，原資料保留。':'本機共用・已完成 '+state.rounds+' 局有效練習。每局答完至少5題計1局；訂正不增加建設進度。';box.append(title,note);
  const list=document.createElement('div');list.className='parkBuildStages';state.stages.forEach(s=>{const card=document.createElement('section');card.className='parkBuildStage';card.dataset.unlocked=String(s.unlocked);const h=document.createElement('h4');h.textContent=s.name;const p=document.createElement('p');p.textContent=s.unlocked?'已完成':('再完成 '+s.remaining+' 局');const progress=document.createElement('progress');progress.max=s.goal;progress.value=Math.min(state.rounds,s.goal);progress.setAttribute('aria-label',s.name+'建設進度');const small=document.createElement('small');small.textContent='累計 '+s.goal+' 局解鎖';card.append(h,p,progress,small);list.append(card)});box.append(list);
  const preview=document.createElement('details');preview.className='parkBuildPreview';const summary=document.createElement('summary');const complete=state.rounds>=15&&!state.blocked;summary.textContent=complete?'查看已完成的樂園':'預覽全部完成後的樂園';preview.open=complete&&matchMedia('(min-width:768px)').matches;const img=document.createElement('img');img.src='park-construction-v1.webp';img.alt='樂園完成示意：路燈、花圃與怪獸休息屋，實際解鎖狀態以上方進度為準';img.loading='lazy';preview.append(summary,img);box.append(preview);return box;
 }
 function grant(kind,data){const earned=ledger[kind](data);if(ledger.status().error){pending.push({kind,data});message=ledger.status().error;}else if(earned)message=kind==='finish'?'本局獲得1枚學習印章。':'訂正成功，已獲得學習印章。';return earned;}
 function settle(r,review){if(!review){message='';grant('finish',{id:r.id,finished:true,completed:r.completed,review});}refresh();}
 function correct(roundId,questionId){grant('correction',{roundId,questionId,correct:true,wasWrong:true});refresh();}
 function init(){const b=document.createElement('button');b.id='parkCollectionButton';b.type='button';b.className='tool';b.textContent='樂園與收藏';b.onclick=()=>{activePanel='collection';render()};document.querySelector('#adventureHub .hubHeading').append(b);refresh();}
 document.addEventListener('DOMContentLoaded',init,{once:true});
 return {decorate,settle,correct,render,notice:()=>ledger.status().error||message};
})();

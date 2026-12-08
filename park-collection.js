/* Stage 2: deterministic local collection, cosmetic only. */
const ParkCollection=(()=>{
 const names=['書蟲寶','運動將','詩書仙','數學王','英文達','科學家'];
 const items=['閱讀書籤','運動獎章','詩羽胸針','星星獎章','世界胸章','探索徽章'];
 const ledger=ParkLedger.create({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)});let message='';const pending=[];
 const asset=i=>'park-accessory-'+i+'.png';
 function decorate(node){const i=Number(node.dataset.member);if(!Number.isInteger(i))return;node.querySelector('.parkEquipped')?.remove();if(ledger.snapshot().equipped[i]){const img=document.createElement('img');img.className='parkEquipped';img.src=asset(i);img.alt=items[i];node.append(img);}}
 function refresh(){document.querySelectorAll('.familyPortrait[data-member]').forEach(decorate);}
 function render(){
  modal('collection','怪獸夥伴收藏冊','star');const body=document.getElementById('dialogBody');
  const lead=document.createElement('p');lead.className='parkNotice';lead.textContent='本機共用收藏・不會跨設備同步。六位夥伴一開始都能選，配件不影響分數。';
  const count=document.createElement('p');count.className='parkStampCount';count.textContent='學習印章 '+ledger.snapshot().stamps+' 枚';
  const rule=document.createElement('details');rule.className='smallnote';const summary=document.createElement('summary');summary.textContent='如何獲得配件？';rule.append(summary);const rules=document.createElement('p');rules.textContent='完成一局且答完至少5題：1枚；救回曾答錯的題目：每題1枚。同一局、同一訂正不重複發放。達到門檻自動解鎖，不扣除印章。';rule.append(rules);
  const status=document.createElement('p');status.setAttribute('role','status');status.textContent=ledger.status().error||message;
  const grid=document.createElement('div');grid.className='parkCollectionGrid';
  names.forEach((name,i)=>{const card=document.createElement('section');card.className='parkCollectionCard';const title=document.createElement('h3');title.textContent=name;const pic=document.createElement('span');pic.className='familyPortrait parkPreview';pic.dataset.member=i;pic.style.backgroundPosition=(i*20)+'% 0%';decorate(pic);
   const art=document.createElement('img');art.className='parkAccessoryPreview';art.src=asset(i);art.alt=items[i]+'配件預覽';
   const text=document.createElement('p');text.append(document.createTextNode(items[i]),document.createElement('br'),document.createTextNode((i+1)+'枚解鎖'));const b=document.createElement('button');b.type='button';b.className='tool';const unlocked=ledger.snapshot().stamps>=i+1;b.disabled=!unlocked||ledger.status().blocked;b.textContent=!unlocked?'還差'+(i+1-ledger.snapshot().stamps)+'枚':ledger.snapshot().equipped[i]?'卸下配件':'裝備配件';b.onclick=()=>{ledger.equip(i,!ledger.snapshot().equipped[i]);message='';refresh();render();};card.append(title,pic,art,text,b);grid.append(card);});
  body.append(lead,count,rule,status,grid);if(pending.length&&!ledger.status().blocked){const retry=document.createElement('button');retry.className='tool';retry.textContent='重試儲存印章';retry.onclick=()=>{const tasks=pending.splice(0);tasks.forEach(task=>grant(task.kind,task.data));refresh();render();};status.append(retry);}mainAction('回到遊戲',()=>document.getElementById('dialog').close());
 }
 function grant(kind,data){const earned=ledger[kind](data);if(ledger.status().error){pending.push({kind,data});message=ledger.status().error;}else if(earned)message=kind==='finish'?'本局獲得1枚學習印章。':'訂正成功，已獲得學習印章。';return earned;}
 function settle(r,review){if(!review){message='';grant('finish',{id:r.id,finished:true,completed:r.completed,review});}refresh();}
 function correct(roundId,questionId){grant('correction',{roundId,questionId,correct:true,wasWrong:true});refresh();}
 function init(){const b=document.createElement('button');b.id='parkCollectionButton';b.type='button';b.className='tool';b.textContent='夥伴收藏冊';b.onclick=render;document.querySelector('#adventureHub .hubHeading').append(b);refresh();}
 document.addEventListener('DOMContentLoaded',init,{once:true});
 return {decorate,settle,correct,render,notice:()=>ledger.status().error||message};
})();

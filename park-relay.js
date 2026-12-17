/* Team relay is an isolated, non-timed session. It never calls individual settlement. */
window.ParkRelay=(()=>{
 const rubyKey='sinhua-relay-ruby-v1';let ruby=false,rubyWarning='';try{ruby=localStorage.getItem(rubyKey)==='on';}catch{}
 let session=null,deck=[],scope='',view='setup',pausedFrom='question';
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const dialog=el('dialog',undefined,'relayDialog');dialog.id='relayDialog';dialog.setAttribute('aria-label','怪獸接力賽');
 const key=q=>q.id||JSON.stringify([q.text,q.prompt,q.a,q.op,q.b,q.value]);
 function supported(){return ['monster','tower','photo'].includes(world)&&!!(ChapterMath.labels[mode]||['mixed','add','sub'].includes(mode))&&!mode.startsWith('g6visual')&&!window.Semester2Bank?.isMode(mode);}
 function usable(q){return Array.isArray(q.options)&&q.options.length>=2&&q.options.includes(q.value)&&new Set(q.options.map(String)).size===q.options.length&&!q.nextPart&&!q.character&&!q.mathVisual&&!q.mathProof&&!q.proof&&!q.sorting&&!q.idiom&&!q.wordPractice&&!q.geometry&&(q.text||q.a!==undefined);}
 function button(text,fn,primary=false){const b=el('button',text,primary?'primary':'tool');b.type='button';b.onclick=fn;return b;}
 function open(){if(phase==='playing')return;session=null;view='setup';scope=($('scope').textContent||labels[mode])+' · '+($('rangeSummary').textContent||'預設範圍');deck=[];if(supported()){try{const all=makeDeck(mode);if(all.length&&all.every(usable))deck=[...new Map(all.map(q=>[key(q),structuredClone(q)])).values()];}catch{deck=[];}}render();dialog.showModal();}
 function close(){session=null;deck=[];dialog.close();view='setup';}
 function annotate(root){if(!ruby)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode()){const n=walker.currentNode;if(/[\u4e00-\u9fff]/.test(n.textContent)&&!n.parentElement.closest('.wordRuby'))nodes.push(n);}for(const n of nodes){const span=el('span');span.innerHTML=WordZhuyin.html(n.textContent);n.replaceWith(span);}}
 function render(){if(window.GlobalZhuyin)ruby=GlobalZhuyin.enabled;renderBody();dialog.classList.toggle('relayRubyOn',ruby);const toggle=button(ruby?'注音：開':'注音：關',()=>{const settings=['relayTeams','relayRounds'].map(id=>[id,document.getElementById(id)?.value]);if(window.GlobalZhuyin){GlobalZhuyin.set(!ruby);}else{ruby=!ruby;rubyWarning='';try{localStorage.setItem(rubyKey,ruby?'on':'off');}catch{rubyWarning='注音設定僅保留在本頁，無法儲存。';}}render();for(const [id,value]of settings)if(value&&document.getElementById(id))document.getElementById(id).value=value;});toggle.id='relayRubyToggle';toggle.setAttribute('aria-pressed',String(ruby));toggle.setAttribute('aria-label','顯示注音');dialog.querySelector('header').append(toggle);dialog.querySelectorAll('.relayQuestion,.relayBody p,.relayBody h3,.relayBody li').forEach(annotate);if(rubyWarning)dialog.querySelector('.relayBody').append(el('p',rubyWarning));}
 function header(){const head=el('header');head.append(el('h2','怪獸接力賽'),button('返回設定',()=>{if(session&&view!=='result'){pausedFrom=view==='handoff'?'handoff':'question';view='exit';render();}else close();}));return head;}
 function renderBody(){dialog.replaceChildren(header());const main=el('div',undefined,'relayBody');dialog.append(main);main.append(el('p',scope,'relayScope'));
  if(view==='setup'){
   main.append(el('p','每隊每輪 3 題，共用相同題目與難度，輪流點選。只比較首次答對數，同分並列；不計速度、不寫入個人排行榜，也不發印章。'),el('p','每隊做相同題組以維持難度一致；其他隊請先不提示。'));
   if(!supported()||!deck.length){main.append(el('p','此範圍目前不適用接力。請選擇怪獸、積木或照片的數學文字快答；批改、妙語、分貨、國語及數學圖形題尚未支援。原範圍沒有擴大。','relayNotice'));return;}
   const fields=el('div',undefined,'relaySettings');const teams=el('select');teams.id='relayTeams';[2,3,4].forEach(n=>teams.append(new Option(n+' 隊',n)));const rounds=el('select');rounds.id='relayRounds';[1,2,3].filter(n=>n*3<=deck.length).forEach(n=>rounds.append(new Option(n+' 輪・每隊 '+(n*3)+' 題',n)));
   for(const [label,input]of [['隊伍數',teams],['輪數',rounds]]){const l=el('label',label);l.append(input);fields.append(l);}main.append(fields);
   if(deck.length<3){main.append(el('p','目前自訂範圍不足 3 題，請回到設定調整範圍；不會自動加入其他題目。'));return;}
   main.append(button('開始接力',()=>{if(session)return;session={teams:Array.from({length:Number(teams.value)},(_,i)=>({name:'第 '+(i+1)+' 隊',first:0,corrected:0,completed:0})),rounds:Number(rounds.value),round:0,team:0,item:0,tried:false,done:false};deck=StarMath.shuffle(deck).slice(0,session.rounds*3);view='handoff';render();},true));return;
  }
  if(view==='exit'){main.append(el('p','結束本場接力？本場紀錄不會保存。'),button('繼續接力',()=>{view='paused';render();}),button('結束並返回',close));return;}
  if(view==='result'){
   main.append(el('h3','接力完成'),el('p','首次答對為排名依據，訂正另列。本場結果只留在此頁，重整後清除。'));
   const list=el('ol');const sorted=[...session.teams].sort((a,b)=>b.first-a.first);sorted.forEach(t=>{const rank=1+sorted.filter(x=>x.first>t.first).length;list.append(el('li','第 '+rank+' 名 · '+t.name+'：首次 '+t.first+'／'+t.completed+' 題，訂正 '+t.corrected+' 題'));});main.append(list,button('返回原範圍',close,true));return;
  }
  const t=session.teams[session.team];main.append(el('h3','第 '+(session.round+1)+'／'+session.rounds+' 輪 · '+t.name+' · 第 '+(session.item+1)+'／3 題'));
  if(view==='paused'){main.append(el('p','已暫停，題目與答案已遮住。沒有背景計時。','relayNotice'),button('繼續作答',()=>{view=pausedFrom;render();},true));return;}
  if(view==='handoff'){const portrait=el('img',undefined,'relayPortrait');portrait.src='companion-v1-'+session.team+'-idle.webp';portrait.alt=['書蟲寶','運動將','詩書仙','數學王'][session.team];main.append(portrait);main.append(el('p','請交給'+t.name+'，準備好再開始。','relayNotice'),button(t.name+'準備好了',()=>{view='question';render();},true));return;}
  main.append(button('暫停',()=>{pausedFrom=view;view='paused';render();}));
  const q=deck[session.round*3+session.item];const question=el('div',undefined,'relayQuestion');question.innerHTML=q.advanced?ChapterMath.html(q.text):ChapterMath.html(q.a+' '+q.op+' '+q.b+' = ?');main.append(question,el('p',q.prompt||'點選正確答案'));
  const choices=el('div',undefined,'relayChoices');main.append(choices);for(const option of q.options){const b=button('',()=>answer(option,b));b.innerHTML=ChapterMath.html(option);annotate(b);b.setAttribute('aria-label',String(option));b.disabled=session.done;choices.append(b);}
  const notice=el('p',session.done?(session.tried?'訂正成功。':'首次答對！'):(session.tried?'再想一想，訂正答對也會另列紀錄。':''),'relayFeedback');notice.setAttribute('role','status');main.append(notice);
  if(session.done){main.append(el('p',q.hint||q.explanation||'正確答案：'+q.value,'relayExplanation'),button(session.item===2?'完成本隊回合':'下一題',next,true));}
 }
 function answer(option,b){if(view!=='question'||!session||session.done||b.disabled)return;const q=deck[session.round*3+session.item];const t=session.teams[session.team];if(option===q.value){session.done=true;t.completed++;if(session.tried)t.corrected++;else t.first++;render();}else{session.tried=true;b.disabled=true;b.classList.add('relayWrong');dialog.querySelector('.relayFeedback').textContent='這次不算首次答對。再選一次完成訂正。';annotate(dialog.querySelector('.relayFeedback'));}}
 function next(){if(!session||!session.done||view!=='question')return;session.done=false;session.tried=false;session.item++;if(session.item===3){session.item=0;session.team++;if(session.team===session.teams.length){session.team=0;session.round++;}view=session.round===session.rounds?'result':'handoff';}render();}
 document.addEventListener('DOMContentLoaded',()=>{document.body.append(dialog);const style=el('style');style.textContent='.relayDialog header{flex-wrap:wrap}.relayRubyOn .relayBody{font-family:ClassroomKai,DFKai-SB,BiauKai,serif}.relayRubyOn .wordPhonetic{font-size:.33em}.relayRubyOn .relayChoices button{line-height:1.7}.relayRubyOn .relayQuestion{line-height:1.9}#relayRubyToggle{white-space:nowrap;min-height:48px}';document.head.append(style);const b=button('怪獸接力賽',open);b.id='parkRelayButton';$('homeLaunch').append(b);const intro=el('p','接力賽：支援數學文字快答；先選範圍，再設定 2～4 隊。','relayEntryNote');$('homeLaunch').append(intro);});
 dialog.addEventListener('cancel',e=>{e.preventDefault();if(session&&view!=='result'){pausedFrom=view==='handoff'?'handoff':'question';view='exit';render();}else close();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&session&&view==='question'){pausedFrom=view;view='paused';render();}});
 window.addEventListener('globalzhuyinchange',()=>{if(dialog.open)render();});
 return {open,supported,snapshot:()=>session?structuredClone(session):null};
})();

/* One reading-assistance preference across every game; never redraw a question. */
window.GlobalZhuyin=(()=>{
 const key='sinhua-global-zhuyin-v1';let enabled=true,warning='';
 try{const saved=localStorage.getItem(key);enabled=saved===null?localStorage.getItem('sinhua-idiom-ruby')!=='off':saved==='on';}catch{}
 const roots='#equation,#prompt,#choices,#hintText,#idiomReview,#dialogBody,#companionMessage,.proofReview,.sortDemo,.relayBody,.parkCollectionGrid';
 const excluded='.wordRuby,.globalRubyText,.soundOnly,.readingHidden,svg,canvas,script,style,input,select,textarea,.rebusCard,.idiomPicture,.sortRuby,.sortBinRuby,.sr-only,[data-no-zhuyin]';
 let observer,scheduled=false;
 function annotate(root){
  for(const b of root.querySelectorAll('button'))if(!b.hasAttribute('aria-label')||b.dataset.globalRubyLabel){const copy=b.cloneNode(true);copy.querySelectorAll('.wordPhonetic').forEach(n=>n.remove());b.setAttribute('aria-label',copy.textContent);b.dataset.globalRubyLabel='1';}

  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
  while(walk.nextNode()){const n=walk.currentNode;if(/[\u4e00-\u9fff]/.test(n.textContent)&&!n.parentElement.closest(excluded)&&!n.parentElement.querySelector(':scope > .sortRuby'))nodes.push(n);}
  for(const n of nodes){const span=document.createElement('span');span.className='globalRubyText';span.innerHTML=WordZhuyin.html(n.textContent);n.replaceWith(span);}
 }
 function control(){const b=document.createElement('button');b.type='button';b.className='tool globalRubyToggle';b.setAttribute('aria-label','全遊戲注音');b.onclick=()=>set(!enabled);return b;}
 function refresh(){
  scheduled=false;observer?.disconnect();
  document.documentElement.classList.toggle('globalRubyOff',!enabled);
  const legacy=document.getElementById('idiomRuby');if(legacy){legacy.checked=enabled;legacy.closest('label').hidden=true;}
  // Modals make the page header inert, so expose the same switch inside them.
  for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='relayDialog'&&!d.querySelector('.globalRubyToggle'))(d.querySelector('.dialogtop')||d).insertBefore(control(),d.querySelector('.dialogtop .close')||null);
  for(const b of document.querySelectorAll('.globalRubyToggle')){const text='注音：'+(enabled?'開':'關');if(b.textContent!==text)b.textContent=text;b.setAttribute('aria-pressed',String(enabled));b.title='全遊戲共用；讀音作答選項仍保留';}
  if(enabled){document.querySelectorAll(roots).forEach(annotate);}if(typeof fitAnswerChoices==='function')fitAnswerChoices();
  const note=document.getElementById('globalRubyNotice');if(note){note.textContent=warning;note.hidden=!warning;}
  observer?.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open']});
 }
 function schedule(){if(!scheduled){scheduled=true;queueMicrotask(refresh);}}
 function set(value){enabled=!!value;warning='';try{localStorage.setItem(key,enabled?'on':'off');}catch{warning='注音設定無法儲存，這次開啟的頁面仍可使用。';}refresh();window.dispatchEvent(new Event('globalzhuyinchange'));}
 document.addEventListener('DOMContentLoaded',()=>{
  const css=document.createElement('style');css.textContent=`
  .globalRubyOff .wordPhonetic,.globalRubyOff .sortRuby,.globalRubyOff .sortBinRuby{display:none!important}
  .globalRubyOff .soundOnly .wordPhonetic{display:inline-flex!important}
  .globalRubyOff .wordRuby{margin-right:0;line-height:inherit}
  .idiomRubyOption{display:none!important}
  .globalRubyToggle{white-space:nowrap;min-height:44px;min-width:70px;flex-shrink:0;font:700 18px ClassroomKai,DFKai-SB,serif}
  dialog>.globalRubyToggle{display:block;margin:0 0 10px auto}
  .globalRubyText{font-family:ClassroomKai,DFKai-SB,BiauKai,serif}
  #globalRubyNotice{margin:4px 12px;font-size:16px;color:#6b4314}
  body.gameScreen #prompt:has(.globalRubyText){font-size:20px;line-height:1.5;min-height:min-content}
  body.gameScreen #hintText:has(.globalRubyText){font-size:24px;line-height:1.6}
  body.gameScreen #choices .globalRubyText{line-height:1.4}
  .globalRubyText .wordGroup{white-space:normal;display:inline}
  :is(.sortCargoWord,#choices .choice span):has(>.sortRuby)>.globalRubyText .wordPhonetic{display:none!important}
  @media(max-width:760px){body.gameScreen .tools{gap:4px}body.gameScreen .globalRubyToggle{font-size:16px;padding:4px 8px}}
  @media(max-height:520px){body.gameScreen #prompt:has(.globalRubyText){font-size:18px;line-height:1.4}body.gameScreen .globalRubyToggle{font-size:16px;padding:3px 7px}}
  `;document.head.append(css);
  const b=control();b.id='globalRubyToggle';document.querySelector('body>header .tools').prepend(b);
  const notice=document.createElement('p');notice.id='globalRubyNotice';notice.setAttribute('role','status');notice.hidden=true;document.querySelector('body>header').after(notice);
  observer=new MutationObserver(schedule);refresh();window.dispatchEvent(new Event('globalzhuyinchange'));
 });
 return {get enabled(){return enabled;},set,refresh};
})();

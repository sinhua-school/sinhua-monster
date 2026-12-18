/* Optional semester adapter. Loads verified lower-semester canonical units; upper-semester defaults remain unchanged. */
window.Semester2Bank=(()=>{
 const bank=window.Semester2Data, key='g1s115s2k-u01', edition='g1s115s2k';
 const banks=window.Semester2Units||[bank], byId=new Map(), pools={};
 if(!bank||bank.semester!==2||bank.schoolYear!==115)throw Error('Lower-semester data unavailable');
 const glyph=t=>WordZhuyin.glyphHTML(t.char,t.reading);
 const ruby=tokens=>tokens.map(glyph).join('');
 const resetScroll=()=>{const panel=document.querySelector('#gameScreen .letter');if(panel)panel.scrollTop=0;const eq=document.getElementById('equation');if(eq)eq.scrollTop=0;};
 const toQuestion=q=>({id:q.id,canonicalId:q.id,semester:2,schoolYear:115,semester2:true,advanced:true,text:q.stem,prompt:'點選正確答案',value:q.answer,options:[...q.options],hint:q.explanation,explanation:q.explanation,art:q.art,zhuyin:q.zhuyin,difficulty:q.difficulty,subsection:q.subsection,template:q.template,sourceIds:q.sourceIds});
 ChapterMath.editions[edition]='一下康軒數學';
 for(const b of banks){if(b.semester!==2||b.schoolYear!==115||b.unit.grade!==1||b.unit.publisher!=='康軒'||b.unit.subject!=='math')throw Error('Unexpected semester unit');const k=edition+'-u'+String(b.unit.order).padStart(2,'0');if(pools[k])throw Error('Duplicate semester unit');for(const q of b.questions){if(byId.has(q.id))throw Error('Duplicate canonical id');byId.set(q.id,q);}pools[k]=b.questions.map(toQuestion);ChapterMath.units[k]={edition,num:b.unit.order,title:b.unit.title,semester:2,schoolYear:115};ChapterMath.labels[k]='115下・一年級康軒・'+b.unit.title;ChapterMath.pools[k]=pools[k];}
 const pool=pools[key];
 function render(q){
  document.body.classList.toggle('semester2Mode',!!q.semester2);
  if(!q.semester2)return;
  const box=document.getElementById('equation');box.replaceChildren();
  const stem=document.createElement('div');stem.className='semester2Stem';stem.innerHTML=ruby(q.zhuyin.stem);box.append(stem);
  if(q.art){const fig=document.createElement('div');fig.className='semester2Figure';fig.innerHTML=Semester2Figures.figure(q.art);box.append(fig);}
  box.setAttribute('aria-label',q.text);
  document.querySelectorAll('#choices button').forEach((b,i)=>{const oi=byId.get(q.id).options.indexOf(q.options[i]);b.innerHTML=ruby(q.zhuyin.options[oi]);});
  const hint=document.getElementById('hintText');if(hint)hint.innerHTML=ruby(q.zhuyin.explanation);resetScroll();
 }
 function review(q){
  document.body.classList.add('idiomReading');
  const box=document.getElementById('idiomReview');box.replaceChildren();box.setAttribute('aria-label','下學期數學解說');
  const title=document.createElement('strong');title.textContent='答對了！';const p=document.createElement('p');p.innerHTML=ruby(q.zhuyin.explanation);
  const note=document.createElement('small');note.textContent='閱讀暫停計時 · 看完再點下一題';box.append(title,p,note);box.hidden=false;resetScroll();
  // On portrait phones reveal the explanation and the next action; the complete question stays scrollable above.
  if(matchMedia("(max-width:760px) and (min-height:521px)").matches)requestAnimationFrame(()=>{const panel=document.querySelector("#gameScreen .letter");if(panel&&document.body.classList.contains("idiomReading"))panel.scrollTop=panel.scrollHeight;});
  else if(matchMedia("(max-height:520px) and (min-width:600px)").matches)requestAnimationFrame(()=>{if(document.body.classList.contains("idiomReading"))document.getElementById("next").scrollIntoView({block:"nearest"});});
 }
 return {key,edition,pool,pools,render,review,isMode:m=>Object.hasOwn(pools,m),semester:m=>ChapterMath.units[m]?.semester||1};
})();

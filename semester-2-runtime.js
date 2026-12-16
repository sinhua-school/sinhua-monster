/* Optional semester adapter. Loaded only by the isolated integration preview until release. */
window.Semester2Bank=(()=>{
 const bank=window.Semester2Data, key='g1s115s2k-u01', edition='g1s115s2k';
 if(!bank||bank.semester!==2||bank.schoolYear!==115)throw Error('Lower-semester data unavailable');
 const glyph=t=>WordZhuyin.glyphHTML(t.char,t.reading);
 const ruby=tokens=>tokens.map(glyph).join('');
 const pool=bank.questions.map(q=>({id:q.id,canonicalId:q.id,semester:2,schoolYear:115,semester2:true,advanced:true,text:q.stem,prompt:'點選正確答案',value:q.answer,options:[...q.options],hint:q.explanation,explanation:q.explanation,art:q.art,zhuyin:q.zhuyin,difficulty:q.difficulty,subsection:q.subsection,template:q.template,sourceIds:q.sourceIds}));
 ChapterMath.editions[edition]='一下康軒數學';
 ChapterMath.units[key]={edition,num:1,title:bank.unit.title,semester:2,schoolYear:115};
 ChapterMath.labels[key]='115下・一年級康軒・50以內的數';ChapterMath.pools[key]=pool;
 function render(q){
  document.body.classList.toggle('semester2Mode',!!q.semester2);
  if(!q.semester2)return;
  const box=document.getElementById('equation');box.replaceChildren();
  const stem=document.createElement('div');stem.className='semester2Stem';stem.innerHTML=ruby(q.zhuyin.stem);box.append(stem);
  if(q.art){const fig=document.createElement('div');fig.className='semester2Figure';fig.innerHTML=Semester2Figures.figure(q.art);box.append(fig);}
  box.setAttribute('aria-label',q.text);
  document.querySelectorAll('#choices button').forEach((b,i)=>{const oi=bank.questions.find(x=>x.id===q.id).options.indexOf(q.options[i]);b.innerHTML=ruby(q.zhuyin.options[oi]);});
  const hint=document.getElementById('hintText');if(hint)hint.innerHTML=ruby(q.zhuyin.explanation);
 }
 function review(q){
  document.body.classList.add('idiomReading');
  const box=document.getElementById('idiomReview');box.replaceChildren();box.setAttribute('aria-label','下學期數學解說');
  const title=document.createElement('strong');title.textContent='答對了！';const p=document.createElement('p');p.innerHTML=ruby(q.zhuyin.explanation);
  const note=document.createElement('small');note.textContent='閱讀暫停計時 · 看完再點下一題';box.append(title,p,note);box.hidden=false;
 }
 return {key,edition,pool,render,review,isMode:m=>m===key,semester:m=>ChapterMath.units[m]?.semester||1};
})();

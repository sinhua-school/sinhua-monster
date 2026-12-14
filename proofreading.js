"use strict";
const Proofreading=(()=>{
 let selected=false;
 const $=id=>document.getElementById(id);
 function errorsOf(q){return q.proof.errors||[{index:q.proof.index,correct:q.proof.correct,wrong:q.proof.wrong,choices:q.proof.choices||[q.proof.correct,q.proof.wrong]}];}
 function render(q){
  selected=false;$('equation').classList.toggle('proofPaper',!!q.proof);$('choices').hidden=!!q.proof;if(!q.proof)return;
  $('equation').classList.remove('proofFinished');
  const p=q.proof,errors=errorsOf(q),done=new Set(),box=$('equation');box.replaceChildren();
  const title=document.createElement('span');title.className='proofLabel';title.textContent=q.professional?'專業校對 · 可能有0～2處錯字':'小老師批改 · 圈錯字';box.append(title);
  const sentence=document.createElement('div');sentence.className='proofSentence';
  const noError=document.createElement('button');noError.type='button';noError.className='proofNoError';noError.textContent='這句沒有錯字';
  noError.onclick=()=>{if(phase!=='playing'||answered)return;choose(errors.length===0?q.value:Symbol('missed-error'),noError);};
  [...p.sentence].forEach((ch,i)=>{
   const b=document.createElement(/[\p{Script=Han}]/u.test(ch)?'button':'span');b.innerHTML=q.wordPractice?WordZhuyin.glyphHTML(ch,WordZhuyin.readings(p.sentence)[i]):ch;
   if(b.tagName==='BUTTON'){
    b.type='button';b.className='proofChar';b.setAttribute('aria-label','第 '+(i+1)+' 字：'+ch);
    b.onclick=()=>{tick();if(phase!=='playing'||answered||selected||done.has(i)||!b.isConnected||b.disabled)return;
     const error=errors.find(e=>e.index===i);
     if(!error){choose(Symbol('incorrect-circle'),b);feedback('這個字沒有寫錯，再檢查其他地方。','retry');return;}
     selected=true;b.classList.add('circled');b.setAttribute('aria-pressed','true');noError.hidden=true;
     sentence.querySelectorAll('button').forEach(el=>el.disabled=true);
     $('choices').hidden=false;feedback('把「'+error.wrong+'」改成哪個字？');
     $('choices').replaceChildren(...StarMath.shuffle(error.choices).map(ch=>{const choice=document.createElement('button');choice.type='button';choice.className='choice';choice.innerHTML=q.wordPractice?WordZhuyin.html(ch):ch;choice.setAttribute('aria-label',ch);
      choice.onclick=()=>{tick();if(phase!=='playing'||answered||!selected||choice.disabled||!choice.isConnected)return;
       if(ch!==error.correct){choose(Symbol('incorrect-letter'),choice);return;}
       b.innerHTML=q.wordPractice?WordZhuyin.html(error.correct):error.correct;b.classList.add('corrected');b.setAttribute('aria-label','已訂正：'+error.correct);done.add(i);
       if(done.size===errors.length){choose(q.value,choice);return;}
       selected=false;sentence.querySelectorAll('button').forEach(el=>el.disabled=el.classList.contains('corrected'));$('choices').hidden=true;feedback('已訂正一處，繼續檢查其餘文字。');
      };return choice;}));
    };
   }sentence.append(b);
  });box.append(sentence);if(q.professional)box.append(noError);
  box.setAttribute('aria-label',p.sentence+(q.professional?'，找出所有錯字；若沒有錯字，選這句沒有錯字。':'，圈出一個錯字，再選正字。'));
  $('choices').replaceChildren();
 }
 function complete(q){$('equation').classList.add('proofFinished');$('equation').setAttribute('aria-label',q.proof.fixed+'，批改完成');$('equation').querySelector('.proofLabel').textContent='✓ 批改完成';$('equation').querySelectorAll('button').forEach(b=>b.disabled=true);feedback('訂正：'+q.value+'。批改完成！','good');if(q.professional){const note=document.createElement('div');note.className='proofReview';const heading=document.createElement('strong');heading.textContent='上一題校對解析：'+q.value;const text=document.createElement('p');text.textContent=q.explanation;note.append(heading,text);$('worldScene').append(note);}}
 function modeFor(m){
  if(world==="proof"&&$("proofLevel").value==="math")return "g6visual-proof";
  if(world!=="proof")return m==="proof-pro"?"g4zhn7-word":m;
  if($("proofLevel").value==="professional")return "proof-pro";
  const keys=Object.keys(Mandarin.modes).filter(k=>Mandarin.modes[k].type==='word'&&Mandarin.modes[k].lesson.pools.word?.length);
  const info=Mandarin.modes[m];if(!/^g[1-6]/.test(m))m=$('gradeSelect').value;
  return keys.find(k=>info&&Mandarin.modes[k].lesson.key===info.lesson.key)||keys.find(k=>k.startsWith(m.slice(0,2))&&(!info||Mandarin.modes[k].lesson.publisher===info.lesson.publisher))||keys.find(k=>k.startsWith(m.slice(0,2)))||keys[0];
 }
 function syncControls(){
  const on=world==='proof';document.body.classList.toggle('proofMode',on);$('proofLevelBox').hidden=!on;
  const pro=on&&mode==='proof-pro';document.body.classList.toggle('proofProfessional',pro);
  if(pro){$('scope').textContent='專業模式・語境校對';$('lessonSummary').textContent='80題校對任務：單錯字32題、無錯句32題、雙錯字16題。請找出全部錯字；整題完成才計分。';}
  const first=$('gradeSelect').querySelector('option[value="g1"]');if(first)first.disabled=false;
  $('upperSubject').disabled=on||phase==='playing';
  if(on){
   $('upperSubject').disabled=true;$('zhType').disabled=true;$('rangeButton').disabled=true;
   for(const option of [...$('zhLesson').options])if(!Mandarin.modes[option.value+'-word'])option.remove();
   if(mode==='g6visual-proof'){$('lessonSummary').textContent='六年級扇形：找錯誤步驟、選訂正方式。';return;}
   if(!pro)$('lessonSummary').textContent='小老師批改：選擇有改錯題的課次（含新增低年級題庫）。';
  }
 }
 function drawDesk(){
  const scene=$('worldScene');scene.className='proofDesk';scene.replaceChildren();
  const art=document.createElement('img');art.className='proofDeskArt';art.src='proof-desk-v1.webp';art.alt='';art.setAttribute('aria-hidden','true');scene.append(art);
  const ledger=document.createElement('div');ledger.className='proofLedger';scene.append(ledger);
  const title=document.createElement('strong');title.textContent='我的批改紀錄';ledger.append(title);
  const tally=document.createElement('p');tally.textContent='已批改 '+completed+' 題';ledger.append(tally);
  const stamps=document.createElement('div');stamps.className='proofStamps';
  for(let i=0;i<Math.min(completed,12);i++){const stamp=document.createElement('span');stamp.textContent='✓';stamp.setAttribute('aria-hidden','true');stamps.append(stamp);}ledger.append(stamps);
  const stars=document.createElement('p');stars.textContent='最高連擊 '+bestCombo+' 題'+(combo>0&&combo%3===0?' · ★ 優秀小老師':'');ledger.append(stars);
  $('stage').textContent=mode==='g6visual-proof'?'找錯步驟・選訂正':'圈錯字・選正字';$('beastName').textContent='小老師批改';$('hpLabel').textContent=completed+' 題';$('defeated').textContent=completed;
 }
 function proDeck(last){return Practice.balanced([['single','clean','double'].map(type=>ProfessionalProof.filter(q=>q.proofTask===type))],last).slice(0,15).map(q=>structuredClone(q));}
 return {render,complete,modeFor,syncControls,drawDesk,proDeck};
})();

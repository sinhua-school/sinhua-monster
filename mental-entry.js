'use strict';
// A shortcut into the same course picker, not a separate question/settings flow.
(()=>{
 const gate=document.createElement('button');gate.type='button';gate.className='mentalGate';
 gate.textContent='心算快練 · 一～六年級';
 document.querySelector('#adventureHub .hubHeading').append(gate);
 gate.onclick=()=>{
  if(!['monster','tower','photo'].includes(world)){world='monster';$('world').value=world;$('world').dispatchEvent(new Event('change',{bubbles:true}));}
  const grade=$('gradeSelect').value||'g1';target=lastTarget=10;
  newRound(grade+'mental');Adventure.showStep('setup');
 };
})();

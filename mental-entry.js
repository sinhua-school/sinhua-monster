'use strict';
(()=>{
 const hub=document.getElementById('adventureHub');
 const gate=document.createElement('button');gate.type='button';gate.className='mentalGate';
 gate.innerHTML='<strong>心算挑戰</strong><span>一年級～六年級 · 選年級就能玩</span><b aria-hidden="true">＋ − × ÷</b>';
 hub.querySelector('.hubHeading').after(gate);
 const panel=document.createElement('section');panel.id='mentalSetup';panel.hidden=true;
 panel.innerHTML='<div class="setupHeading"><div><p>心算挑戰</p><h1 tabindex="-1">選年級，開始心算</h1></div><button type="button" class="tool" id="mentalBack">返回選遊戲</button></div><p>每局 10 題，答對立即換題。年級可自由選擇。</p><div class="mentalGrades"></div><details class="mentalOptions"><summary>進階設定・時間與暱稱</summary><label>挑戰方式<select id="mentalRace"><option value="10">10 題比秒數</option><option value="20">20 題比秒數</option><option value="60s">60 秒比題數</option></select></label><label>暱稱<input id="mentalName" maxlength="12" placeholder="沿用上次暱稱，可留空"></label></details>';
 hub.after(panel);
 MentalMath.names.forEach((name,i)=>{
  const button=document.createElement('button');button.type='button';button.className='mentalGrade';
  const title=document.createElement('strong');title.textContent=name;
  const desc=document.createElement('span');desc.textContent=MentalMath.descriptions[i];button.append(title,desc);
  button.onclick=()=>{
   world='monster';$('world').value=world;
   const choice=$('mentalRace').value;target=choice==='60s'?0:Number(choice);duration=60;if(target)lastTarget=target;
   $('playerName').value=$('mentalName').value.trim();
   panel.hidden=true;newRound(`g${i+1}mental`);start();
  };panel.querySelector('.mentalGrades').append(button);
 });
 gate.onclick=()=>{hub.hidden=true;$('setupScreen').hidden=true;panel.hidden=false;$('mentalName').value=$('playerName').value;panel.querySelector('h1').focus();};
 $('mentalBack').onclick=()=>{panel.hidden=true;Adventure.showStep('games');gate.focus();};
 const oldStep=Adventure.showStep;Adventure.showStep=(...args)=>{panel.hidden=true;return oldStep(...args);};
})();

'use strict';
// Selection order only. Question banks, score rules and storage keys are unchanged.
document.addEventListener('DOMContentLoaded',()=>{
 const el=id=>document.getElementById(id);
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,fn,cls='tool')=>{const n=make('button',text,cls);n.type='button';n.onclick=fn;return n;};
 let step='scope',semester='s1',kind='course',courseMode=mode,paused=false,pauseWall=0,pausePerf=0,chosen=false;
 const cards=[...document.querySelectorAll('[data-adventure]')];
 const settings=make('dialog',undefined,'appSettings');settings.id='appSettings';settings.setAttribute('aria-labelledby','appSettingsTitle');
 const settingsHead=make('div',undefined,'settingsHeading'),heading=make('h2','設定');heading.id='appSettingsTitle';
 settingsHead.append(heading,button('完成',()=>settings.close()));settings.append(settingsHead);
 const settingsNote=make('p','聲音、注音與顯示可隨時調整。遊戲中開啟設定會暫停計時。','settingsNote');settings.append(settingsNote);
 const basic=make('section',undefined,'settingsButtons');basic.setAttribute('aria-label','聲音與顯示');
 basic.append(el('sound'),el('globalRubyToggle'),el('fullscreenButton'));settings.append(basic,document.querySelector('.experienceSettings'));
 const challenge=make('details');challenge.open=true;challenge.append(make('summary','挑戰與暱稱'),el('playerEntry'),el('courseChallenge'));settings.append(challenge);
 const sortingChallenge=make('div');sortingChallenge.id='sortingChallengeSettings';
 sortingChallenge.append(el('sortingPlay').parentElement,el('sortingPace').parentElement);challenge.append(sortingChallenge);
 settings.append(el('familyHome'));
 const extras=make('section',undefined,'settingsButtons');extras.setAttribute('aria-label','更多功能');
 for(const id of ['parkCollectionButton','rankButton','help']){
  const n=el(id);if(!n)continue;const old=n.onclick;n.onclick=()=>{settings.close();old?.call(n);};extras.append(n);
 }
 settings.append(extras);const sources=document.querySelector('body>details.smallnote');if(sources)settings.append(sources);document.body.append(settings);
 const editChallenge=el('modeButton').onclick;el('modeButton').onclick=()=>{settings.close();editChallenge();};
 const settingsButton=button('設定',openSettings);settingsButton.id='appSettingsButton';settingsButton.setAttribute('aria-haspopup','dialog');document.querySelector('header .tools').append(settingsButton);
 // Encouragement is a preference, while the hint action stays beside the question.
 const reminders=el('buddyReminders');if(reminders)basic.append(reminders);
 function openSettings(){
  if(settings.open)return;
  paused=phase==='playing';pauseWall=Date.now();pausePerf=performance.now();
  settingsNote.textContent=paused?'已暫停作答與計時。關閉設定後繼續原題。':'聲音、注音、夥伴和挑戰條件集中在這裡。';
  challenge.hidden=paused;el('familyHome').hidden=paused;
  el('sortingChallengeSettings').hidden=world!=='sorting';
  settings.showModal();
 }
 settings.addEventListener('close',()=>{
  if(paused&&phase==='playing'&&!idiomReading){
   const wall=Date.now()-pauseWall,perf=performance.now()-pausePerf;
   if(!readingPauseStart)startedAt+=perf;
   deadline+=wall;if(advanceAt)advanceAt+=wall;
  }
  paused=false;sync();settingsButton.focus({preventScroll:true});
 });
 const semesterBox=make('div',undefined,'semesterFields');
 semesterBox.innerHTML='<div class="courseField"><label for="courseSemester">學期</label><select id="courseSemester"><option value="s1">115 學年度上學期</option><option value="s2">115 學年度下學期（準備中）</option><option value="shared">共用練習・不分學期</option></select></div><div class="courseField" id="sharedContentField" hidden><label for="sharedContent">練習內容</label><select id="sharedContent"><option value="idiom">成語／歇後語／俗語</option><option value="sorting">分類練習</option><option value="professional">專業語境批改</option></select></div>';
 el('teacherSettings').before(semesterBox);
 const unavailable=make('section',undefined,'semesterUnavailable');unavailable.id='semesterUnavailable';unavailable.hidden=true;
 unavailable.append(make('h2','下學期題庫準備中'),make('p','尚無通過驗收並上線的下學期單元，現在不會抽取上學期題目代替。'),button('先練上學期',()=>changeSemester('s1')));semesterBox.after(unavailable);
 const scopeActions=make('div',undefined,'scopeActions');scopeActions.id='scopeActions';
 const next=button('下一步：選遊戲',()=>show('games'),'primary');next.id='scopeNext';scopeActions.append(next);el('teacherSettings').after(scopeActions);
 const professionalNote=make('p','專業語境校對：不分年級版本，包含單錯字、無錯句與雙錯字完整任務。','courseNotice');professionalNote.id='professionalScopeNote';el('teacherSettings').append(professionalNote);
 const scopeHeading=el('setupTitle');scopeHeading.textContent='今天要練什麼？';el('selectedGameLabel').textContent='先選學期，再選年級、科目與範圍';el('backToGames').hidden=true;
 el('setupScreen').setAttribute('aria-label','學期與學習範圍');
 el('homeScreen').insertBefore(el('setupScreen'),el('adventureHub'));
 const progress=document.querySelector('.setupProgress');progress.prepend(el('setupStep'));el('setupStep').textContent='1 選範圍';el('gameStep').textContent='2 選遊戲';progress.lastElementChild.textContent='3 開始挑戰';
 const hub=el('adventureHub');hub.querySelector('h1').textContent='用哪種遊戲練習？';hub.querySelector('.hubBadge').textContent='只顯示支援這個範圍的遊戲';
 document.querySelector('.mentalGate')?.remove();
 const summary=make('p',undefined,'selectedScopeSummary');summary.id='selectedScopeSummary';summary.setAttribute('role','status');
 const back=button('修改範圍',()=>show('scope'));back.id='changeScope';hub.querySelector('.hubHeading').after(summary,back);
 const compatibleNote=make('p',undefined,'compatibleNote');compatibleNote.id='compatibleNote';hub.append(compatibleNote);
 const relay=el('parkRelayButton');if(relay)hub.append(relay);document.querySelector('.relayEntryNote')?.remove();
 const launch=el('homeLaunch');hub.append(launch);const launchInfo=make('p',undefined,'launchInfo');launchInfo.id='launchInfo';launch.prepend(launchInfo);launch.append(button('調整設定',openSettings));
 el('launchGame').onclick=()=>{if(!chosen||semester==='s2'||!compatible().includes(world))return;if(phase!=='ready')newRound(mode);start();};
 el('proofLevelBox').classList.add('rangeFlowLegacy');
 const originalShow=Adventure.showStep;
 Adventure.showStep=(name,focus=true)=>{if(name==='play'){originalShow(name,focus);return;}show('scope',focus);};
 function prepare(key){
  kind='course';chosen=false;courseMode=key;
  world=MathVisual.modes[key]?.proof?'proof':'monster';el('world').value=world;el('proofLevel').value=MathVisual.modes[key]?.proof?'math':'lesson';
 }
 function sharedMode(){
  kind=el('sharedContent').value;chosen=false;
  if(kind==='professional'){world='proof';el('proofLevel').value='professional';el('world').value=world;newRound('proof-pro');}
  else{world=kind;el('world').value=world;newRound(kind==='idiom'?Idioms.resolve(mode):Sorting.resolve(mode,el('gradeSelect').value));}
 }
 function changeSemester(value){
  semester=value;el('courseSemester').value=value;chosen=false;
  if(value==='shared')sharedMode();
  else if(value==='s1'){prepare(courseMode);newRound(courseMode);}
  sync();
 }
 function compatible(){
  if(semester==='s2')return [];
  if(Idioms.modes[mode])return ['idiom'];if(Sorting.topics[mode])return ['sorting'];
  if(mode==='proof-pro'||MathVisual.modes[mode]?.proof)return ['proof'];
  const list=['monster','tower','photo'];
  if(!activeRange(mode)&&Mandarin.modes[mode]?.type==='word'&&Mandarin.modes[mode].lesson.pools.word?.length)list.push('proof');
  return list;
 }
 function sync(){
  if(!window.RangeFlow)return;
  const common=semester==='shared',missing=semester==='s2';
  el('sharedContentField').hidden=!common;unavailable.hidden=!missing;el('teacherSettings').hidden=missing;
  el('teacherSettings').open=true;el('teacherSettings').querySelector('summary').textContent=common?'共用範圍':'年級、科目與範圍';
  el('coursePicker').hidden=common||missing;el('scopeNext').disabled=missing;
  professionalNote.hidden=!common||kind!=='professional';
  el('sortingChallengeSettings').hidden=world!=='sorting';
  if(!common&&!missing)courseMode=mode;
  const text=common?(labels[mode]||'共用練習'):el('courseSummary').textContent;
  summary.textContent=(common?'共用練習':el('courseSemester').selectedOptions[0].textContent)+' · '+text;
  const allowed=compatible();
  for(const card of cards){const on=allowed.includes(card.dataset.adventure);card.hidden=!on;card.disabled=!on;card.setAttribute('aria-pressed',String(chosen&&world===card.dataset.adventure));card.querySelector('.gateStatus').textContent=chosen&&world===card.dataset.adventure?'已選擇':'選這個遊戲';}
  compatibleNote.textContent=allowed.length===1?'這個題型使用專用玩法，保留原題與學習範圍。':'選不同遊戲，練習範圍保持相同。';
  launchInfo.textContent=(chosen?'已選：'+worlds[world][0]:'請先點選遊戲')+' · '+(el('playerName').value.trim()||'小勇士')+' · '+groupName();
  el('launchGame').disabled=!chosen||missing;el('launchGame').textContent='開始挑戰';
  if(relay)relay.hidden=missing||common||!['monster','tower','photo'].includes(world)||!CoursePicker.current()||CoursePicker.current().subject!=='math'||!!MathVisual.modes[mode];
 }
 function show(name,focus=true){
  step=name==='games'&&semester!=='s2'?'games':'scope';
  el('setupScreen').hidden=step!=='scope';hub.hidden=step!=='games';
  el('setupStep').removeAttribute('aria-current');el('gameStep').removeAttribute('aria-current');el(step==='scope'?'setupStep':'gameStep').setAttribute('aria-current','step');
  sync();if(focus){window.scrollTo(0,0);const focusNode=step==='scope'?scopeHeading:back;focusNode.focus({preventScroll:true});}
 }
 for(const card of cards)card.onclick=()=>{
  const w=card.dataset.adventure;if(!compatible().includes(w)||semester==='s2')return;
  const selected=mode;world=w;el('world').value=w;el('proofLevel').value=selected==='proof-pro'?'professional':MathVisual.modes[selected]?.proof?'math':'lesson';
  newRound(selected);chosen=true;sync();
 };
 el('courseSemester').onchange=()=>changeSemester(el('courseSemester').value);
 el('sharedContent').onchange=sharedMode;
 el('playerName').addEventListener('input',sync);
 window.RangeFlow={prepare,sync,show,openSettings,get paused(){return paused;},compatible};
 // Display all available course types before choosing their compatible gameplay.
 CoursePicker.sync();show('scope',false);document.body.classList.add('rangeFirst');
});

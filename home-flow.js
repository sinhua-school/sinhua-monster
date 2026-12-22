/* Course-first navigation. Existing controls, decks and storage keys stay connected. */
window.HomeFlow=(()=>{
 const el=id=>document.getElementById(id), cards=[...document.querySelectorAll('[data-adventure]')];
 let settingsReturn='home';
 let view='home', route='course', courseMode=CoursePicker.current()?.key||'mixed', busy=false;
 let prefs={};try{prefs=JSON.parse(localStorage.getItem('sinhua-home-preferences-v1'))||{};}catch{}
 const node=(tag,id,html)=>{const n=document.createElement(tag);if(id)n.id=id;if(html)n.innerHTML=html;return n;};
 const button=(id,text,fn)=>{const b=node('button',id);b.type='button';b.className='tool';b.textContent=text;b.onclick=fn;return b;};
 const home=node('section','homeMenu','<h1>小怪獸學習樂園</h1><div class="homeMenuGrid"></div><p class="homeLocalNote">排行、收藏與設定儲存在這台裝置。</p>');
 el('homeScreen').prepend(home);
 const menu=home.querySelector('.homeMenuGrid');
 menu.append(button('enterCourse','課程練習',openCourse),button('enterShared','共用遊戲',()=>{route='shared';show('games');}),button('enterPark','學習樂園與收藏',()=>ParkCollection.render()),button('enterRank','排行榜',showLeaderboard),button('enterSettings','設定',()=>{settingsReturn='home';show('settings');}));

 // Reuse the six published illustrations on the first screen, without changing routes.
 const gates=[['enterCourse','課程練習','選課程，再選遊戲',['monster','tower','photo']],['enterShared','共用遊戲','妙語・分貨・批改',['idiom','sorting','proof']]];
 for(const [id,title,note,arts] of gates){
  const gate=el(id);gate.classList.add('homeIllustratedGate');gate.setAttribute('aria-label',title);
  gate.replaceChildren(node('span',null,'<span class="homeGateTitle">'+title+'</span><span class="homeGateNote">'+note+'</span>'));
  gate.firstChild.className='homeGateCopy';
  const strip=node('span');strip.className='homeGateArt';strip.setAttribute('aria-hidden','true');
  for(const art of arts){const img=document.createElement('img');img.src='home-'+art+'-v1.webp';img.alt='';img.width=640;img.height=640;strip.append(img);}gate.append(strip);
 }
 const park=el('enterPark');park.setAttribute('aria-label','學習樂園與收藏');
 park.innerHTML='<img id="homeCompanion" src="companion-v1-3-idle.webp" alt="" width="192" height="192"><span class="homeParkCopy"><strong>夥伴收藏與建設</strong><span id="homeStampCount"></span><span id="homeBuildCount"></span><span class="homeBuildTrack" aria-hidden="true"><span id="homeBuildFill"></span></span></span><span class="homeParkArrow" aria-hidden="true">›</span>';
 function refreshHomeProgress(){
  const ledger=ParkLedger.create({getItem:key=>localStorage.getItem(key)}),build=ledger.construction();
  el('homeStampCount').textContent=build.blocked?'紀錄暫時無法讀取':'學習印章 '+ledger.snapshot().stamps+' 枚';
  const next=build.stages.find(s=>!s.unlocked);
  el('homeBuildCount').textContent=build.blocked?'原資料保留，可進入查看':next?next.name+' '+build.rounds+'／'+next.goal+' 局':'三項建設完成・'+build.rounds+' 局';
  el('homeBuildFill').style.width=(build.blocked?0:next?Math.min(100,build.rounds/next.goal*100):100)+'%';
  let member=3;try{const raw=localStorage.getItem('sinhua-companion'),n=Number(raw);if(raw!==null&&Number.isInteger(n)&&n>=0&&n<6)member=n;}catch{}
  const src='companion-v1-'+member+'-idle.webp';if(el('homeCompanion').getAttribute('src')!==src)el('homeCompanion').src=src;
 }
 el('dialog').addEventListener('close',()=>{if(view==='home')refreshHomeProgress();});
 window.addEventListener('storage',event=>{if(view==='home'&&[null,ParkLedger.KEY,'sinhua-companion'].includes(event.key))refreshHomeProgress();});
 // Reuse the optional semester module's selector; keep one ID and its change handler.
 const semester=el('courseSemester')?.parentElement||node('div','semesterField','<label for="courseSemester">學期</label><select id="courseSemester"><option value="1">上學期</option><option value="2">下學期・準備中</option></select>');
 semester.id='semesterField';semester.className='courseField';
 semester.append(node('p','semesterNotice','下學期題庫仍在準備及驗收；目前尚未開放。'));
 el('coursePicker').before(semester);el('semesterNotice').setAttribute('role','status');
 const launchScope=node('p','launchScope');el('homeLaunch').before(launchScope);
 const next=button('chooseCourseGame','選擇相容遊戲',()=>{courseMode=mode;show('games');});el('teacherSettings').after(next);
 const settings=node('section','homeSettings','<div class="setupHeading"><h1 tabindex="-1">設定</h1></div><p>本機預設；每局開始前仍可調整。</p><div class="preferenceGrid"><label>預設暱稱<input id="defaultPlayerName" maxlength="12" autocomplete="off"></label><label>常用局數<select id="defaultRound"><option value="5">5題</option><option value="10">10題</option><option value="20">20題</option><option value="60s">60秒</option><option value="90s">90秒</option></select></label><label>換題節奏<select id="defaultPace"><option value="normal">原有節奏</option><option value="slow">較慢閱讀</option></select></label></div><p class="smallnote">妙語與看圖解說仍由你按下一題；分貨沿用10件練習或限時設定，可在本局另選節奏。</p><p id="preferenceStatus" role="status"></p>');
 settings.querySelector('.setupHeading').append(button('settingsBack','返回首頁',()=>show(settingsReturn)));el('homeScreen').append(settings);
 const effects=document.querySelector('.experienceSettings');effects.open=true;settings.append(effects,el('familyHome'));
 el('homeLaunch').append(button('roundSettings','夥伴與設定',()=>{settingsReturn='launch';show('settings');}));
 const soundToggle=button('settingsSound','音效開關',()=>{el('sound').click();syncSettings();});effects.querySelector('.soundSettings').prepend(soundToggle);
 const rubyToggle=button('settingsRuby','注音開關',()=>{GlobalZhuyin.set(!GlobalZhuyin.enabled);syncSettings();});effects.querySelector('.soundSettings').append(rubyToggle);
 const achievementReset=node('section','achievementReset','<h2>成就資料</h2><p>重置學習印章、已裝備配件，以及路燈、花圃與怪獸休息屋的建設進度。</p><p class="smallnote">排行榜、暱稱、題目練習紀錄、音效與顯示設定都會保留。</p><p id="achievementResetStatus" role="status"></p>');
 achievementReset.append(button('resetAchievements','重置成就…',openAchievementReset));settings.append(achievementReset);
 const recordReset=node('section','recordReset','<h2>練習與成績紀錄</h2><p>可分別清除排行榜、已練題目或堆積木的累積紀錄。</p><p class="smallnote">只影響這個瀏覽器；成就、夥伴收藏、樂園建設及其他設定不變。</p><p id="recordResetStatus" role="status"></p>');
 recordReset.append(button('resetRecords','重置紀錄…',openRecordReset));settings.append(recordReset);
 el('defaultPlayerName').value=typeof prefs.name==='string'?prefs.name.slice(0,12):'';
 el('defaultRound').value=['5','10','20','60s','90s'].includes(prefs.round)?prefs.round:(target?String(target):String(duration)+'s');el('defaultPace').value=prefs.pace==='slow'?'slow':'normal';
 if(prefs.name)el('playerName').value=el('defaultPlayerName').value;
 function save(){prefs={name:el('defaultPlayerName').value.trim().slice(0,12),round:el('defaultRound').value,pace:el('defaultPace').value};try{localStorage.setItem('sinhua-home-preferences-v1',JSON.stringify(prefs));el('preferenceStatus').textContent='已儲存在這台裝置。';}catch{el('preferenceStatus').textContent='無法儲存；設定僅在本次開啟期間有效。';}el('playerName').value=prefs.name;}
 for(const id of ['defaultPlayerName','defaultRound','defaultPace'])el(id).addEventListener('change',save);
 function syncSettings(){el('settingsSound').textContent=el('sound').textContent;el('settingsRuby').textContent='注音：'+(GlobalZhuyin.enabled?'開':'關');el('familyHome').hidden=false;}
 function openAchievementReset(){
  modal('achievement-reset','重置學習成就','star');
  const warning=node('div',null,'<p><strong>這會清除這台裝置的學習印章、配件裝備與樂園建設進度。</strong></p><p>排行榜、暱稱、已練題目及其他設定不會被刪除。</p>');warning.className='resetWarning';
  const actions=node('div');actions.className='resetActions';
  const cancel=button('cancelAchievementReset','取消',()=>$('dialog').close());
  const confirm=button('confirmAchievementReset','確認重置',()=>{
   const ledger=ParkLedger.create({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)});
   if(!ledger.reset()){el('achievementResetStatus').textContent=ledger.status().error||'成就紀錄重置失敗，原資料沒有變更。';$('dialog').close();return;}
   el('achievementResetStatus').textContent='成就進度已重置；排行榜與練習紀錄均已保留。';
   document.querySelectorAll('.familyPortrait[data-member]').forEach(ParkCollection.decorate);refreshHomeProgress();$('dialog').close();
  });confirm.classList.add('dangerAction');actions.append(cancel,confirm);$('dialogBody').append(warning,actions);
 }
 function openRecordReset(){
  modal('record-reset','重置練習與成績紀錄','star');
  const warning=node('div',null,'<p><strong>請勾選要清除的紀錄。確認後無法復原。</strong></p><p>成就、收藏、建設、暱稱與設定都會保留。</p>');warning.className='resetWarning';
  const choices=node('fieldset','recordResetChoices');choices.className='recordResetChoices';
  const categories=[
   ['ranking','排行榜','包含所有本機課程、遊戲與範圍的成績。',resetRankingRecords],
   ['practice','已練題目','重新計算未練題目，原題庫不變。',()=>({ok:Practice.resetHistory()})],
   ['tower','堆積木紀錄','積木高度與星星積木從零開始。',()=>({ok:resetTowerRecord()})]
  ];
  const legend=node('legend',null);legend.textContent='選擇清除項目';choices.append(legend);
  const checks=categories.map(([key,title,detail])=>{
   const label=node('label');label.className='recordResetChoice';
   const cb=node('input','resetRecord-'+key);cb.type='checkbox';cb.value=key;
   const copy=node('span');const heading=node('strong');heading.textContent=title;const note=node('small');note.textContent=detail;copy.append(heading,note);label.append(cb,copy);choices.append(label);return cb;
  });
  const actions=node('div');actions.className='resetActions';
  const cancel=button('cancelRecordReset','取消',()=>$('dialog').close());
  const confirm=button('confirmRecordReset','確認重置',()=>{
   const messages=[];let practiceChanged=false,towerChanged=false;
   for(let i=0;i<categories.length;i++){
    if(!checks[i].checked)continue;
    const [key,title,,reset]=categories[i];const outcome=reset();
    if(outcome.ok){messages.push(title+'已重置');practiceChanged||=key==='practice';towerChanged||=key==='tower';}
    else if(key==='ranking'&&outcome.removed>0)messages.push(title+'已清除 '+outcome.removed+' 筆、'+outcome.failed+' 筆未能清除');
    else messages.push(title+'無法重置');
   }
   if(practiceChanged)questions=makeDeck(mode);
   if(towerChanged&&world==='tower')drawWorld();
   el('recordResetStatus').textContent=messages.join('；')+'。成就與其他設定不變。';$('dialog').close();
  });confirm.classList.add('dangerAction');confirm.disabled=true;
  for(const cb of checks)cb.addEventListener('change',()=>{confirm.disabled=!checks.some(c=>c.checked);});
  actions.append(cancel,confirm);$('dialogBody').append(warning,choices,actions);
 }
 function applyDefaults(){if(!prefs.round)return;if(prefs.round.endsWith('s')){target=0;duration=Number(prefs.round.slice(0,-1));}else target=lastTarget=Number(prefs.round);}
 function openCourse(){route='course';world='monster';el('world').value=world;el('proofLevel').value='lesson';applyDefaults();newRound(courseMode);if(!window.Semester2Bank)el('courseSemester').value='1';show('course');}
 function allowed(w){if(route==='shared')return ['idiom','sorting','proof'].includes(w);if(w==='proof')return Mandarin.modes[mode]?.type==='word'&&!activeRange(mode);return ['monster','tower','photo'].includes(w);}
 function pick(w){if(!allowed(w))return;
  if(route==='course')courseMode=mode;else applyDefaults();
  world=w;el('world').value=w;
  if(w==='proof')el('proofLevel').value=route==='shared'?'professional':'lesson';
  if(w==='sorting'){const round=prefs.round||'10';el('sortingPlay').value=round.endsWith('s')?round.slice(0,-1):round==='20'?'practice20':'practice';el('sortingPace').value=prefs.pace==='slow'?'slow':'normal';}
  newRound(route==='course'?courseMode:mode);show('launch');
 }
 cards.forEach(card=>card.onclick=()=>pick(card.dataset.adventure));
 function refresh(){if(busy)return;busy=true;
  const homeVisible=view==='home', setup=['course','launch'].includes(view);
  if(homeVisible)refreshHomeProgress();
  home.hidden=!homeVisible;settings.hidden=view!=='settings';el('adventureHub').hidden=view!=='games';el('setupScreen').hidden=!setup;
  document.querySelector('.setupProgress').hidden=homeVisible||view==='settings';el('gameStep').textContent='1 選課程／範圍';el('setupStep').textContent='2 選相容遊戲';
  el('gameStep').setAttribute('aria-current',view==='course'?'step':'false');el('setupStep').setAttribute('aria-current',view==='games'?'step':'false');
  el('setupTitle').textContent=view==='course'?'選擇課程範圍':'準備開始';
  el('selectedGameLabel').textContent=view==='course'?(el('courseSemester').value==='2'?(window.Semester2Bank?'115下學期・首版':'115下學期・準備中'):'上學期已上線課程'):worlds[world][0];
  el('backToGames').textContent=view==='course'?'返回首頁':'更換遊戲';el('backToGames').onclick=()=>show(view==='course'?'home':'games');
  semester.hidden=route!=='course';el('courseSemester').disabled=view!=='course';
  const pending=el('courseSemester').value==='2'&&!window.Semester2Bank;el('semesterNotice').hidden=!pending;next.hidden=view!=='course';next.disabled=pending;
  if(view==='course'){el('teacherSettings').hidden=false;el('teacherSettings').open=true;el('coursePicker').hidden=pending;el('courseSummary').hidden=pending;el('courseRangeTools').hidden=pending||!!MentalMath.pools[mode];}
  el('launchScope').hidden=view!=='launch';el('launchScope').textContent=route==='course'?(el('courseSummary').textContent||labels[mode]):'';
  el('homeLaunch').hidden=view!=='launch';el('courseChallenge').hidden=view!=='launch';el('proofLevelBox').hidden=world!=='proof'||view!=='launch'||route==='course';
  if(view==='launch'&&route==='course'){el('teacherSettings').hidden=true;el('lessonSummary').hidden=false;}
  else el('lessonSummary').hidden=true;
  for(const card of cards){const ok=allowed(card.dataset.adventure);card.hidden=!ok;card.disabled=!ok;card.querySelector('.gateStatus').textContent='選擇遊戲';}
  el('adventureHub').querySelector('h1').textContent=route==='course'?'選擇相容遊戲':'共用遊戲';
  el('adventureHub').querySelector('.hubBadge').textContent=route==='course'?'沿用剛才選好的範圍':'依遊戲選類別與難度';
  el('gameChoiceScope').textContent=route==='course'?(el('courseSummary').textContent||labels[mode]):'妙語、生活分貨與專業批改，不限出版社。';
  el('proofCompatibility').hidden=route!=='course'||allowed('proof');
  if(el('parkRelayButton')){el('parkRelayButton').hidden=view!=='launch'||!ParkRelay.supported();document.querySelector('.relayEntryNote').hidden=view!=='launch'||!ParkRelay.supported();}
  el('rankButton').hidden=true; // permanent homepage entry remains available even after non-ranked sorting
  if(view==='settings')syncSettings();busy=false;
 }
 function show(v){view=v;document.body.dataset.homeView=v;refresh();window.scrollTo(0,0);const focus=v==='course'?el('setupTitle'):v==='settings'?settings.querySelector('h1'):v==='launch'?el('setupTitle'):v==='games'?el('gameChoiceBack'):el('enterCourse');focus?.focus({preventScroll:true});}
 el('courseSemester').addEventListener('change',refresh);
 el('proofLevel').addEventListener('change',()=>{if(route==='shared'&&el('proofLevel').value==='lesson'){openCourse();el('courseSubject').value='zh';el('courseSubject').dispatchEvent(new Event('change'));if([...el('courseType').options].some(o=>o.value==='word')){el('courseType').value='word';el('courseType').dispatchEvent(new Event('change'));}}});
 const heading=el('adventureHub').querySelector('.hubHeading');heading.append(button('gameChoiceBack','返回',()=>{if(route==='course'){world='monster';el('world').value=world;newRound(courseMode);show('course');}else show('home');}));
 const scope=node('p','gameChoiceScope');heading.after(scope);const compatibility=node('p','proofCompatibility','小老師批改需選「國語・語詞／改錯」單一課程；不會自動更換你的範圍。');el('adventureHub').append(compatibility);
 const api={show,refresh,delay:n=>prefs.pace==='slow'?Math.max(n,1000):n};
 document.addEventListener('DOMContentLoaded',()=>{document.querySelector('.mentalGate')?.remove();el('parkCollectionButton')?.remove();refresh();});
 window.addEventListener('globalzhuyinchange',()=>{if(view==='settings')syncSettings();});
 show('home');return api;
})();

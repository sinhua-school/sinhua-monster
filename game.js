"use strict";
const $ = id => document.getElementById(id);
const labels = {mixed:"加減混合",add:"只練加法",sub:"只練減法",...ChapterMath.labels,...Mandarin.labels,...Polyphones.labels,...TermSubjects.labels,...Idioms.labels,...Sorting.labels,"proof-pro":"小老師專業批改・語境校對"};
const lastGradeMode = {g1:"mixed",g2:"g2kfinal",g3:"g3kfinal",g4:"g4",g5:"g5",g6:"g6"};
const lessonNames = ["拍拍手","這是誰的？","秋千","大個子，小個子","比一比","小路"];
const subjects = {strokes:"筆畫",radicals:"部首",paired:"筆畫＋部首",words:"造詞・看字配詞",polyphones:"多音字",zhmix:"混合題型"};
function chineseSubject(key) { return Object.keys(subjects).find(prefix => key.startsWith(prefix)); }
for (const [prefix, name] of Object.entries(subjects)) {
  if(prefix==="polyphones")continue;
  labels[prefix] = name+"・六課混合";
  lessonNames.forEach((lesson,i) => { labels[prefix+(i+1)] = name+"・第 "+(i+1)+" 課 "+lesson; });
}
let strokeStep = 0;
let lastMathMode = "mixed", lastStrokeMode = "strokes", lastRadicalMode = "radicals", lastPairedMode = "paired", lastWordMode = "words", lastPolyphoneMode = "polyphones";
const signs = {mixed:"±",add:"+",sub:"−"};
let mode = "mixed";
let questions, turn, answered, usedHelp, independent, completed, soundOn = false, audioContext;
let pendingMode = "";
let duration = 60, pendingDuration = 60;
let remaining = 60000, deadline = 0, advanceAt = 0;
const raceSizes = [1,2,3,4,5,10,20];
const timeLimits = [30,60,90,120];
let target = location.hash === "#race" ? 10 : 0;
let startedAt = 0, elapsedTenths = 0, readingPauseStart = 0, idiomReading=false, idiomPauseWall=0;
const secondsText = tenths => (tenths/10).toFixed(1)+" 秒";
function groupKey(r) { const base=r.target?"q"+r.target:"s"+r.duration;const sorting=r.world==='sorting'||!!Sorting.topics[r.mode]||(!r.mode&&world==='sorting');const settings=r.mode?r:Sorting.record();return sorting?'sort'+(settings.sortRules||1)+'-'+(settings.sortPace||'legacy')+'-'+base:base; }
function groupName() { if(Sorting.practice())return "不計時練習・"+target+" 件";const name=target ? target+" 題計時賽" : duration+" 秒挑戰";return world==='sorting'?name+"・"+({slow:"慢速",normal:"一般",fast:"快速"}[Sorting.record().sortPace]||"慢速"):name; }
let combo = 0, bestCombo = 0, mistakes = 0;
let reviewQuestions = [], reviewMode = false, lastCorrection = "";
// Rescue is a separate learning session; original scores remain immutable.
let rescue = null, rescueRoot = null, rescueBatch = [];
function rescueKey(q) { return q.id || JSON.stringify([q.character,q.radical,q.a,q.op,q.b,q.text,q.value,!!q.nextPart]); }
function rememberWrong(q) {
  if (!rescue || reviewMode) return;
  const key=rescueKey(q);
  if(!rescue.pending.has(key))rescue.pending.set(key,structuredClone(q));
}
function compatibleWorlds(current,key) {
  if(!['monster','tower','photo'].includes(current)||key==='proof-pro'||Idioms.modes[key]||Sorting.topics[key])return [];
  return ['monster','tower','photo'].filter(w=>w!==current);
}
let result = null, saved = false, saveError = "";
let playerName = "小勇士";
function upgradedRanking(m){return m==='proof-pro'||!!TermSubjects.units[m]||!!ChapterMath.units[m]||['mix','read'].includes(Mandarin.modes[m]?.type);}
const recordPrefix = "star-mail-combo-v1:";
function compareRecords(a,b) {
  if (a.target) return b.independent-a.independent || a.elapsedTenths-b.elapsedTenths;
  return b.independent-a.independent || b.completed-a.completed || b.bestCombo-a.bestCombo || a.mistakes-b.mistakes;
}
function readRecords() {
  const records = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(recordPrefix)) continue;
      try {
        const r = JSON.parse(localStorage.getItem(key));
        if (r && typeof r.id === "string" && typeof r.name === "string" &&
            r.name.length <= 12 && Object.hasOwn(labels,r.mode) && (r.target == null || r.target === 0 ? timeLimits.includes(r.duration) : raceSizes.includes(r.target) && r.completed === r.target && Number.isSafeInteger(r.elapsedTenths) && r.elapsedTenths >= 0) &&
            [r.completed,r.independent,r.bestCombo,r.mistakes].every(n=>Number.isInteger(n)&&n>=0) &&
            r.bestCombo <= r.independent && r.independent <= r.completed && Number.isFinite(r.date)) {if((!Object.hasOwn(ChapterMath.labels,r.mode)||r.quickRules===1)&&(!r.mode.startsWith("words")||r.wordRules===2)&&(!r.mode.startsWith("polyphones")||r.polyphoneRules===3)&&(!["mix","compose","poly"].includes(Mandarin.modes[r.mode]?.type)||r.vocabRules===1)){if(!upgradedRanking(r.mode)||r.curriculumRules===2)records.push(r);}}
      } catch {}
    }
    return {records,error:""};
  } catch { return {records:[],error:"這個瀏覽器無法讀取排名紀錄。"}; }
}
function resetRankingRecords(){
  const keys=[];
  try{
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if(key&&key.startsWith(recordPrefix))keys.push(key);
    }
  }catch{return {ok:false,removed:0,failed:0};}
  let removed=0,failed=0;
  for(const key of keys){try{localStorage.removeItem(key);removed++;}catch{failed++;}}
  return {ok:failed===0,removed,failed};
}
function saveResult() {
  if (saved || !result || reviewMode || Sorting.practice()) return;
  try {
    localStorage.setItem(recordPrefix+result.id,JSON.stringify(result));
    saved = true;
    saveError = "";
  } catch { saveError = "成績尚未儲存，請按「重試儲存」。"; }
}
function setPlayControls(playing) {
  Family.playing(playing);
  document.body.classList.toggle("inChallenge",playing);
  const inGame=playing || phase === "finished";
  document.body.classList.toggle("gameScreen",inGame);
  $("homeScreen").hidden=inGame;
  $("gameScreen").hidden=!inGame;
  $("gameHeading").hidden=!inGame;
  if(inGame){$("activeGameName").textContent=worlds[world][0];$("activeGameScope").textContent=$("scope").textContent;}

  for (const id of ["rangeButton","world","gradeSelect","modeButton","help","rankButton","termEdition","termUnit","proofLevel","mathSubject","strokeSubject","radicalSubject","pairedSubject","wordSubject","polyphoneSubject"]) $(id).disabled = playing;
  $("teacherSettings").hidden=playing;
  $("upperMenu").hidden = playing || world==="idiom";
  $("idiomMenu").hidden=world!=="idiom"||playing;
  $("rangeButton").parentElement.hidden=playing;
  $("playerEntry").hidden = playing || phase === "finished";
}

const beasts = [4,5,6,5,6,7].map(hp=>({hp}));
function subjectOpponent(index){
 const chinese=!!chineseSubject(mode)||!!Mandarin.modes[mode]||!!Idioms.modes[mode];
 const termSubject=TermSubjects.units[mode]?.subject;
 if(termSubject){const science=termSubject==='science';const names=science?['觀察怪','實驗怪','推理怪','探索怪','科學怪','自然魔王']:['時空怪','地圖怪','文化怪','生活怪','公民怪','社會魔王'];return {...beasts[index],name:names[index],subject:science?'自然':'社會',symbol:(science?['光','力','水','電','生','科']:['史','地','文','家','民','社'])[index]};}
 const names=chinese?["錯字怪","亂音怪","部首怪","筆畫怪","詞語怪","語文魔王"]:["迷糊數字怪","加減怪","缺數怪","算式怪","觀念怪","數學魔王"];
 return {...beasts[index],name:names[index],subject:chinese?"國語":"數學",symbol:chinese?["字","音","部","畫","詞","文"][index]:["？","±","□","＝","！","數"][index]};
}
let defeated = 0;
let health = beasts[0].hp;

function renderOpponent() {
  const index = defeated % beasts.length;
  const beast = subjectOpponent(index);
  $("arena").dataset.beast = String(index);
  $("arena").dataset.subject=beast.subject;
  const enemy=$("arena").querySelector(".beastImage");
  enemy.replaceChildren();
  enemy.style.backgroundPosition=(index*20)+"% "+(beast.subject==="國語"?100:50)+"%";
  enemy.setAttribute('aria-label',beast.subject+'關卡怪獸：'+beast.name);
  Family.renderHero();
  $("stage").textContent = "第 "+(defeated+1)+" 隻";
  $("beastName").textContent = beast.name;
  $("hpLabel").textContent = health+" / "+beast.hp;
  $("hpBar").setAttribute("aria-valuemax",beast.hp);
  $("hpBar").setAttribute("aria-valuenow",health);
  $("hpBar").firstElementChild.style.width = (100*health/beast.hp)+"%";
  $("defeated").textContent = defeated;
}

function attack() {
  const critical = combo > 0 && combo % 3 === 0;
  const damage = critical ? 3 : 1;
  const target = subjectOpponent(defeated % beasts.length);
  const attacker=Family.strike(critical);
  const label = attacker+(critical ? "使出連擊重擊" : "出招命中");
  health = Math.max(0,health-damage);
  const knockedOut = health === 0;
  if(window.Adventure) Adventure.hit(critical,knockedOut,combo);
  if (knockedOut) {
    defeated++;
    health = beasts[defeated % beasts.length].hp;
    $("battleMessage").textContent = label+"！擊敗"+target.name+"！";
  } else {
    $("battleMessage").textContent = label+"！"+target.name+"體力減 "+damage+"。";
  }
  renderOpponent();
  const hit = $("hitText");
  hit.textContent = knockedOut ? "新怪獸登場！" : critical ? "重擊 −3" : "−1";
  hit.className = critical ? "hitText critical" : "hitText";
  if (hit.animate && !document.body.classList.contains("reducedEffects") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const animation of hit.getAnimations()) animation.cancel();
    hit.animate([{opacity:1,transform:"translateY(4px) scale(0.92)"},{opacity:1,offset:0.65,transform:"translateY(-4px) scale(1.06)"},{opacity:0,transform:"translateY(-18px)"}],{duration:480});
  }
  return critical;
}

let phase = "ready";

const icon = name => '<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';

// 康軒一上舊題庫的題型分開保存，混合入口只引用原題，不重寫答案。
const firstMixedTypes=['strokes','radicals','words','polyphones'];
const firstMixedLessons=lessonNames.map((_,i)=>String(i+1));
function firstMixedHasQuestions(lessons,types){
  return lessons.some(n=>types.some(type=>type==='polyphones'?
    Polyphones.defaultKeys.some(k=>String(Polyphones.metadata[k].lesson)===n):
    type==='words'?!!FirstWords.pools[Number(n)-1]?.length:!!strokeLessons[Number(n)-1]?.length));
}
function firstMixedDeck(lessons,types,previous){
  // 每種題型輪流取題，並在題型內平衡課次；沒有多音字的課次不跨課補題。
  const groups=types.map(type=>lessons.map(n=>type==='polyphones'?
    Polyphones.deckForKeys(Polyphones.defaultKeys.filter(k=>String(Polyphones.metadata[k].lesson)===n),previous):
    makeDeck(type+n,previous,true)));
  return Practice.balanced(groups,previous);
}
function makeDeck(selectedMode,previousChar,skipRange=false) {
  if(Sorting.topics[selectedMode])return Sorting.deck(selectedMode,previousChar);
  if(Idioms.modes[selectedMode])return Idioms.deck(selectedMode,previousChar);
  if(selectedMode==="proof-pro")return Proofreading.proDeck(previousChar);
  if(!skipRange) { const custom=rangeDeck(selectedMode,previousChar); if(custom)return custom; }
  if(selectedMode.startsWith("zhmix"))return firstMixedDeck(selectedMode==="zhmix"?firstMixedLessons:[selectedMode.slice(5)],firstMixedTypes,previousChar);
  if(TermSubjects.units[selectedMode])return TermSubjects.deck(selectedMode,previousChar);
  if (Mandarin.modes[selectedMode]) return Mandarin.makeDeck(selectedMode,previousChar);
  if (Object.hasOwn(ChapterMath.labels,selectedMode)) return ChapterMath.makeDeck(selectedMode,previousChar);
  if(selectedMode.startsWith("words"))return FirstWords.makeDeck(selectedMode,previousChar);
  if(selectedMode.startsWith("polyphones"))return Polyphones.makeDeck(selectedMode,previousChar);
  const subject = chineseSubject(selectedMode);
  if (!subject) return StarMath.makeRound(selectedMode);
  const chapters = selectedMode === subject ? strokeLessons.join("") : strokeLessons[Number(selectedMode.slice(subject.length))-1];
  const chars = Practice.order([...chapters].map(character=>({character,radical:subject==="radicals",nextPart:subject==="paired"})),previousChar).map(q=>q.character);
  return chars.map(character => {
    if (subject === "radicals") return makeRadicalQuestion(character);
    const value = strokeForms[character].length;
    const distractors = StarMath.shuffle([value-2,value-1,value+1,value+2].filter(n=>n>0));
    const question = {character,value,options:StarMath.shuffle([value,...distractors.slice(0,2)])};
    if (subject === "paired") question.nextPart = makeRadicalQuestion(character);
    return question;
  });
}

function makeRadicalQuestion(character) {
  const value = radicalByCharacter[character];
  const others = StarMath.shuffle(radicalChoices.filter(r => r !== value));
  return {character,radical:true,value,options:StarMath.shuffle([value,...others.slice(0,2)])};
}

function paintGlyph(q,step) {
  const strokes = strokeForms[q.character].map((path,i) => {
    const fill = !step || i < step-1 ? "#183e40" : i === step-1 ? "#ba4935" : "#e4e1d6";
    return '<path fill="'+fill+'" d="'+path+'"/>';
  });
  $("equation").innerHTML = '<svg class="glyph" viewBox="0 0 248 272" aria-hidden="true">'+strokes.join("")+'</svg>';
  $("equation").setAttribute("aria-label","「"+q.character+"」"+(q.radical ? "是哪一部？" : "共有幾畫？"));
}

function showStrokeStep(step) {
  const q = questions[turn];
  strokeStep = Math.min(q.value,Math.max(1,step));
  paintGlyph(q,strokeStep);
  $("strokeNumber").textContent = "第 "+strokeStep+" 筆";
  $("previousStroke").disabled = strokeStep === 1;
  $("nextStroke").disabled = strokeStep === q.value;
}

const zhPreferenceKey = "grade-mandarin-last-v1";
let zhPrefs = {};
try { zhPrefs = JSON.parse(localStorage.getItem(zhPreferenceKey)) || {}; } catch {}
function setOptions(id, entries, selected) {
  const select = $(id);
  select.replaceChildren(...entries.map(([value,label])=>new Option(label,value)));
  select.value = selected;
}
function syncSubjects(grade) {
  $('gradeSelect').parentElement.hidden=world==='idiom';
  $('sortingMenu').hidden=world!=='sorting';
  if(world==='sorting'){Sorting.sync(mode);return;}
  const legacy=grade==='g1'&&!Mandarin.modes[mode]&&!ChapterMath.units[mode];
  for(const o of $('upperSubject').options)o.hidden=(['science','social'].includes(o.value)&&Number(grade.slice(1))<3)||(o.value==='legacy'&&grade!=='g1');
  $('firstGradeSubjects').hidden=!legacy||world==='idiom';
  $('courseNotice').textContent=LowerCurriculum.notice(mode);
  if(world==='idiom'){Idioms.sync(mode);$('upperMenu').hidden=true;return;}
  $('idiomMenu').hidden=true;
  if(legacy){$('upperMenu').hidden=false;$('upperSubject').value='legacy';$('zhMenu').hidden=true;$('mathMenu').hidden=true;$('termMenu').hidden=true;return;}

  $("termMenu").hidden=!TermSubjects.units[mode];
  if(TermSubjects.units[mode]){TermSubjects.sync(mode);return;}
  const zh = Mandarin.modes[mode];
  $("upperMenu").hidden = false;
  $("upperSubject").value = zh ? "zh" : "math";
  $("zhMenu").hidden = !zh;
  $("mathMenu").hidden=!!zh;
  if (!zh) {
    const edition=ChapterMath.units[mode]?.edition || 'quick';
    setOptions('mathEdition',[...(Number(grade.slice(1))>=4?[['quick','原有單項練習']]:[]),...Object.entries(ChapterMath.editions).filter(([key])=>key.startsWith(grade))],edition);
    const entries=Object.entries(ChapterMath.labels).filter(([key])=>edition==='quick'?key.startsWith(grade)&&!ChapterMath.units[key]:ChapterMath.units[key]?.edition===edition);
    setOptions('mathUnit',entries,mode);
    $('mathUnit').disabled=!!activeRange(mode);
    return;
  }
  const {lesson,type}=zh;
  const available=Object.values(Mandarin.lessons).filter(l=>l.grade===grade);
  const publishers=[...new Set(available.map(l=>l.publisher))];
  setOptions("publisher",publishers.map(p=>[p,Mandarin.publishers[p]]),lesson.publisher);
  setOptions("zhLesson",available.filter(l=>l.publisher===lesson.publisher).map(l=>[l.key,"第"+l.num+"課 "+l.title]),lesson.key);
  setOptions("zhType",Mandarin.availableTypes(lesson),type);
  zhPrefs[grade]=mode;
  zhPrefs.last=mode;
  try { localStorage.setItem(zhPreferenceKey,JSON.stringify(zhPrefs)); } catch {}
}
function newRound(selectedMode, keepRescue=false) {
  if(reviewMode && rescue){target=rescue.target;duration=rescue.duration;}
  if(!keepRescue)rescue=null;
  rescueRoot=null;rescueBatch=[];
  if(world==='sorting'){Sorting.configure();selectedMode=Sorting.resolve(selectedMode,$('gradeSelect').value||'g1');if(target)target=target<=10?10:20;}
  else if(world==='idiom'){selectedMode=Idioms.resolve(selectedMode);if(target)target=Math.min(target,Idioms.rows(selectedMode).length);}
  else {if(Idioms.modes[selectedMode]||Sorting.topics[selectedMode])selectedMode=LowerCurriculum.firstMath($('gradeSelect').value||'g1');if(target&&target<5)target=5;}
  if(world!=='proof'&&MathVisual.modes[selectedMode]?.proof)selectedMode='g6visual-all';
  selectedMode=Proofreading.modeFor(selectedMode);
  if(!selectedMode||!labels[selectedMode])selectedMode='mixed';
  idiomReading=false;idiomPauseWall=0;document.body.classList.remove('idiomReading');$('idiomReview').hidden=true;$('idiomReview').setAttribute('aria-label','妙語意思與例句');
  Family.say("ready");

  reviewQuestions=[]; reviewMode=false; lastCorrection="";
  mode = selectedMode;
  questions = makeDeck(mode);
  $("rangeSummary").textContent=rangeLabel(mode,activeRange(mode));
  $("lessonSummary").textContent=activeRange(mode)?rangeLabel(mode,activeRange(mode)):labels[mode];
  turn = 0;
  completed = 0;
  independent = 0;
  combo = 0; bestCombo = 0; mistakes = 0; result = null; saved = false; saveError = "";
  phase = "ready";
  const grade = (world==="idiom"||world==="sorting") ? ($("gradeSelect").value||"g1") : mode==="proof-pro"?"g4":(Idioms.modes[mode] || Mandarin.modes[mode] || TermSubjects.units[mode] || Object.hasOwn(ChapterMath.labels,mode)) ? mode.slice(0,2) : "g1";
  if(world!=="idiom"&&world!=="sorting")lastGradeMode[grade] = mode;
  syncSubjects(grade);
  $("zhLesson").disabled=!!activeRange(mode);
  $("zhType").disabled=!!activeRange(mode);
  $("gradeSelect").value = grade;
  $("firstGradeSubjects").hidden = grade !== "g1" || !!Mandarin.modes[mode] || !!ChapterMath.units[mode] || world==="idiom";
  $("mathNote").hidden = !["g6","g6length","g6area"].includes(mode);
  $("scope").textContent = FirstMath.labels[mode] ? "一年級・"+FirstMath.labels[mode] : ChapterMath.units[mode] ? ChapterMath.labels[mode] : ChapterMath.scopes[grade] || "10 以內加減法";
  if(MentalMath.pools[mode]||MathVisual.modes[mode]||TermSubjects.units[mode]||Idioms.modes[mode])$("scope").textContent=labels[mode];
  const mandarin = chineseSubject(mode);
  if (mandarin === "polyphones") lastPolyphoneMode = mode;
  else if (mandarin === "words") lastWordMode = mode;
  else if (mandarin === "paired") lastPairedMode = mode;
  else if (mandarin === "radicals") lastRadicalMode = mode;
  else if (mandarin && mandarin !== "zhmix") lastStrokeMode = mode;
  else if (!mandarin && grade==="g1"&&world!=="sorting") lastMathMode = mode;
  $("mathSubject").setAttribute("aria-pressed",String(!mandarin));
  $("strokeSubject").setAttribute("aria-pressed",String(mandarin === "strokes"));
  $("radicalSubject").setAttribute("aria-pressed",String(mandarin === "radicals"));
  $("pairedSubject").setAttribute("aria-pressed",String(mandarin === "paired"));
  $("wordSubject").setAttribute("aria-pressed",String(mandarin === "words"));
  $("polyphoneSubject").setAttribute("aria-pressed",String(mandarin === "polyphones"));
  if (mandarin) $("scope").textContent = mandarin==="polyphones" ? "康軒一上生字・多音字與輕聲" : "康軒一上・國語生字";
  $("introNote").textContent = mandarin === "zhmix" ? "輪流練習筆畫、部首、造詞及有收錄的多音字。" : mandarin === "polyphones" ? "看語詞，選出標記字的讀音。" : mandarin === "words" ? "選一個字，組成語詞。每次先練五題！" : mandarin === "paired" ? "先數筆畫，再找部首。兩步都答對，就能攻擊怪獸！" : mandarin === "radicals" ? "找出生字的部首。每 3 連擊發動重擊！" : mandarin ? "數一數這個字有幾畫。每 3 連擊發動重擊！" : "答對讓薪樺夥伴出招，每 3 連擊發動一次重擊！";
  if (Mandarin.modes[mode]) {
    const {lesson}=Mandarin.modes[mode];
    $("scope").textContent=labels[mode]+"・"+lesson.title;
    $("introNote").textContent="讀題後點選答案，連續答對就能累積連擊。";
  }
  setPlayControls(false);
  remaining = duration * 1000;
  elapsedTenths = 0; readingPauseStart=0;
  $("raceType").value = target ? "race" : "countdown";
  $("raceType").hidden = false;
  $("homeButton").hidden = phase === "ready";
  $("clock").setAttribute("aria-label",target ? "已用秒數" : "剩餘秒數");
  advanceAt = 0;
  if(activeRange(mode)) $("scope").textContent=rangeLabel(mode,activeRange(mode));
  $("modeName").textContent = (activeRange(mode)?"自訂範圍":labels[mode])+"・"+(target ? target+" 題" : duration+" 秒");
  $("modeButton").setAttribute("aria-label","挑戰設定，目前是"+(activeRange(mode)?"自訂範圍":labels[mode])+"，"+groupName());
  defeated = 0;
  health = beasts[0].hp;
  renderOpponent();
  resetWorld();
  if(questions.length)showQuestion();
  $("equation").classList.remove("chapterQuestion");
  $("equation").classList.remove("wordPair");
  $("equation").innerHTML = '<span class="readyTitle">準備好了嗎？</span>';
  $("equation").setAttribute("aria-label","準備好了嗎？");
  $("choices").hidden = true;
  $("hintButton").hidden = true;
  $("position").lastElementChild.textContent = groupName();
  feedback((mode.startsWith("words")||mode.startsWith("polyphones"))&&target ? "慢慢選，完成 "+target+" 題。" : target ? "答對 "+target+" 題就停錶，看看你用了幾秒！" : "按下開始，倒數就會開始。");
  if(!questions.length)feedback("這個範圍目前沒有可用題目，請重新選擇範圍。");
  $("next").textContent = "開始挑戰";
  $("next").hidden = false;
  Proofreading.syncControls();
  if(world==='idiom'){Idioms.sync(mode);$("upperSubject").disabled=true;$("rangeButton").disabled=true;$("courseNotice").textContent="讀意思與例句時會暫停計時；點下一題再繼續。";}
  Sorting.sync(mode);
  updateProgress();
  window.CoursePicker?.sync();
  if(!questions.length)$("lessonSummary").textContent="這個範圍目前沒有可用題目，請重新選擇範圍。";
}
function updateProgress() {
  $("count").textContent = completed;
  $("combo").textContent = combo;
  $("bestCombo").textContent = bestCombo;
  $("comboBar").classList.toggle("onfire",combo >= 3);
  $("comboMilestone").textContent = world==="sorting" ? (bestCombo>=9?"超級配送車已解鎖":"最高連擊達 "+(3*(Math.floor(bestCombo/3)+1))+"，配送車升級") : "再 "+(3-combo%3)+" 題"+worlds[world][2];
  updateClock();
}
function updateClock() {
  const seconds = Math.ceil(remaining / 1000);
  if(Sorting.practice())$("clock").setAttribute("aria-label","不計時練習");
  const display = Sorting.practice() ? "不計時" : target ? secondsText(elapsedTenths) : seconds+" 秒";
  if ($("clock").textContent !== display) $("clock").textContent = display;
  $("clock").classList.toggle("urgent",!target && phase === "playing" && seconds <= 10);

}
function start() {
  if(!questions.length){feedback("這個範圍目前沒有可用題目，請重新選擇範圍。");return;}
  if(world==='sorting'&&!Sorting.beforeStart(start))return;
  if(!reviewMode)questions=Practice.prioritize(questions);
  GameAudio.unlock();GameAudio.play("start");
  Family.say("start");
  phase = "playing";
  if(!reviewMode)rescue={pending:new Map(),rescued:0,target,duration,originId:typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Date.now()+"-"+Math.random().toString(36).slice(2)};
  playerName = $("playerName").value.trim().slice(0,12) || "小勇士";
  setPlayControls(true);
  startedAt = performance.now();
  deadline = Date.now() + duration * 1000;
  $("raceType").hidden = true;
  $("homeButton").hidden = false;
  $("choices").hidden = false;
  $("hintButton").hidden = false;
  showQuestion();
  window.scrollTo(0,0);
  $("gameScreen").setAttribute("tabindex","-1");
  $("gameScreen").focus({preventScroll:true});
}
function tick() {
  if (phase !== "playing" || idiomReading) return;
  const now = Date.now();
  if (target) elapsedTenths = Math.floor(((readingPauseStart||performance.now())-startedAt)/100);
  else remaining = Math.max(0,deadline-now);
  updateClock();
  if (!target && remaining === 0) { finish(); return; }
  if (answered && now >= advanceAt) {
    if(target && completed===target){finish();return;}
    if(target && readingPauseStart)startedAt+=performance.now()-readingPauseStart;
    readingPauseStart=0;
    turn++;
    if (turn === questions.length) { questions = makeDeck(mode,Practice.id(questions[turn-1])); turn = 0; }
    showQuestion();
  }
}
function feedback(message, kind="") {
  $("prompt").className = "prompt "+kind;
  if (phase === "playing" && questions[turn]?.wordPractice) $("prompt").innerHTML = WordZhuyin.html(message,questions[turn]?.polyphone?{...questions[turn],hideTarget:true}:undefined);
  else $("prompt").textContent = message;
}
function showQuestion(continuing=false) {
  Family.question();
  $("idiomReview").hidden=true;$("buddyHint").disabled=false;
  const q = questions[turn];
  if(!continuing)rescueRoot=structuredClone(q);
  if(phase==="playing"&&!continuing&&!reviewMode) Practice.mark(q);
  $("equation").classList.toggle("zhQuestion",!!Mandarin.modes[mode] || !!q.wordPractice);
  $("equation").classList.toggle("wordQuestion",!!q.wordPractice);
  $("equation").classList.toggle("wordPair",!!q.simpleWord || !!q.polyphone || !!q.upperCompose);
  $("choices").classList.toggle("wordPairChoices",!!q.simpleWord || !!q.polyphone || !!q.upperCompose);
  $("choices").classList.toggle("upperComposeChoices",!!q.upperCompose);
  $("choices").classList.toggle("zhChoices",!!Mandarin.modes[mode] || !!q.wordPractice);
  answered = false;
  if (!continuing) usedHelp = false;
  $("hintButton").setAttribute("aria-controls",q.character && !q.radical ? "strokeSteps" : "hint");
  $("position").lastElementChild.textContent = target ? "第 "+(completed+1)+"／"+target+" 題" : "第 "+(completed+1)+" 題";
  strokeStep = 0;
  $("strokeSteps").hidden = true;
  $("equation").classList.toggle("chapterQuestion",!!q.advanced);
  $("choices").classList.toggle("chapterChoices",!!q.advanced);
  $("choices").classList.toggle("formulaChoices",!!ChapterMath.labels[mode] && q.options.some(option=>String(option).length>=8));
  if (q.sorting) {
    // The cargo DOM is retained between turns to avoid flashing.
  } else if (q.advanced) {
    $("equation").innerHTML = q.wordPractice ? WordZhuyin.html(q.text,q.polyphone?{...q,hideTarget:true}:q) : ChapterMath.html(q.text);
    $("equation").setAttribute("aria-label",q.text+"，"+q.prompt);
  } else if (q.character) {
    paintGlyph(q,0);
  } else {
    $("equation").innerHTML = '<span>'+q.a+'</span><span class="op">'+q.op+'</span><span>'+q.b+'</span><span class="op">=</span><span class="unknown">?</span>';
    $("equation").setAttribute("aria-label",q.a+(q.op === "+" ? " 加 " : " 減 ")+q.b+" 等於多少？");
  }
  $("hint").hidden = true;
  $("hintButton").setAttribute("aria-expanded","false");
  $("hintButton").lastElementChild.innerHTML = q.wordPractice ? WordZhuyin.html("看提示") : "看提示";
  $("next").hidden = true;
  feedback(q.advanced ? q.prompt : continuing ? "筆畫答對了！第 2 步：找部首。" : q.nextPart ? "第 1 步：這個字共有幾畫？" : q.radical ? "這個字是哪一部？" : q.character ? "這個字共有幾畫？" : "點一下正確的答案");
  $("choices").replaceChildren(...q.options.map(option => {
    const button = document.createElement("button");
    button.className = "choice";
    if (q.advanced) {
      button.innerHTML = q.polyphone ? WordZhuyin.soundHTML(option) : q.wordPractice ? WordZhuyin.html(option,(q.simpleWord||q.upperCompose)&&option===q.value?{targetCharacter:option,fullWord:q.fullWord}:undefined) : ChapterMath.html(option);
      button.setAttribute("aria-label",String(option));
    } else {
      button.textContent = q.radical ? option+"部" : q.character ? option+" 畫" : option;
    }
    button.onclick = () => choose(option,button);
    return button;
  }));
  Proofreading.render(q);
  Idioms.render(q);
  Sorting.render(q);
  MathVisual.render(q);
  QuestionBankTime.render(q);
  window.Semester2Bank?.render(q);
  fitAnswerChoices();
}
function setHint(open,automatic=false) {
  const q = questions[turn];
  $("hint").hidden = !open || (!!q.character && !q.radical);
  $("strokeSteps").hidden = !open || !q.character || !!q.radical;
  $("hintButton").setAttribute("aria-expanded",String(open));
  $("hintButton").lastElementChild.innerHTML = q.wordPractice ? WordZhuyin.html(open ? "收起提示" : "看提示") : open ? "收起提示" : "看提示";
  if (!open) {
    if (q.character && strokeStep) paintGlyph(q,0);
    return;
  }
  if (!answered) {
    if(!automatic){GameAudio.play("hint");Family.say("hint");}
    if(!reviewQuestions.some(item=>Practice.id(item)===Practice.id(q)))reviewQuestions.push(structuredClone(q));
    usedHelp = true; combo = 0; updateProgress(); }
  $("frame").hidden = !!q.radical || !!q.advanced;
  if (q.advanced) {
    if(q.wordPractice) $("hintText").innerHTML = WordZhuyin.html(q.hint);
    else $("hintText").textContent = q.hint;
    return;
  }
  if (q.radical) {
    $("hintText").textContent = radicalClue(q.character);
    return;
  }
  if (q.character) {
    showStrokeStep(strokeStep || 1);
    return;
  }
  $("hintText").textContent = q.op === "+" ? "先放 "+q.a+" 顆，再放 "+q.b+" 顆。一共有幾顆？" : "原有 "+q.a+" 顆，劃掉 "+q.b+" 顆。還剩幾顆？";
  $("frame").replaceChildren(...Array.from({length:10},(_,i) => {
    const cell = document.createElement("span");
    let type = "cell";
    if (q.op === "+") {
      if (i < q.a) type += " dot";
      else if (i < q.value) type += " dot extra";
    } else if (i < q.a) {
      type += " dot"+(i >= q.value ? " removed" : "");
    }
    cell.className = type;
    return cell;
  }));
}
function correctionText(q) {
  const reason=q.character ? q.radical ? radicalClue(q.character) : "依標準筆順逐筆數，共 "+q.value+" 畫。" : q.explanation || q.hint;
  if(q.simpleWord||q.polyphone)return "一起讀："+q.fullWord;
  return "正確答案："+q.value+"。"+(reason||"");
}
function choose(value,button) {
  tick();
  if (phase !== "playing" || answered || button.disabled || !button.isConnected) return;
  const q = questions[turn];
  if (value !== q.value) {
    rememberWrong(rescueRoot || q);
    if (!reviewQuestions.some(item=>JSON.stringify(item)===JSON.stringify(q))) reviewQuestions.push(structuredClone(q));
    mistakes++;
    GameAudio.play("wrong");
    Family.say("retry");
    button.classList.add("wrong");
    button.disabled = true;
    feedback(q.advanced ? "看提示，再試一次。" : q.radical ? "看看提示，再找一次部首。" : q.character ? "跟著紅色筆畫，再數一次。" : "看下面的點點，再試一次。","retry");
    setHint(true,true);
    return;
  }
  if (q.nextPart) {
    if(usedHelp)lastCorrection=correctionText(q)+"；部首："+q.nextPart.value;
    questions[turn] = q.nextPart;
    showQuestion(true);
    return;
  }
  answered = true;
  if (!usedHelp) {
    independent++;
    combo++;
    bestCombo = Math.max(bestCombo,combo);
  }
  completed++;
  Family.say(combo>1?"combo":"correct");
  const critical = reviewMode ? false : world === "monster" ? attack() : advanceWorld();
  GameAudio.play(critical?"combo":world==="monster"?"correct":world);
  updateProgress();
  for (const b of $("choices").children) b.disabled = true;
  const needsReading = q.simpleWord || q.polyphone || (usedHelp && (q.character || q.wordPractice || Mandarin.modes[mode]));
  if (needsReading) button.classList.add("correct");
  if (needsReading && !q.character && !q.advanced) {
    const solution = $("equation").lastElementChild;
    solution.textContent = value;
    solution.classList.add("known");
    $("equation").setAttribute("aria-label",q.a+(q.op === "+" ? " 加 " : " 減 ")+q.b+" 等於 "+value);
  }
  if (needsReading) feedback(combo > 1 ? combo+" 連擊！" : "答對了！","good");
  setHint(false);
  if(usedHelp && (q.character || q.wordPractice || Mandarin.modes[mode])) {
    lastCorrection=correctionText(q);
    feedback(lastCorrection,"good");
  }
  if(q.sorting){Sorting.complete(q,button);return;}
  if(q.idiom||q.mathVisual||q.semester2){
    idiomReading=true;idiomPauseWall=Date.now();readingPauseStart=performance.now();
    if(target)elapsedTenths=Math.floor((readingPauseStart-startedAt)/100);else remaining=Math.max(0,deadline-idiomPauseWall);
    updateClock();advanceAt=Infinity;if(q.semester2)Semester2Bank.review(q);else if(q.mathVisual)MathVisual.review(q);else Idioms.review(q);$('buddyHint').disabled=true;$('hintButton').hidden=true;
    $('next').hidden=false;$('next').textContent=target&&completed===target?'查看成績':'下一題';
    return;
  }
  if(q.proof){
    Proofreading.complete(q);
    if(target)readingPauseStart=performance.now();
    advanceAt=Date.now()+(window.HomeFlow?.delay(850)??850);
    tone([523.25,659.25]);
    return;
  }
  if(q.simpleWord||q.polyphone){
    $("equation").innerHTML=WordZhuyin.html(q.fullWord);
    $("equation").setAttribute("aria-label",q.fullWord);
    feedback("一起讀："+q.fullWord,"good");
    if(target)readingPauseStart=performance.now();
    advanceAt=Date.now()+(window.HomeFlow?.delay(usedHelp ? 1800 : 650)??(usedHelp ? 1800 : 650));
    tone([523.25,659.25]);
    return;
  }
  if (target && completed === target) { finish(); return; }
  advanceAt = Date.now() + (window.HomeFlow?.delay(usedHelp && (q.character || q.wordPractice || Mandarin.modes[mode]) ? 2200 : 80)??(usedHelp && (q.character || q.wordPractice || Mandarin.modes[mode]) ? 2200 : 80));
  tone(critical ? [587.33,783.99] : [523.25 + Math.min(combo,10)*25]);
}
function tone(notes) { /* Sound cues are dispatched once per game event by GameAudio. */ }
function modal(type,title,symbol) {
  $("dialog").dataset.kind=type;

  $("dialogTitle").textContent = title;
  $("dlgIcon").setAttribute("href","#i-"+symbol);
  $("dialogBody").replaceChildren();
  if (!$("dialog").open) $("dialog").showModal();
}
function mainAction(label,fn) {
  const b = document.createElement("button");
  b.className = "primary";
  b.textContent = label;
  b.onclick = fn;
  $("dialogBody").appendChild(b);
}
function showHelp() {
  modal("help",worlds[world][0]+"怎麼玩？","help");
  $("dialogBody").innerHTML = "<ol><li>選出答案，答對就讓怪獸減少 1 點體力。</li><li>第一次答對，連擊加 1。答錯或看提示會中斷連擊。</li><li>第 3、6、9……連擊發動重擊，一次減少 3 點體力。怪獸體力用完，下一隻立刻登場。</li><li>限時挑戰比答對題數。固定題數計時賽在最後一題答對時停錶，題型和題數相同才一起比秒數。</li></ol>";
  if (world !== "monster") $("dialogBody").innerHTML = "<p>"+worlds[world][1]+"</p><p>答錯或使用提示會中斷連擊。可選限時比題數，或固定題數比秒數。</p>"+(world==="tower"?"<p>不同年級可以在同一瀏覽器接著蓋。</p>":"");
  if (mode.startsWith("strokes")) {
    const info = document.createElement("p");
    info.className = "smallnote";
    info.textContent = "從落筆到提筆，算一畫。按「看提示」後，用「上一筆／下一筆」查看紅色筆畫。字形與筆順取自生字練習本所用的教育部標準字形。";
    $("dialogBody").appendChild(info);
  }
  if (mode.startsWith("paired")) {
    const note = document.createElement("p");
    note.className = "smallnote";
    note.textContent = "同一個字，先選筆畫數，再選部首。兩步都答對才算一題；兩步都獨立答對才加連擊。";
    $("dialogBody").appendChild(note);
  }
  if (mode.startsWith("radicals")) {
    const note = document.createElement("p");
    note.className = "smallnote";
    note.textContent = "看生字，選出它在字典裡的部首。例：「拍」左邊寫成「扌」，要選「手部」。部首依教育部《國字標準字體筆順學習網》。";
    $("dialogBody").appendChild(note);
  }
  mainAction("回去挑戰",()=>$("dialog").close());
}
function showModes() {
  pendingMode = mode;
  pendingDuration = duration;
  modal("mode","挑戰設定","tune");
  $("dialogBody").innerHTML = '<p class="smallnote">選好挑戰條件，再按「套用設定」。</p>';
  const scopeNote=document.createElement("p");
  scopeNote.textContent=activeRange(mode)?rangeLabel(mode,activeRange(mode)):labels[mode];
  $("dialogBody").append(scopeNote);
  const timerLabel = document.createElement("p");
  let pendingTarget = target;
  timerLabel.textContent = target ? "挑戰題數" : "挑戰時間";
  const timeOptions = document.createElement("div");
  timeOptions.className = "timeOptions";
  timeOptions.setAttribute("role","group");
  timeOptions.setAttribute("aria-label",timerLabel.textContent);
  for (const value of (target ? (world==="idiom"?raceSizes.filter(n=>n<=Idioms.rows(mode).length):world==="sorting"?[10,20]:world==="photo"?[5,10,12,20,24]:[5,10,20]) : timeLimits)) {
    const button = document.createElement("button");
    button.textContent = value+(target ? " 題" : " 秒");
    button.setAttribute("aria-pressed",String(value === (target || pendingDuration)));
    button.onclick = () => {
      if (target) pendingTarget = value;
      else pendingDuration = value;
      for (const item of timeOptions.children) item.setAttribute("aria-pressed",String(item === button));
    };
    timeOptions.appendChild(button);
  }
  $("dialogBody").append(timerLabel,timeOptions);
  mainAction("套用設定",() => {
    $("dialog").close();
    duration = pendingDuration;
    target = pendingTarget;
    newRound(pendingMode);
  });
}
function finish() {
  if (phase !== "playing") return;
  phase = "finished";
  if(reviewMode && rescue){
    for(const key of rescueBatch.slice(0,completed))if(rescue.pending.delete(key)){rescue.rescued++;if(typeof ParkCollection!=="undefined")ParkCollection.correct(rescue.originId,key);}
    rescueBatch=[];
  }
  Family.say("finish");
  GameAudio.play("finish");
  setPlayControls(false);
  $("homeButton").hidden = phase === "ready";
  $("raceType").hidden = false;
  result = {
    id: typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Date.now()+"-"+Math.random().toString(36).slice(2),
    rangeKey:rangeIdentity(activeRange(mode)),rangeLabel:rangeLabel(mode,activeRange(mode)),
    curriculumRules:upgradedRanking(mode)?2:undefined,
    ...(world==='sorting'?Sorting.record():{}),quickRules:Object.hasOwn(ChapterMath.labels,mode)?1:undefined, wordRules:mode.startsWith("words")?2:undefined, polyphoneRules:mode.startsWith("polyphones")?3:undefined, vocabRules:["mix","compose","poly"].includes(Mandarin.modes[mode]?.type)?1:undefined, name:playerName, mode, duration, target, elapsedTenths, completed, independent, bestCombo, mistakes, defeated, world, date:Date.now()
  };
  if(typeof ParkCollection!=="undefined")ParkCollection.settle(result,reviewMode);
  saveResult();
  remaining = 0;
  advanceAt = 0;
  updateProgress();
  for (const button of $("choices").children) button.disabled = true;
  $("hintButton").hidden = true;
  $("hint").hidden = true;
  $("strokeSteps").hidden = true;
  $("next").hidden = false;
  $("next").textContent = "查看成績";
  feedback(Sorting.practice() ? "完成 "+completed+" 件配送！" : target ? "完成 "+target+" 題！用時 "+secondsText(elapsedTenths) : "時間到！你答對了 "+completed+" 題。","good");
  showResults();
  tone([523.25,659.25,783.99]);
}
function showResults() {
  modal("finish",target ? target+" 題完成！" : world !== "monster" ? worlds[world][0]+"挑戰完成！" : "擊敗 "+defeated+" 隻怪獸！","star");
  $("dialogBody").innerHTML =
    '<p class="smallnote">'+groupName()+'・'+(reviewMode?'錯題複習':activeRange(mode)?'自訂範圍':labels[mode])+'</p>'+
    (target && !Sorting.practice() ? '<div class="summaryList"><span>完成時間</span><b>'+secondsText(elapsedTenths)+'</b></div>' : '')+
    '<div class="summaryList"><span>答對總題數</span><b>'+completed+' 題</b></div>'+
    '<div class="summaryList"><span>自己一次答對</span><b>'+independent+' 題</b></div>'+
    '<div class="summaryList"><span>看提示後答對</span><b>'+(completed-independent)+' 題</b></div>';
  if (world !== "monster") {
    const art = $("worldScene").cloneNode(true);
    art.removeAttribute("id");
    art.classList.add("resultArt");
    art.setAttribute("aria-label",$("beastName").textContent);
    $("dialogBody").appendChild(art);
    const caption = document.createElement("p");
    caption.textContent = world === "sorting" ? "本局配送 "+completed+" 件・首次答對 "+independent+" 件・提示／訂正完成 "+(completed-independent)+" 件" : world === "idiom" ? "本局學會 "+completed+" 題妙語" : world === "proof" ? "本局完成 "+completed+" 題批改" : world === "photo" ? "本局揭曉 "+Math.floor(completed/PHOTO_TILES)+" 張・目前照片揭開 "+openTiles.length+"／"+PHOTO_TILES+" 格" : "本局增加 "+completed+" 塊・目前堆到 "+tower.blocks+" 塊高";
    $("dialogBody").appendChild(caption);
  }
  const rangeNote=document.createElement("p");rangeNote.className="smallnote";rangeNote.textContent=result.rangeLabel||"預設範圍";$("dialogBody").appendChild(rangeNote);
  const stats = document.createElement("div");
  stats.innerHTML = '<div class="summaryList"><span>最高連擊</span><b>'+bestCombo+' 題</b></div>'+
    '<div class="summaryList"><span>答錯次數</span><b>'+mistakes+' 次</b></div>';
  $("dialogBody").appendChild(stats);
  const notice = document.createElement("p");
  notice.className = "smallnote";
  const board = readRecords();
  const same = board.records.filter(r=>r.mode===mode && (r.rangeKey||"")===(result.rangeKey||"") && groupKey(r)===groupKey(result));
  const place = 1+same.filter(r=>compareRecords(r,result)<0).length;
  const stampNote=document.createElement("p");stampNote.className="parkResultNotice";stampNote.textContent=typeof ParkCollection!=="undefined"?ParkCollection.notice():"";$("dialogBody").append(stampNote);
  notice.textContent = Sorting.practice() ? "練習完成！不計時、不列入排名。" : reviewMode ? "錯題複習完成，這局不列入競速排名。" : saveError || board.error || "已記錄，本機同組第 "+place+" 名。";
  $("dialogBody").appendChild(notice);
  if (!saved && !reviewMode && !Sorting.practice()) mainAction("重試儲存",()=>{ saveResult(); showResults(); });
  if(lastCorrection) {
    const line=document.createElement("p");line.className="correction";if(mode.startsWith("words")||mode.startsWith("polyphones"))line.innerHTML=WordZhuyin.html("最近訂正："+lastCorrection);else line.textContent="最近訂正："+lastCorrection;$("dialogBody").appendChild(line);
  }
  if (!reviewMode && rescue?.pending.size) {
    const heading=document.createElement("h3");heading.textContent="這次需要再練";$("dialogBody").appendChild(heading);
    for (const q of [...rescue.pending.values()].slice(0,3)) {
      const line=document.createElement("p");
      if(q.wordPractice) line.innerHTML=WordZhuyin.html(q.text+" → "+correctionText(q));
      else line.textContent=(q.text || q.character || q.a+q.op+q.b)+" → "+correctionText(q);
      $("dialogBody").appendChild(line);
    }

  }
  if(!Sorting.practice())mainAction("查看排行榜",showLeaderboard);
  mainAction("再挑戰一次",() => { $("dialog").close(); newRound(mode); });
  if(window.Adventure) Adventure.results({completed,independent,bestCombo,mistakes,target,duration,world,reviewMode,elapsed:target&&!Sorting.practice()?secondsText(elapsedTenths):null});
  renderLearningActions();
}
function beginRescue() {
  if(phase!=='finished'||!rescue?.pending.size)return;
  const entries=[...rescue.pending.entries()].slice(0,5);
  const retry=entries.map(([,q])=>structuredClone(q));
  $('dialog').close();newRound(mode,true);
  reviewMode=true;target=retry.length;questions=retry;rescueBatch=entries.map(([k])=>k);
  $('modeName').textContent='錯題救援・'+target+' 題';
  start();
}
function renderLearningActions() {
  const box=document.createElement('div');box.className='learningActions';
  const note=document.createElement('p');note.className='smallnote';
  if(reviewMode)note.textContent='本次救回 '+completed+' 題，累計救回 '+(rescue?.rescued||0)+' 題。原挑戰成績不變。';
  else note.textContent='完成後可以救回錯題，或保留範圍換個遊戲。';
  box.append(note);
  if(rescue?.pending.size){
    const button=document.createElement('button');button.type='button';button.className='tool';
    button.textContent='救回錯題（'+Math.min(5,rescue.pending.size)+' 題）';button.onclick=beginRescue;box.append(button);
    const count=document.createElement('p');count.className='smallnote';count.textContent='還有 '+rescue.pending.size+' 題，每批最多 5 題；只收錄答錯的題目。';box.append(count);
  }
  const compatible=compatibleWorlds(world,mode);
  if(compatible.length){
    const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='保留範圍，換個遊戲';details.append(summary);
    for(const w of compatible){const b=document.createElement('button');b.type='button';b.className='tool';b.textContent=worlds[w][0];b.onclick=()=>{
      if(phase!=='finished')return;
      $('dialog').close();world=w;$('world').value=w;newRound(mode);start();
    };details.append(b);}box.append(details);
  }else{const p=document.createElement('p');p.className='smallnote';p.textContent='這個題型需要專用玩法；換遊戲請回首頁重新選範圍。';box.append(p);}
  const actions=$('dialogBody').querySelector('.resultActions');
  if(actions)actions.after(box);else $('dialogBody').append(box);
}
function showLeaderboard() {
  modal("ranking","排行榜","star");
  const context=document.createElement("p");context.className="rankContext";
  context.textContent=labels[mode]+" · "+groupName();
  const scope=document.createElement("p");scope.className="rankScope";
  scope.textContent=activeRange(mode)?rangeLabel(mode,activeRange(mode)):"目前挑戰・本裝置前 10 筆";
  const data=readRecords(),key=rangeIdentity(activeRange(mode));
  const rows=data.records.filter(r=>r.mode===mode&&(r.rangeKey||"")===key&&groupKey(r)===groupKey({target,duration})).sort((a,b)=>compareRecords(a,b)||a.date-b.date||a.id.localeCompare(b.id));
  $("dialogBody").append(context,scope);
  if(data.error||!rows.length){
    const empty=document.createElement("p");empty.className="rankEmpty";
    empty.textContent=data.error||"還沒有成績，完成一次挑戰就能上榜！";
    $("dialogBody").append(empty);
  }else{
    const table=document.createElement("table");table.className="rankTable simpleRank";
    table.setAttribute("aria-label","目前挑戰排行榜");
    table.innerHTML="<thead><tr><th scope='col'>排名</th><th scope='col'>暱稱</th><th scope='col'>成績</th></tr></thead>";
    const body=document.createElement("tbody");let place=1;
    rows.slice(0,10).forEach((r,i)=>{
      if(i&&compareRecords(rows[i-1],r)!==0)place=i+1;
      const tr=document.createElement("tr");if(result&&r.id===result.id)tr.className="currentRecord";
      const rank=document.createElement("td");rank.className="rankNumber";rank.textContent=place;
      const name=document.createElement("td");name.className="rankName";name.textContent=r.name;
      if(result&&r.id===result.id){const badge=document.createElement("small");badge.className="rankBadge";badge.textContent="本次";name.append(badge);}
      const score=document.createElement("td");score.className="rankScore";
      score.textContent=r.independent+" 題";
      if(target){const time=document.createElement("small");time.className="rankTime";time.textContent=secondsText(r.elapsedTenths);score.append(time);}
      tr.append(rank,name,score);body.append(tr);
    });
    table.append(body);$("dialogBody").append(table);
    const note=document.createElement("p");note.className="rankScope";
    note.textContent=target?"題數＝一次答對；同題數比完成時間。":"題數＝一次答對；同分依完成題數、連擊、答錯次數排名。";
    $("dialogBody").append(note);
  }
  mainAction("繼續挑戰",()=>{ $("dialog").close(); if(phase==="finished")newRound(mode); });
}

let lastTarget = 10;
$("raceType").onchange = () => {
  if (target) lastTarget = target;
  target = $("raceType").value === "race" ? lastTarget : 0;
  newRound(mode);
};
function returnHome() {
  if ($("dialog").open) $("dialog").close();
  newRound(mode);
  window.Adventure?.showStep("games",false);
  window.scrollTo(0,0);
  document.querySelector("[data-adventure][aria-pressed=true]")?.focus({preventScroll:true});
}
$("homeButton").onclick = returnHome;
$("dialogHome").onclick = returnHome;
$("world").onchange = () => { world = $("world").value;if(world==="sorting")target=lastTarget=10; newRound(mode); };
$("sortingTopic").onchange=()=>newRound($("sortingTopic").value);
for(const id of ['sortingWarehouse','sortingLevel','sortingPlay','sortingPace'])$(id).onchange=()=>{
 const wh=$('sortingWarehouse').value,level=$('sortingLevel').value;
 if(!Sorting.available('',wh,level).length)$('sortingLevel').value=Sorting.available('',wh)[0][1].level;
 newRound(mode);
};
$("gradeSelect").onchange = () => {const g=$("gradeSelect").value;if(world==='sorting'){newRound(mode);return;}if(world==='idiom'){newRound(Idioms.first(g));return;}newRound((TermSubjects.units[mode]&&Number(g.slice(1))>=3?TermSubjects.first(g,TermSubjects.units[mode].subject):null)||lastGradeMode[g]||LowerCurriculum.firstMath(g));};
$("upperSubject").onchange = () => {
  const grade=$("gradeSelect").value;
  if(["science","social"].includes($("upperSubject").value)){newRound(TermSubjects.first(grade,$("upperSubject").value));return;}
  if ($("upperSubject").value==="legacy") {newRound("mixed");return;}
  if ($("upperSubject").value==="math") { newRound(LowerCurriculum.firstMath(grade)); return; }
  target=lastTarget=5;
  const remembered=zhPrefs[grade];
  newRound(Mandarin.modes[remembered]?.lesson.grade===grade ? remembered : LowerCurriculum.firstZh(grade));
};
$("publisher").onchange = () => {
  const {lesson,type}=Mandarin.modes[mode];
  const key=lesson.grade+"zh"+$("publisher").value+lesson.num;
  newRound(Mandarin.modes[key+"-"+type] ? key+"-"+type : Mandarin.modes[key+"-mix"]?key+"-mix":LowerCurriculum.firstZh(lesson.grade,$("publisher").value));
};
$("mathEdition").onchange=()=>newRound($("mathEdition").value==='quick'?$("gradeSelect").value:$("mathEdition").value+'final');
$("mathUnit").onchange=()=>newRound($("mathUnit").value);
$("zhLesson").onchange = () => {const key=$("zhLesson").value+'-'+$("zhType").value;newRound(Mandarin.modes[key]?key:$("zhLesson").value+'-mix');};
$("zhType").onchange = $("zhLesson").onchange;
$("mathSubject").onclick = () => { if (chineseSubject(mode)) newRound(lastMathMode); };
$("strokeSubject").onclick = () => { if (!mode.startsWith("strokes")) newRound(lastStrokeMode); };
$("radicalSubject").onclick = () => { if (!mode.startsWith("radicals")) newRound(lastRadicalMode); };
$("wordSubject").onclick = () => { if (!mode.startsWith("words")) {target=lastTarget=5;newRound(lastWordMode);} };
$("polyphoneSubject").onclick = () => {if(!mode.startsWith("polyphones")){target=lastTarget=5;newRound(lastPolyphoneMode);}};
$("pairedSubject").onclick = () => { if (!mode.startsWith("paired")) newRound(lastPairedMode); };
$("previousStroke").onclick = () => showStrokeStep(strokeStep-1);
$("nextStroke").onclick = () => showStrokeStep(strokeStep+1);
$("rankButton").onclick = showLeaderboard;
$("help").onclick = showHelp;
$("modeButton").onclick = showModes;
$("rangeButton").onclick = showRanges;
$("termEdition").onchange=()=>newRound($("termEdition").value+"mix");
$("termUnit").onchange=()=>newRound($("termUnit").value);
$("proofLevel").onchange=()=>newRound(mode);
$("idiomRuby").onchange=()=>{try{localStorage.setItem("sinhua-idiom-ruby",$("idiomRuby").checked?"on":"off");}catch{}};
try{$("idiomRuby").checked=localStorage.getItem("sinhua-idiom-ruby")!=="off";}catch{}
$("idiomCategory").onchange=()=>Idioms.changeCategory($("idiomCategory").value);
$("idiomLesson").onchange=()=>newRound($("idiomLesson").value);
$("hintButton").onclick = () => setHint($("hint").hidden && $("strokeSteps").hidden);
$("next").onclick = () => {
  if(idiomReading&&phase==='playing'){
    const delta=performance.now()-readingPauseStart;
    if(target)startedAt+=delta;else deadline+=Date.now()-idiomPauseWall;
    readingPauseStart=0;idiomPauseWall=0;idiomReading=false;
    if(target&&completed===target){finish();return;}
    advanceAt=Date.now();tick();$('hintButton').hidden=false;return;
  }
  if (phase === "ready") start();
  else if (phase === "finished") showResults();
};
$("dismiss").onclick = () => $("dialog").close();
$("dialog").addEventListener("click",e => { if (e.target === $("dialog")) $("dialog").close(); });
document.addEventListener("visibilitychange",tick);
setInterval(tick,25);
const initialSubject = window.location.hash.slice(1);
if(Sorting.topics[initialSubject]){Sorting.adopt(initialSubject);world="sorting";$("world").value=world;$("gradeSelect").value="g"+Sorting.topics[initialSubject].grades[0];target=10;}
const firstMode=Object.hasOwn(labels,initialSubject) ? initialSubject : !initialSubject && Mandarin.modes[zhPrefs.last] ? zhPrefs.last : "mixed";
if (Mandarin.modes[firstMode] || firstMode.startsWith("words") || firstMode.startsWith("polyphones")) target=lastTarget=5;
Family.init();
GameAudio.init();
try{$("reduceEffects").checked=localStorage.getItem("sinhua-reduced-effects")==="on";}catch{}
function syncEffects(){document.body.classList.toggle("reducedEffects",$("reduceEffects").checked);try{localStorage.setItem("sinhua-reduced-effects",$("reduceEffects").checked?"on":"off");}catch{}}
$("reduceEffects").onchange=syncEffects;syncEffects();
newRound(firstMode);

// Prefer wider answer rows before allowing a long answer to wrap.
function fitAnswerChoices(){
 const panel=$("choices"),buttons=[...panel.querySelectorAll(".choice")];
 if(!buttons.length||!panel.offsetWidth)return;
 if(world==="sorting"){panel.classList.remove("wideAnswerRows");return;}
 panel.classList.remove("wideAnswerRows");
 buttons.forEach(b=>b.classList.remove("allowAnswerWrap"));
 if(buttons.some(b=>b.scrollWidth>b.clientWidth+1))panel.classList.add("wideAnswerRows");
 buttons.forEach(b=>{if(b.scrollWidth>b.clientWidth+1)b.classList.add("allowAnswerWrap");});
}
window.addEventListener("resize",()=>requestAnimationFrame(fitAnswerChoices));
if(document.fonts)document.fonts.ready.then(()=>requestAnimationFrame(fitAnswerChoices));

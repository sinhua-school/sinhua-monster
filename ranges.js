"use strict";
const rangeStorageKey = "practice-ranges-v1";
let savedRanges = {};
try {
  const value=JSON.parse(localStorage.getItem(rangeStorageKey));
  if(value && typeof value==="object" && !Array.isArray(value)) savedRanges=value;
} catch {}
function rangeContext(selectedMode) {
  if(selectedMode.startsWith("zhmix"))return {
    key:"g1-kangxuan-mixed-v1",
    groups:[["課次",firstMixedLessons.map(n=>[n,"第 "+n+" 課 "+lessonNames[Number(n)-1]])],
      ["題型",[...firstMixedTypes,"paired"].map(t=>[t,subjects[t]])]],
    defaults:[selectedMode==="zhmix"?firstMixedLessons:[selectedMode.slice(5)],firstMixedTypes]
  };
  if(MathVisual.modes[selectedMode]){const entries=Object.entries(MathVisual.modes).filter(([k,v])=>!v.proof&&v.type!=="all").map(([k])=>[k,ChapterMath.labels[k]]);return {key:"g6visual-v1",groups:[["看圖題型",entries]],defaults:[selectedMode==="g6visual-all"?entries.map(([k])=>k):[selectedMode]]};}
  if(MentalMath.pools[selectedMode])return {key:selectedMode,groups:[["心算",[[selectedMode,ChapterMath.labels[selectedMode]]]]],defaults:[[selectedMode]]};
  if(TermSubjects.units[selectedMode]){const unit=TermSubjects.units[selectedMode];const entries=Object.entries(TermSubjects.units).filter(([,u])=>u.edition===unit.edition&&!u.mix).map(([k,u])=>[k,u.title]);return {key:unit.edition,groups:[["複習主題",entries]],defaults:[unit.mix?entries.map(([k])=>k):[selectedMode]]};}
  if(selectedMode.startsWith("polyphones")){
    const keys=Polyphones.keysFor(selectedMode);
    return {key:"polyphones-v2",groups:[
      ["課次（依生字出現的課次）",[2,3,4,5,6].map(n=>[String(n),"第 "+n+" 課 "+lessonNames[n-1]])],
      ["練習的字",Object.entries(Polyphones.metadata).map(([key,item])=>[key,item.character+"・第 "+item.lesson+" 課"+(item.kind==="常用"?"":"（"+item.kind+"）")])]
    ],defaults:[[...new Set(keys.map(key=>String(Polyphones.metadata[key].lesson)))],keys]};
  }
  const zh=Mandarin.modes[selectedMode];
  if(zh) {
    const lesson=zh.lesson;
    return {
      key:lesson.grade+"zh"+lesson.publisher,
      groups:[
        ["課次",Object.values(Mandarin.lessons).filter(l=>l.grade===lesson.grade&&l.publisher===lesson.publisher).map(l=>[l.key,"第 "+l.num+" 課 "+l.title])],
        ["題型",Object.entries(Mandarin.types).filter(([key])=>key!=="mix")]
      ],
      defaults:[[lesson.key],zh.type==="mix"?Object.keys(lesson.pools).filter(k=>lesson.pools[k]?.length):[zh.type]]
    };
  }
  if(ChapterMath.labels[selectedMode]) {
    const grade=selectedMode.slice(0,2);
    const unit=ChapterMath.units[selectedMode];
    if(unit){const entries=Object.entries(ChapterMath.units).filter(([,u])=>u.edition===unit.edition&&!u.mix).map(([key,u])=>[key,'第 '+u.num+' 單元 '+u.title]);return {key:unit.edition+'final',groups:[[unit.semester===2?'下學期單元':'期末單元',entries]],defaults:[unit.mix?entries.map(([k])=>k):[selectedMode]]};}
    const entries=Object.entries(ChapterMath.labels).filter(([key])=>key.startsWith(grade)&&key!==grade&&!ChapterMath.units[key]&&!MathVisual.modes[key]&&!MentalMath.pools[key]);
    return {key:grade,groups:[["數學單項",entries]],defaults:[selectedMode===grade?entries.map(([key])=>key):[selectedMode]]};
  }
  const subject=chineseSubject(selectedMode);
  if(subject) return {
    key:subject,groups:[["課次",lessonNames.map((name,i)=>[subject+(i+1),"第 "+(i+1)+" 課 "+name])]],
    defaults:[selectedMode===subject?lessonNames.map((_,i)=>subject+(i+1)):[selectedMode]]
  };
  return {key:"g1math",groups:[["運算", [["add","加法"],["sub","減法"]]]],defaults:[selectedMode==="mixed"?["add","sub"]:[selectedMode]]};
}
function zhRangeEmpty(selectedMode,groups){return !!Mandarin.modes[selectedMode]&&!groups[0].some(key=>groups[1].some(type=>Mandarin.lessons[key]?.pools[type]?.length));}
function activeRange(selectedMode) {
  if(world==="proof"||world==="sorting")return null;
  const context=rangeContext(selectedMode),range=savedRanges[context.key];
  if(!range || range.base!==selectedMode || !Array.isArray(range.groups) || range.groups.length!==context.groups.length) return null;
  const valid=range.groups.every((group,i)=>Array.isArray(group)&&group.length&&new Set(group).size===group.length&&group.every(id=>context.groups[i][1].some(([key])=>key===id)));
  const hasQuestions=valid&&!zhRangeEmpty(selectedMode,range.groups)&&(!selectedMode.startsWith("zhmix")||firstMixedHasQuestions(...range.groups));
  return valid && hasQuestions && (!selectedMode.startsWith("polyphones") || Polyphones.selectedKeys(range.groups).length) ? range : null;
}
function rangeIdentity(range) {
  return range ? JSON.stringify(range.groups.map(group=>[...group].sort())) : "";
}
function rangeLabel(selectedMode,range) {
  if(!range)return "預設範圍";
  const context=rangeContext(selectedMode);
  if(selectedMode.startsWith("polyphones")){
    const keys=Polyphones.selectedKeys(range.groups);
    const lessons=[...new Set(keys.map(key=>Polyphones.metadata[key].lesson))].sort();
    return "自訂範圍：第 "+lessons.join("、")+" 課／"+keys.map(key=>Polyphones.metadata[key].character).join("、");
  }
  return "自訂範圍："+context.groups.map(([,items],i)=>items.filter(([key])=>range.groups[i].includes(key)).map(([,label])=>label).join("、")).join("／");
}
function rangeDeck(selectedMode,previous) {
  const range=activeRange(selectedMode);
  if(!range)return null;
  if(selectedMode.startsWith("zhmix"))return firstMixedDeck(...range.groups,previous);
  if(selectedMode.startsWith("polyphones"))return Polyphones.deckForKeys(Polyphones.selectedKeys(range.groups),previous);
  if(Mandarin.modes[selectedMode])return CurriculumUpgrade.mandarinDeck(range.groups[0].map(k=>Mandarin.lessons[k]),range.groups[1],previous);
  if(TermSubjects.units[selectedMode])return CurriculumUpgrade.subjectDeck(range.groups[0],previous);
  if(ChapterMath.units[selectedMode])return CurriculumUpgrade.mathDeck(range.groups[0],previous);
  let groups;
  if(Mandarin.modes[selectedMode]) {
    groups=range.groups[0].map(key=>range.groups[1].map(type=>Mandarin.lessons[key].pools[type]).filter(p=>p?.length));
  } else if(TermSubjects.units[selectedMode]) {
    groups=range.groups[0].map(key=>[TermSubjects.pools[key]]);
  } else if(ChapterMath.labels[selectedMode]) {
    groups=range.groups[0].map(key=>[ChapterMath.pools[key]]);
  } else {
    groups=range.groups[0].map(key=>[makeDeck(key,previous,true)]);
  }
  return Practice.balanced(groups,previous);
}
function saveRanges() {
  try {localStorage.setItem(rangeStorageKey,JSON.stringify(savedRanges));}
  catch { $("rangeSummary").textContent+="（本次設定僅保留在本頁）"; }
}
function showRanges() {
  const context=rangeContext(mode),previous=activeRange(mode);
  modal("range","自訂範圍","tune");
  const intro=document.createElement("p");
  intro.textContent=mode.startsWith("zhmix") ? "勾選康軒一上課次及題型；沒有收錄多音字的課次不跨課出題。預設輪流練筆畫、部首、造詞與多音字，也可加入筆畫＋部首。" : mode.startsWith("polyphones") ? "同時符合課次與勾選生字才會出題。預設包含常用多音字與輕聲；紅（女紅）為延伸，可自行勾選。第一課目前沒有收錄適合本模式的常用辨音題。" : Mandarin.modes[mode] ? "勾選課次與題型。套用後由這裡控制範圍；按恢復預設範圍可回到單課練習。" : "勾選要混合練習的內容。";
  $("dialogBody").appendChild(intro);
  const groups=context.groups.map(([title,items],index)=>{
    const field=document.createElement("fieldset");
    field.className="rangeGroup";
    const legend=document.createElement("legend");legend.textContent=title;field.appendChild(legend);
    const initial=previous?.groups[index]||context.defaults[index];
    const checks=items.map(([value,label])=>{
      const row=document.createElement("label"),input=document.createElement("input");
      input.type="checkbox";input.value=value;input.checked=initial.includes(value);
      row.append(input,document.createTextNode(label));field.appendChild(row);return input;
    });
    const all=document.createElement("button");all.textContent="全部選取";all.className="tool";all.onclick=()=>checks.forEach(input=>input.checked=true);field.appendChild(all);
    $("dialogBody").appendChild(field);return checks;
  });
  const error=document.createElement("p");error.setAttribute("role","alert");$("dialogBody").appendChild(error);
  mainAction("套用自訂範圍",()=>{
    const selected=groups.map(checks=>checks.filter(c=>c.checked).map(c=>c.value));
    if(selected.some(group=>!group.length)){error.textContent="每一組至少要勾選一項。";return;}
    if(mode.startsWith("polyphones")&&!Polyphones.selectedKeys(selected).length){error.textContent="所選課次與生字沒有交集，請勾選該課的生字。";return;}
    if(mode.startsWith("zhmix")&&!firstMixedHasQuestions(...selected)){error.textContent="所選課次沒有所選題型的題目，請調整課次或題型。";return;}
    if(zhRangeEmpty(mode,selected)){error.textContent="這些課次沒有所選題型，請選擇造詞、多音字、部首、筆畫或語詞。";return;}
    savedRanges[context.key]={base:mode,groups:selected};
    $("dialog").close();newRound(mode);saveRanges();
  });
  mainAction("恢復預設範圍",()=>{
    delete savedRanges[context.key];$("dialog").close();newRound(mode);saveRanges();
  });
}

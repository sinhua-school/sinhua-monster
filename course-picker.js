'use strict';
// A single course selector backed by the existing question banks and range editor.
window.CoursePicker=(()=>{
 const el=id=>document.getElementById(id);
 const subjectNames={math:'數學',zh:'國語',science:'自然',social:'社會'};
 const gradeNames=['一年級','二年級','三年級','四年級','五年級','六年級'];
 const rows=[];
 for(const [key,item] of Object.entries(Mandarin.modes)){
  const l=item.lesson;
  if(!Mandarin.availableTypes(l).some(([t])=>t===item.type))continue;
  rows.push({key,grade:l.grade,subject:'zh',edition:l.publisher,editionName:Mandarin.publishers[l.publisher],scope:l.key,scopeName:'第 '+l.num+' 課 '+l.title,type:item.type,typeName:Mandarin.types[item.type]});
 }
 for(const [key,u] of Object.entries(ChapterMath.units))rows.push({key,grade:key.slice(0,2),subject:'math',edition:u.edition,editionName:ChapterMath.editions[u.edition].replace(/^[一二三四五六1-6][上下]/,'').replace(/數學$/,''),scope:key,scopeName:u.title});
 for(const [key,name] of Object.entries(ChapterMath.labels))if(!ChapterMath.units[key])rows.push({key,grade:key.slice(0,2),subject:'math',edition:'quick',editionName:'共用快練',scope:key,scopeName:name.replace(/^[一二三四五六]年級・/,'')});
 for(const key of Object.keys(signs))rows.push({key,grade:'g1',subject:'math',edition:'quick',editionName:'共用快練',scope:key,scopeName:'10 以內・'+labels[key]});
 for(const [key,u] of Object.entries(TermSubjects.units))rows.push({key,grade:key.slice(0,2),subject:u.subject,edition:u.edition,editionName:TermSubjects.editions[u.edition].name.replace(/^[一二三四五六1-6]上/,'').replace(/自然|社會/g,''),scope:key,scopeName:u.title});
 for(const [key,name] of Object.entries(labels)){
  const type=chineseSubject(key);if(!type)continue;
  const suffix=key.slice(type.length);
  rows.push({key,grade:'g1',subject:'zh',edition:'k',editionName:'康軒',scope:suffix||'all',scopeName:name.split('・').slice(1).join('・'),type,typeName:subjects[type]});
 }
 for(const row of rows)if(row.subject==='math')row.mathPractice=MentalMath.pools[row.key]?'mental':MathVisual.modes[row.key]?'visual':'course';
 for(const row of rows)row.semester=ChapterMath.units[row.key]?.semester||1;
 if(window.Semester2Bank){const f=document.createElement('div');f.className='courseField';f.innerHTML='<label for=courseSemester>學期</label><select id=courseSemester><option value=1>上學期</option><option value=2>115下學期・首版</option></select>';el('coursePicker').prepend(f);}
 const practiceField=document.createElement('div');practiceField.className='courseField';practiceField.id='courseMathField';practiceField.innerHTML='<label for=courseMathPractice>練習內容</label><select id=courseMathPractice></select>';el('courseEdition').parentElement.before(practiceField);
 const practiceNames={mental:'心算快答',visual:'數學看圖',course:'課程複習'};
 const unique=(list,field,label)=>[...new Map(list.map(r=>[r[field],r[label]])).entries()];
 const pool=()=>world==='proof'?rows.filter(r=>el('proofLevel').value==='math'?MathVisual.modes[r.key]?.proof:r.subject==='zh'&&r.type==='word'):rows.filter(r=>!MathVisual.modes[r.key]?.proof);
 const current=()=>rows.find(r=>r.key===mode);
 function options(id,entries,value){el(id).replaceChildren(...entries.map(([v,t])=>new Option(t,v)));el(id).value=entries.some(([v])=>v===value)?value:entries[0]?.[0]||'';}
 function choose(changed){
  let available=pool();
  if(window.Semester2Bank)available=available.filter(r=>r.semester===Number(el('courseSemester').value));
  for(const [field,id] of [['grade','courseGrade'],['subject','courseSubject'],['mathPractice','courseMathPractice'],['edition','courseEdition']]){
   if(field==='mathPractice'&&available[0]?.subject!=='math')continue;
   const wanted=el(id).value;
   if(available.some(r=>r[field]===wanted))available=available.filter(r=>r[field]===wanted);
   else available=available.filter(r=>r[field]===available[0]?.[field]);
  }
  const wantedType=el('courseType').value,wantedScope=el('courseScope').value;
  // Scope changes retain a compatible question type; type changes retain the lesson.
  const order=changed==='scope'?['scope','type']:['type','scope'];
  for(const field of order){const wanted=field==='type'?wantedType:wantedScope;if(available.some(r=>r[field]===wanted))available=available.filter(r=>r[field]===wanted);}
  const selected=available[0];if(!selected)return;
  el('gradeSelect').value=selected.grade;
  newRound(selected.key);
 }
 function sync(){
  const shared=world==='idiom'||world==='sorting'||mode==='proof-pro';
  el('teacherSettings').hidden=mode==='proof-pro';
  el('coursePicker').hidden=shared;
  el('courseSummary').hidden=shared;
  el('courseRangeTools').hidden=shared||world==='proof'||!!MentalMath.pools[mode];
  el('courseNotice').hidden=shared;
  el('courseMathField').hidden=shared||current()?.subject!=='math'||world==='proof';
  el('teacherSettings').querySelector('summary').textContent=world==='sorting'?'分貨設定':world==='idiom'?'妙語設定':mode==='proof-pro'?'挑戰設定':'課程與範圍';
  // These remain connected for the original game handlers, but are no longer shown.
  el('gradeSelect').parentElement.classList.add('courseLegacy');
  if(window.Semester2Bank)el('courseSemester').querySelector('option[value="2"]').disabled=world==='proof';
  const row=current();
  if(!shared&&row){
   if(window.Semester2Bank)el('courseSemester').value=String(row.semester);
   const all=pool().filter(r=>r.semester===row.semester);
   options('courseGrade',unique(all,'grade','grade').sort().map(([g])=>[g,gradeNames[Number(g[1])-1]]),row.grade);
   const gradeRows=all.filter(r=>r.grade===row.grade);
   options('courseSubject',Object.entries(subjectNames).filter(([s])=>gradeRows.some(r=>r.subject===s)),row.subject);
   let subjectRows=gradeRows.filter(r=>r.subject===row.subject);
   if(row.subject==='math'){options('courseMathPractice',Object.entries(practiceNames).filter(([p])=>subjectRows.some(r=>r.mathPractice===p)),row.mathPractice);subjectRows=subjectRows.filter(r=>r.mathPractice===row.mathPractice);}
   options('courseEdition',unique(subjectRows,'edition','editionName'),row.edition);
   const editionRows=subjectRows.filter(r=>r.edition===row.edition);
   const custom=!!activeRange(mode);
   options('courseType',unique(editionRows,'type','typeName').filter(([t])=>t),row.type);
   el('courseTypeField').hidden=row.subject!=='zh'||world==='proof';
   el('courseType').disabled=custom;
   const scopes=editionRows.filter(r=>!row.type||r.type===row.type);
   options('courseScope',custom?[['custom','已自訂多個範圍']]:unique(scopes,'scope','scopeName'),custom?'custom':row.scope);
   el('courseScope').disabled=custom;
   el('clearCourseRange').hidden=!custom;
   el('rangeButton').textContent=custom?'編輯範圍':'自訂多課／題型';
   el('courseEdition').parentElement.hidden=row.subject==='math'&&row.mathPractice!=='course';
   el('courseNotice').textContent=MathVisual.modes[mode]?'共用扇形概念練習，不指定版本課次。看解說時暫停計時。':MentalMath.pools[mode]?'各年級短題快答；怪獸、堆積木、神祕照片都能練。':'';
   if(row.type==='zhmix')el('courseNotice').textContent='輪流練筆畫、部首、造詞與有收錄的多音字；可自訂課次及題型。';
   if(row.semester===2)el('courseNotice').textContent='一下康軒數學・'+(custom?'自訂範圍':row.scopeName)+'（'+(custom?activeRange(mode).groups[0].reduce((n,k)=>n+(ChapterMath.pools[k]?.length||0),0):ChapterMath.pools[mode].length)+' 題可練）。其他年級、科目與單元準備中。';
   el('courseSummary').textContent=[row.semester===2?'115下學期':'上學期',gradeNames[Number(row.grade[1])-1],subjectNames[row.subject],row.editionName,custom?rangeLabel(mode,activeRange(mode)):row.scopeName,...(row.type?[row.typeName]:[])].join(' · ');
  }
  el('modeName').textContent=groupName()+'・調整';
  el('modeButton').setAttribute('aria-label','調整題數或秒數，目前'+groupName());
  window.HomeFlow?.refresh();
 }
 for(const [field,id] of [['grade','courseGrade'],['subject','courseSubject'],['mathPractice','courseMathPractice'],['edition','courseEdition'],['scope','courseScope'],['type','courseType']])el(id).onchange=()=>choose(field);
 if(window.Semester2Bank)el('courseSemester').onchange=()=>choose('semester');
 el('clearCourseRange').onclick=()=>{delete savedRanges[rangeContext(mode).key];saveRanges();newRound(mode);};
 el('courseRangeTools').prepend(el('rangeButton'));
 // Keep supplementary controls accessible without interrupting course selection.
 const challenge=document.createElement('div');challenge.id='courseChallenge';
 el('homeLaunch').before(challenge);
 challenge.append(el('raceType').parentElement,el('modeButton'));
 el('homeLaunch').after(el('familyHome'),document.querySelector('.experienceSettings'));
 sync();
 return {sync,current};
})();

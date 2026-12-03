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
 for(const [key,u] of Object.entries(ChapterMath.units))rows.push({key,grade:key.slice(0,2),subject:'math',edition:u.edition,editionName:ChapterMath.editions[u.edition].replace(/^[一二三四五六1-6]上/,'').replace(/數學$/,''),scope:key,scopeName:u.title});
 for(const [key,name] of Object.entries(ChapterMath.labels))if(!ChapterMath.units[key])rows.push({key,grade:key.slice(0,2),subject:'math',edition:'quick',editionName:'共用快練',scope:key,scopeName:name.replace(/^[一二三四五六]年級・/,'')});
 for(const key of Object.keys(signs))rows.push({key,grade:'g1',subject:'math',edition:'quick',editionName:'共用快練',scope:key,scopeName:'10 以內・'+labels[key]});
 for(const [key,u] of Object.entries(TermSubjects.units))rows.push({key,grade:key.slice(0,2),subject:u.subject,edition:u.edition,editionName:TermSubjects.editions[u.edition].name.replace(/^[一二三四五六1-6]上/,'').replace(/自然|社會/g,''),scope:key,scopeName:u.title});
 for(const [key,name] of Object.entries(labels)){
  const type=chineseSubject(key);if(!type)continue;
  const suffix=key.slice(type.length);
  rows.push({key,grade:'g1',subject:'zh',edition:'k',editionName:'康軒',scope:suffix||'all',scopeName:name.split('・').slice(1).join('・'),type,typeName:subjects[type]});
 }
 const unique=(list,field,label)=>[...new Map(list.map(r=>[r[field],r[label]])).entries()];
 const pool=()=>world==='proof'?rows.filter(r=>r.subject==='zh'&&r.type==='word'):rows;
 const current=()=>rows.find(r=>r.key===mode);
 function options(id,entries,value){el(id).replaceChildren(...entries.map(([v,t])=>new Option(t,v)));el(id).value=entries.some(([v])=>v===value)?value:entries[0]?.[0]||'';}
 function choose(changed){
  let available=pool();
  for(const [field,id] of [['grade','courseGrade'],['subject','courseSubject'],['edition','courseEdition']]){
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
  el('courseRangeTools').hidden=shared||world==='proof';
  el('courseNotice').hidden=shared;
  el('teacherSettings').querySelector('summary').textContent=world==='sorting'?'分貨設定':world==='idiom'?'成語設定':mode==='proof-pro'?'挑戰設定':'課程與範圍';
  // These remain connected for the original game handlers, but are no longer shown.
  el('gradeSelect').parentElement.classList.add('courseLegacy');
  const row=current();
  if(!shared&&row){
   const all=pool();
   options('courseGrade',unique(all,'grade','grade').sort().map(([g])=>[g,gradeNames[Number(g[1])-1]]),row.grade);
   const gradeRows=all.filter(r=>r.grade===row.grade);
   options('courseSubject',Object.entries(subjectNames).filter(([s])=>gradeRows.some(r=>r.subject===s)),row.subject);
   const subjectRows=gradeRows.filter(r=>r.subject===row.subject);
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
   el('courseSummary').textContent=[gradeNames[Number(row.grade[1])-1],subjectNames[row.subject],row.editionName,custom?rangeLabel(mode,activeRange(mode)):row.scopeName,...(row.type?[row.typeName]:[])].join(' · ');
  }
  el('modeName').textContent=groupName()+'・調整';
  el('modeButton').setAttribute('aria-label','調整題數或秒數，目前'+groupName());
 }
 for(const [field,id] of [['grade','courseGrade'],['subject','courseSubject'],['edition','courseEdition'],['scope','courseScope'],['type','courseType']])el(id).onchange=()=>choose(field);
 el('clearCourseRange').onclick=()=>{delete savedRanges[rangeContext(mode).key];saveRanges();newRound(mode);};
 el('courseRangeTools').prepend(el('rangeButton'));
 // Keep supplementary controls accessible without interrupting course selection.
 const challenge=document.createElement('div');challenge.id='courseChallenge';
 el('homeLaunch').before(challenge);
 challenge.append(el('raceType').parentElement,el('modeButton'));
 el('homeLaunch').after(el('familyHome'),document.querySelector('.experienceSettings'));
 sync();
 return {sync};
})();

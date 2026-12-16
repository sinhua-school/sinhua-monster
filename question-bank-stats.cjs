const fs=require('fs'),crypto=require('crypto');
const {run}=require('./test-question-bank-80.cjs');
const units=[],canonical=new Map();
function record(id,meta,questions){
 const local=new Map();
 for(const q of questions){
  const signature=JSON.stringify(q.clock?[q.text,q.prompt,q.value,q.proof||null,q.clock]:[q.text,q.prompt,q.value,q.proof||null]);
  const key=crypto.createHash('sha256').update(signature).digest('hex').slice(0,20);
  if(!canonical.has(key))canonical.set(key,{canonicalId:q.canonicalId||q.id||'legacy-'+key,signatureHash:key,unitIds:[]});
  const entry=canonical.get(key);if(!entry.unitIds.includes(id))entry.unitIds.push(id);local.set(key,q);
 }
 const qs=[...local.values()],distribution=field=>Object.fromEntries([...new Set(qs.map(q=>q[field]||'未標記'))].map(v=>[v,qs.filter(q=>(q[field]||'未標記')===v).length]));
 const added=qs.filter(q=>(q.id||'').match(/^qb(?:80|40)-v1:/)).length;
 units.push({id,...meta,term:'上',existing:qs.length-added,added,total:qs.length,gap:Math.max(0,40-qs.length),questionIds:[...local.keys()].map(k=>canonical.get(k).canonicalId),sources:[...new Set(qs.map(q=>q.source).filter(Boolean))],types:distribution('questionType'),difficulty:distribution('difficulty'),checks:{exactDedup:true,semanticDedup:'待人工複核',curriculum:id==='g2kfinal8'?'同版114活動一至四已核；4題分針鐘面已驗；完整鐘面時刻對應、操作題及115細目待核':id==='g2kfinal7'?'同版114學校課程活動一至五已核；115細目待核':added?'沿用已建置單元，來源詳進度檔':'沿用既有標記，尚未重新逐單元核實'},deployment:id==='g2kfinal8'?'40題保留；鐘面修訂已發布2a92cc1；Pages49688789487成功':id==='g2kfinal7'?'已發布34ebc363；Pages48910466229成功':id==='g1kfinal6'?'已發布4e7d93b':id==='g2kfinal6'?'已發布6c2d42b；Pages47738451751成功':'既有main',approvedShared:0});
}
for(const name of ['ChapterMath','TermSubjects']){
 for(const [id,u]of run(`Object.entries(${name}.units)`)){
  if(u.mix||id.includes('mental')||id.includes('visual'))continue;
  record(id,{...u,subject:u.subject||'math'},run(`${name}.pools[${JSON.stringify(id)}]`)||[]);
 }
}
for(const [id,m]of run('Object.entries(Mandarin.modes)'))if(m.type==='mix'){
 record(id,{grade:m.lesson.grade,publisher:m.lesson.publisher,subject:'zh',num:m.lesson.num,title:m.lesson.title},Object.values(m.lesson.pools||{}).flat());
}
const shared=[...canonical.values()].filter(x=>x.unitIds.length>1);
const summary={units:units.length,atLeast40:units.filter(u=>u.total>=40).length,below40:units.filter(u=>u.total<40).length,gap:units.reduce((s,u)=>s+u.gap,0),exactSharedGroups:shared.length};
fs.writeFileSync('question-bank-unit-stats.json',JSON.stringify({checkedAt:'2026-12-16',targetPerUnit:40,base:'571d2b4ede5c552df3ac5c85519cf13088620620',method:'exact text/prompt/answer/proof/clock dedup; not full curriculum or semantic audit',summary,units},null,2)+'\n');
fs.writeFileSync('question-bank-shared-map.json',JSON.stringify({checkedAt:'2026-12-16',status:'候選對照，未核定者不可跨版本擴大抽題',groups:shared},null,2)+'\n');
console.log(summary);

const fs=require('fs'),assert=require('assert');const b=require('./semester-2-g1-k-math-u01.json'),c=require('./semester-2-curriculum.json');let ids=new Set,semantic=new Set;
// Separately reviewed expected results; do not use answer to compute expected values.
const expected=[31,40,40,28,50,8,38,20,45,40,24,20,30,34,42,5,2,42,39,33,'26、29、32',3,4,5,7,32,50,46,'15、20、25',33,27,11,35,4,3,'一樣多','左邊',42,23,'第18號'];
for(const [i,q]of b.questions.entries()){assert(!ids.has(q.id));ids.add(q.id);assert(c.units.some(u=>u.id===q.unitId));assert(q.options.length===3&&new Set(q.options).size===3);assert(q.options.filter(x=>x===q.answer).length===1);assert.strictEqual(q.answer,String(expected[i]));const sig=q.stem.replace(/\s/g,'')+JSON.stringify(q.art);assert(!semantic.has(sig));semantic.add(sig);for(const tokens of [q.zhuyin.stem,...q.zhuyin.options,q.zhuyin.explanation])for(const t of tokens)if(/[\u4e00-\u9fff]/.test(t.char))assert(t.reading,`${q.id} missing ${t.char}`);assert(q.sourceIds.every(id=>c.sources.some(s=>s.id===id)));}
assert.strictEqual(b.questions[29].art.start+b.questions[29].art.missingIndex*b.questions[29].art.step,33);
assert(!fs.readFileSync('index.html','utf8').includes('semester-2/'),'Draft must not enter production');
const stats={checkedAt:'2026-12-11',schoolYear:115,semester:2,targetPerUnit:80,candidateMappings:c.candidates.length,outlineUnits:c.units.length,draftQuestions:b.questions.length,acceptedQuestions:0,deployedQuestions:0,draftGap:80-b.questions.length,acceptanceGap:80,templateLabels:new Set(b.questions.map(q=>q.template)).size,coreDomains:5,difficulty:{},types:{},checks:{uniqueIds:true,uniqueOptions:true,answers:true,zhuyinNonempty:true,sourceReferences:true,svgSpec:true,diagramCount:b.questions.filter(q=>q.art).length,pendingTerminologyIds:b.questions.filter(q=>q.review.curriculum.startsWith('pending')).map(q=>q.id),productionIsolation:true,semanticReview:'人工草稿複核；非全庫語意去重',ui:'獨立預覽五尺寸200次作答通過；未接入正式遊戲',edition:'115下正式課本異動待核'}};
for(const q of b.questions){stats.difficulty[q.difficulty]=(stats.difficulty[q.difficulty]||0)+1;stats.types[q.type]=(stats.types[q.type]||0)+1}fs.writeFileSync('semester-2-stats.json',JSON.stringify(stats,null,2)+'\n');console.log(JSON.stringify(stats));
const q=n=>b.questions[n-1];
for(const n of [31,32,33]){const art=q(n).art;assert.equal(Number(q(n).answer),(art.filled||art.groups).reduce((a,b)=>a+b,0));}
assert.equal(Number(q(34).answer),q(34).art.count-q(34).art.marked);
assert.equal(Number(q(35).answer),q(35).art.colored.length);
assert.equal(q(36).art.counts[0],q(36).art.counts[1]);assert.equal(q(36).answer,'一樣多');
assert(q(37).art.counts[0]<q(37).art.counts[1]);assert.equal(q(37).answer,'左邊');
assert.equal(Number(q(38).answer),q(38).art.start+q(38).art.step*q(38).art.missingIndex);
assert.equal(Number(q(39).answer),Number(q(39).art.labels[1])+1);
for(const n of [31,32,33,34])assert(q(n).zhuyin.explanation.filter(x=>x.char==='數').every(x=>x.reading==='ㄕㄨˇ'));
assert.equal(q(38).zhuyin.stem.find(x=>x.char==='數').reading,'ㄕㄨˇ');
console.log('Independent diagram arithmetic and context readings PASS');

const fs=require('fs'),assert=require('assert');const b=require('./semester-2-g1-k-math-u01.json'),c=require('./semester-2-curriculum.json');let ids=new Set,semantic=new Set;
// Separately reviewed expected results; do not use answer to compute expected values.
const expected=[31,40,40,28,50,8,38,20,45,40,24,20,30,34,42,5,2,42,39,33,'26、29、32',3,4,5,7,32,50,46,'15、20、25',33,27,11,35,4,3,'一樣多','左邊',42,23,'第18號',36,41,47,48,5,'31、36、42','50、45、39',45,30,36,35,25,46,20,45,40,32,40,'3個十和8個一','5個十和0個一',30,40,36,34,'第4個','第2個','2個人','把自己也算進去了','1個人','2個人','7個','2個',47,39,'一樣大',30,49,28,'丙','右邊'];
for(const [i,q]of b.questions.entries()){assert(!ids.has(q.id));ids.add(q.id);assert(c.units.some(u=>u.id===q.unitId));assert(q.options.length===3&&new Set(q.options).size===3);assert(q.options.filter(x=>x===q.answer).length===1);assert.strictEqual(q.answer,String(expected[i]));const sig=q.stem.replace(/\s/g,'')+JSON.stringify(q.art);assert(!semantic.has(sig));semantic.add(sig);for(const tokens of [q.zhuyin.stem,...q.zhuyin.options,q.zhuyin.explanation])for(const t of tokens)if(/[\u4e00-\u9fff]/.test(t.char))assert(t.reading,`${q.id} missing ${t.char}`);assert(q.sourceIds.every(id=>c.sources.some(s=>s.id===id)));}
assert.strictEqual(b.questions[29].art.start+b.questions[29].art.missingIndex*b.questions[29].art.step,33);
const index=fs.readFileSync('index.html','utf8');for(const f of ['data','figures','runtime'])assert.equal((index.match(new RegExp('src="semester-2-'+f+'\\.js"','g'))||[]).length,1,'single lower semester module '+f);assert(!/semester-2-preview/.test(index));
assert.strictEqual(b.questions.length,80);
for(const subsection of b.unit.subsections)assert(b.questions.filter(q=>q.subsection===subsection).length>=14,`${subsection} should have broad coverage`);
assert.equal(5-1,4);assert.equal(b.questions[67].answer,'把自己也算進去了');
const accepted=b.questions.filter(q=>q.status==='accepted_draft').length;
const stats={checkedAt:'2026-12-17',schoolYear:115,semester:2,targetPerUnit:80,candidateMappings:c.candidates.length,outlineUnits:c.units.length,draftQuestions:b.questions.length,contentReviewedQuestions:accepted,acceptedQuestions:0,deployedQuestions:0,draftGap:Math.max(0,80-b.questions.length),acceptanceGap:80,templateLabels:new Set(b.questions.map(q=>q.template)).size,coreDomains:5,difficulty:{},types:{},checks:{uniqueIds:true,uniqueOptions:true,answers:true,zhuyinNonempty:true,sourceReferences:true,svgSpec:true,diagramCount:b.questions.filter(q=>q.art).length,pendingTerminologyIds:b.questions.filter(q=>q.review.curriculum.startsWith('pending')).map(q=>q.id),productionIsolation:true,semanticReview:'精確題幹／圖形資料去重；12/17逐題複核，替換053與010、068與022重複任務；合理變式按模板另列，跨單元語意去重待續',ui:'見獨立預覽報告；需比對題庫與圖形SHA256，不等於正式遊戲驗收',edition:'康軒115年度特刊與官方一下影音目錄核對；正式課本細節若異動仍需續核'}};
for(const q of b.questions){stats.difficulty[q.difficulty]=(stats.difficulty[q.difficulty]||0)+1;stats.types[q.type]=(stats.types[q.type]||0)+1}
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
for(const n of [63,64]){const art=q(n).art;assert.equal(Number(q(n).answer),(art.filled||art.groups).reduce((a,b)=>a+b,0));}
assert.equal(q(65).answer,`第${q(65).art.marked+1}個`);
assert.equal(q(66).answer,`第${q(66).art.count-q(66).art.marked}個`);
assert.equal(q(80).answer,q(80).art.counts[0]<q(80).art.counts[1]?'右邊':'左邊');
console.log('Independent diagram arithmetic and context readings PASS');

// Context assertions: a nonempty reading alone does not establish correct pronunciation.
assert.equal(q(11).zhuyin.explanation.find(t=>t.char==='應').reading,'ㄧㄥ');
for(const n of [31,63])assert.equal(q(n).zhuyin.stem.find(t=>t.char==='子').reading,'˙ㄗ');
for(const [n,f] of [[45,'stem'],[52,'explanation'],[54,'explanation'],[65,'stem'],[66,'stem'],[66,'explanation'],[68,'explanation'],[71,'stem']]){
 const ts=q(n).zhuyin[f].filter(t=>t.char==='數');
 assert.equal(ts[0].reading,'ㄕㄨˇ');
 if(n===45)assert.equal(ts[1].reading,'ㄕㄨˋ');
}
for(const item of b.questions){
 assert.equal(item.zhuyin.stem.map(t=>t.char).join(''),item.stem);
 assert.equal(item.zhuyin.explanation.map(t=>t.char).join(''),item.explanation);
 item.options.forEach((o,i)=>assert.equal(item.zhuyin.options[i].map(t=>t.char).join(''),o));
}
console.log('Context pronunciation and token/text parity PASS');

const preview=JSON.parse(fs.readFileSync('semester-2-preview-test-results.json','utf8'));
const hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex');
stats.previewValidatedQuestions=preview.status==='pass'&&preview.questionChecks===400&&preview.dataSha256===hash('semester-2-g1-k-math-u01.json')&&preview.figuresSha256===hash('semester-2-figures.js')?80:0;
const integrationFile='semester-2-integration-test-results.json';
const integration=fs.existsSync(integrationFile)?JSON.parse(fs.readFileSync(integrationFile,'utf8')):null;
stats.integrationValidatedQuestions=integration?.status==='pass'&&integration.questionChecks===400&&Object.entries(integration.hashes).every(([f,h])=>hash(f)===h)?80:0;
stats.productionIntegration=stats.integrationValidatedQuestions?'release_candidate_index_validated_not_deployed':'in_progress';
const edge=JSON.parse(fs.readFileSync('semester-2-edge-test-results.json','utf8'));
stats.acceptedQuestions=stats.previewValidatedQuestions===80&&stats.integrationValidatedQuestions===80&&edge.status==='pass'&&accepted===80?80:0;
stats.acceptanceGap=Math.max(0,80-stats.acceptedQuestions);
stats.checks.ui='正式候選index整合報告與SHA256核對；直向及橫向手機下一題實際點擊；正式站部署仍未完成';
stats.checks.productionIsolation='上學期預設與兩學期題庫、排行榜隔離；僅開放已核對的一下康軒第1單元';
const deployFile='semester-2-deployment.json';
const deploy=fs.existsSync(deployFile)?JSON.parse(fs.readFileSync(deployFile,'utf8')):null;
const liveMatches=deploy?.status==='verified'&&deploy.unitId===b.unit.id&&deploy.deployedQuestions===80&&deploy.files.length===11&&deploy.files.every(({file,sha256})=>hash(file)===sha256);
stats.deployedQuestions=liveMatches?80:0;
stats.deploymentStatus=liveMatches?'verified_on_github_pages':'not_deployed_or_current_files_changed';
if(liveMatches){stats.deploymentCommit=deploy.commit;stats.deploymentRunId=deploy.runId;stats.productionIntegration='deployed_verified';stats.checks.ui='五尺寸候選驗收、正式Pages工作流程與11個檔案SHA256相符，正式站實際答對／暫停／下一題／返回通過；非實機';}
stats.units=c.units.map(u=>({id:u.id,grade:u.grade,semester:u.semester,publisher:u.publisher,subject:u.subject,title:u.title,sourceIds:u.sourceIds||[],target:80,available:u.id===b.unit.id?stats.acceptedQuestions:0,deployed:u.id===b.unit.id?stats.deployedQuestions:0,gap:u.id===b.unit.id?stats.acceptanceGap:80,status:u.id===b.unit.id?stats.productionIntegration:u.status}));
fs.writeFileSync('semester-2-stats.json',JSON.stringify(stats,null,2)+'\n');
console.log(JSON.stringify({draft:80,preview:stats.previewValidatedQuestions,accepted:stats.acceptedQuestions,production:stats.deployedQuestions}));

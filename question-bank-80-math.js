'use strict';
// 74 practice variants in 9 templates; not 74 distinct concepts.
const QuestionBank80 = (() => {
  const unitId = 'g1kfinal6';
  const source = 'https://digitalmaster.knsh.com.tw/all/video/e/math_page.html?l1=1%E4%B8%8A&l2=%E7%AC%AC06%E5%96%AE%E5%85%83%E3%80%8030%E4%BB%A5%E5%85%A7%E7%9A%84%E6%95%B8';
  const rows = [];
  WordZhuyin.addPhrases({幾:['ㄐㄧˇ'],剩:['ㄕㄥˋ'],填:['ㄊㄧㄢˊ'],號:['ㄏㄠˋ'],碼:['ㄇㄚˇ'],差:['ㄔㄚ'],吸:['ㄒㄧ'],管:['ㄍㄨㄢˇ'],綁:['ㄅㄤˇ'],和:['ㄏㄢˋ'],個:['ㄍㄜ˙'],相差:['ㄒㄧㄤ','ㄔㄚ'],數到:['ㄕㄨˇ','ㄉㄠˋ'],倒著:['ㄉㄠˋ','ㄓㄜ˙'],數最小:['ㄕㄨˋ','ㄗㄨㄟˋ','ㄒㄧㄠˇ']});
  function add(template, text, value, wrong, hint, explanation, facts, difficulty = '基礎') {
    const id = `qb80-v1:g1-number30:${template}:${rows.length + 1}`;
    rows.push({id, canonicalId:id, grade:'g1', publisher:'k', subject:'math', term:'上', schoolYear:'115', unit:6, unitTitle:'30以內的數', advanced:true, questionType:template, template, difficulty, text, prompt:'選出正確答案', value:String(value), options:[value,...wrong].map(String), hint, explanation, facts, source, checkedAt:'2026-12-05', scopeStatus:'unit-verified'});
  }
  for (const n of [11,12,14,16,18,21,24,26,28,30]) {
    const t=Math.floor(n/10),o=n%10;
    add('十與一合成', `${t}個十和${o}個一合起來是多少？`, n, [n-1,n===30?20:n+1], '每個十有10個一。', `${t}個十是${t*10}，再加${o}個一，共${n}。`, {n,t,o});
  }
  for (const n of [13,15,17,19,20,22,25,27,29,30]) {
    const t=Math.floor(n/10),o=n%10;
    add('十與一分解', `${n}可以分成幾個十和幾個一？`, `${t}十${o}一`, [`${t}十${(o+1)%10}一`,`${t-1}十${o}一`], '先分出完整的十，再看剩下幾個一。', `${n}是${t}個十和${o}個一。`, {n,t,o});
  }
  for (const n of [11,13,15,17,20,22,25,27]) add('順數補數', `${n}、□、${n+2}，□填多少？`,n+1,[n-1,n+2],'每次往後數1個。', `${n}後面是${n+1}，再來是${n+2}。`,{n},'標準');
  for (const n of [13,15,17,19,22,24,27,30]) add('倒數補數', `${n}、□、${n-2}，□填多少？`,n-1,[n+1,n-2],'每次倒著數1個。', `${n}前面是${n-1}，再來是${n-2}。`,{n},'標準');
  for (const n of [11,12,14,16,18,21,23,25]) add('比較大小', `${n}、${n+2}、${n+4}，哪個數最小？`,n,[n+2,n+4],'比較三個數。', `${n}比${n+2}和${n+4}都小。`,{n},'基礎');
  for (const n of [12,14,16,18,21,23,26,29]) add('相鄰數', `${n}的前一個和後一個數是哪一組？`,`${n-1}、${n+1}`,[`${n+1}、${n-1}`,`${n-2}、${n+2}`],'前一個少1，後一個多1。', `${n}前一個是${n-1}，後一個是${n+1}。`,{n},'標準');
  for (const n of [11,13,15,17,21,23,25,28]) add('序數位置', `排隊時，小安排第${n}，緊接在他後面的小文排第幾？`,n+1,[n-1,n+2],'緊接在後面，號碼多1。', `第${n}後面是第${n+1}。`,{n},'標準');
  for (const [a,b] of [[11,13],[12,15],[14,18],[16,19],[21,23],[22,26],[25,28],[27,30]]) add('相差幾個', `${a}顆和${b}顆，兩堆相差幾顆？`,b-a,[b-a-1,b-a+1],'從少的那堆往上數到多的那堆。', `從${a}數到${b}，多了${b-a}顆。`,{a,b},'進階');
  for (const n of [14,17,19,22,26,29]) {
    const t=Math.floor(n/10),o=n%10;
    add('十個一組', `${n}根吸管，每10根綁一束，能綁幾束、剩幾根？`,`${t}束${o}根`,[`${t}束${o-1}根`,`${t}束${o+1}根`],'每湊滿10根才綁一束。', `${n}根是${t}個十和${o}個一，所以綁${t}束，剩${o}根。`,{n,t,o},'標準');
  }
  const pool=ChapterMath.pools[unitId];
for(const q of rows){q.wordPractice=true;q.options=q.options.map(s=>s==='31'?'27':s==='27、31'?'27、30':s);}
  if (!pool) throw new Error('Missing verified unit '+unitId);
  const ids=new Set(pool.map(q=>q.id));
  pool.push(...rows.filter(q=>!ids.has(q.id)));
  ChapterMath.pools.g1kfinal=Object.entries(ChapterMath.units).filter(([,u])=>u.edition==='g1k'&&!u.mix).flatMap(([id])=>ChapterMath.pools[id]);
  return {rows,unitId,source,templates:9};
})();

'use strict';
(() => {
 const units={},pools=ChapterMath.pools,labels=ChapterMath.labels;
 const editions={g4n:'四上南一',g4h:'四上翰林',g5n:'五上南一',g5h:'五上翰林',g6n:'六上南一',g6k:'六上康軒'};
 const names={g4n:['分數','數量關係','整數四則','小數','長度'],g4h:['除法','三角形與全等','兩步驟問題與併式','二位小數','統計圖表'],g5n:['異分母分數加減','整數四則計算','平行四邊形、三角形和梯形面積','時間的乘除','正方體和長方體'],g5h:['整數四則計算','擴分、約分與通分','面積','乘以幾分之一','扇形'],g6n:['圓面積','速率','數量關係'],g6k:['圓周長','圓面積','速率','放大圖、縮圖與比例尺']};
 for(const [edition,list] of Object.entries(names)){
  list.forEach((title,i)=>{const id=edition+'final'+(i+6);units[id]={edition,grade:edition.slice(0,2),num:i+6,title};labels[id]=editions[edition]+'・第'+(i+6)+'單元 '+title;pools[id]=[];});
  const id=edition+'final';units[id]={edition,grade:edition.slice(0,2),title:'期末混合',mix:true};labels[id]=editions[edition]+'・期末混合';pools[id]=[];
 }
 const round=n=>String(Math.round(n*100)/100);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const frac=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):n/g+'/'+(d/g);};
 function add(ids,text,prompt,value,wrong,hint){
  value=String(value);const options=[value,...new Set(wrong.map(String).filter(x=>x!==value))].slice(0,3);
  if(options.length<2)throw Error('No distractors '+text);
  for(const id of ids.split(','))pools[id].push({advanced:true,id:id+'|'+text+'|'+prompt,text,prompt,value,options,hint,explanation:hint});
 }
 const numeric=(ids,text,prompt,v,hint)=>add(ids,text,prompt,round(v),[round(v>=1?v-1:v+1),round(v+2)],hint);
 for(let n=2;n<=8;n++){
  // Four: fractions, sequences, length and decimals.
  add('g4nfinal6',`${n+1}/${n}`,'化成帶分數',`1 又 1/${n}`,[`1 又 ${n-1}/${n}`,`2 又 1/${n}`],`分子 ${n+1} 除以分母 ${n}，商 1、餘 1。`);
  numeric('g4nfinal6',`2 又 1/${n}＝□/${n}`,'□ 裡填多少？',2*n+1,`整數 2 乘分母 ${n}，再加分子 1。`);
  add('g4nfinal6',`${n-1}/${n} 與 ${n+1}/${n}`,'哪一個較大？',`${n+1}/${n}`,[`${n-1}/${n}`,'一樣大'],'同分母比較分子，分子越大，分數越大。');
  numeric('g4nfinal7',`月曆上，${n} 日的正下方`,'下週同一天是幾日？',n+7,'月曆同一欄往下一格，加 7。');
  numeric('g4nfinal7',`百數表每列 10 個數，${n+20} 的正下方`,'是多少？',n+30,'百數表往下一格，加 10。');
  add('g4nfinal7',`${2*n+1} × ${2*n+3}`,'乘積是奇數還是偶數？','奇數',['偶數','無法判斷'],'奇數乘奇數仍為奇數；只要有偶數因數，乘積就是偶數。');
  numeric('g4nfinal10',`${n} 公里 80 公尺`,'一共幾公尺？',n*1000+80,'1 公里＝1000 公尺，先換算再相加。');
  numeric('g4nfinal10',`${n} 公里 800 公尺＋500 公尺`,'一共幾公尺？',n*1000+1300,'800＋500＝1300 公尺，滿 1000 公尺可進 1 公里。');
  numeric('g4nfinal10',`${n} 公里 100 公尺－300 公尺`,'剩下幾公尺？',n*1000-200,'先全部換成公尺，再減去 300 公尺。');
  numeric('g4nfinal9,g4hfinal9',`${n}.05＋0.8`,'答案是多少？',n+.85,'0.8＝0.80，小數點對齊後相加。');
  numeric('g4nfinal9,g4hfinal9',`${n}－0.25`,'答案是多少？',n-.25,`${n}.00－0.25＝${round(n-.25)}。`);
  numeric('g4nfinal9,g4hfinal9',`${n} 公尺 6 公分`,'等於幾公尺？',n+.06,'6 公分＝0.06 公尺。');
  add('g4nfinal9,g4hfinal9',`${n}.06 和 ${n}.60`,'哪個數較大？',`${n}.60`,[`${n}.06`,'一樣大'],'整數部分相同，先比較十分位。');
  // Four: exact/remaining division, congruence and short two-step situations.
  numeric('g4hfinal6',`${(n+1)*10}÷10`,'商是多少？',n+1,'用商乘回除數，可驗算被除數。');
  numeric('g4hfinal6',`已裝滿 ${n} 盒，還剩 1 個`,'全部裝完，至少需要幾個盒子？',n+1,`裝滿 ${n} 盒後還有剩下的點心，需要再加 1 盒。`);
  numeric('g4hfinal6',`${n*6+1}÷6`,'餘數是多少？',1,`6×${n}＋1＝${n*6+1}，餘數 1 小於 6。`);
  numeric('g4hfinal7',`全等三角形中，AB 對應 DE，AB 長 ${n} 公分`,'DE 長幾公分？',n,'全等圖形的對應邊長相等。');
  numeric('g4hfinal7',`全等三角形中，A 角對應 D 角，A 角 ${n*10} 度`,'D 角幾度？',n*10,'全等圖形的對應角相等，旋轉不改變角度。');
  numeric('g4hfinal8',`${n*6} 人分 2 隊，每隊分 3 組`,'每組幾人？',n,`${n*6}÷2÷3＝${n}。`);
  numeric('g4hfinal8',`有 ${n*100} 元，買 3 份 20 元的點心`,'剩下幾元？',n*100-60,`${n*100}－（20×3）＝${n*100-60}。`);
  numeric('g4hfinal10',`長條圖由 0 起算，每格 5 人，長條高 ${n} 格`,'代表幾人？',n*5,'格數乘每格代表的數量。');
  numeric('g4hfinal10',`週二借 ${n*10+5} 本，週三借 ${n*10+20} 本`,'週二到週三增加幾本？',15,`${n*10+20}－${n*10+5}＝15；看增加量，不能只看最大數。`);
  // Five: general operations with distribution and averages.
  numeric('g5nfinal7,g5hfinal6',`（${n}＋2）×3`,'答案是多少？',(n+2)*3,'先算括號，再乘 3。');
  numeric('g5nfinal7,g5hfinal6',`99×${n}`,'答案是多少？',99*n,`（100－1）×${n}＝${100*n}－${n}。`);
  numeric('g5nfinal7,g5hfinal6',`三次得分 ${n*10}、${n*10+10}、${n*10+20}`,'平均幾分？',n*10+10,'三次分數相加，再除以 3。');
  numeric('g5nfinal7,g5hfinal6',`${n*6}÷2÷3`,'答案是多少？',n,'連除可合併為除以（2×3），也就是除以 6。');
  // Five: area, fraction of an integer, time and solids.
  numeric('g5nfinal8,g5hfinal8',`三角形底 ${2*n} 公分，高 5 公分`,'面積幾平方公分？',n*5,'三角形面積＝底×高÷2。');
  numeric('g5nfinal8,g5hfinal8',`平行四邊形底 ${n} 公分，高 6 公分`,'面積幾平方公分？',n*6,'平行四邊形面積＝底×對應的高。');
  add('g5nfinal8,g5hfinal8',`梯形上底 ${n}、下底 ${n+2}、高 4（公分）`,'面積的算式？',`（${n}＋${n+2}）×4÷2`,[`${n}×${n+2}×4`,`（${n}＋${n+2}）×4`],'梯形面積＝（上底＋下底）×高÷2。');
  numeric('g5nfinal8,g5hfinal8',`長方形面積 ${n*20}，挖去三角形面積 ${n*5}（平方公分）`,'剩下的面積是多少？',n*15,'大圖形面積減去挖掉的面積。');
  numeric('g5nfinal8,g5hfinal8',`兩個三角形高相同，乙的底是甲的 ${n} 倍`,'乙的面積是甲的幾倍？',n,'高相同，三角形面積隨底長成相同倍數。');
  numeric('g5hfinal9',`${n*4}×1/4`,'答案是多少？',n,'乘以四分之一，等於除以 4。');
  add('g5hfinal9',`${n+1} 公升牛奶平分成 ${n} 杯`,'每杯幾公升？',frac(n+1,n),[frac(n,n+1),frac(n+2,n)],'總量除以杯數；被除數為分子，除數為分母。');
  add('g5nfinal9',`每次 1 分 30 秒，做 ${n} 次`,'總秒數的算式是哪個？',`90×${n}`,[`30×${n}`,`90÷${n}`],'1 分 30 秒＝90 秒；總秒數＝每次秒數×次數。');
  numeric('g5nfinal9',`${n*3} 分鐘 ÷ ${n}`,'等於幾秒？',180,'先算 3 分鐘，再換成 180 秒。');
  numeric('g5nfinal9',`${n*90} 秒，每次 1 分 30 秒`,'可做幾次？',n,'每次 90 秒，總秒數除以 90。');
  numeric('g5nfinal10',`正方體邊長 ${n} 公分`,'12 條邊總長幾公分？',12*n,'正方體 12 條邊等長，邊長乘 12。');
  add('g5nfinal10',`長方體長 ${n}、寬 3、高 2（公分）`,'所有邊總長的算式？',`（${n}＋3＋2）×4`,[`${n}×3×2`,`（${n}＋3＋2）×2`],'長、寬、高各有 4 條邊。');
  // Six: rates and quantity relationships.
  numeric('g6nfinal7,g6kfinal8',`${n*120} 公尺，走了 4 分鐘`,'分速幾公尺？',n*30,'速率＝距離÷時間。');
  numeric('g6nfinal7,g6kfinal8',`分速 ${n*10} 公尺，走 5 分鐘`,'走了幾公尺？',n*50,'距離＝速率×時間。');
  add('g6nfinal7,g6kfinal8',`時速 ${n*6} 公里`,'換成分速（公尺）的算式？',`${n*6}×1000÷60`,[`${n*6}÷1000÷60`,`${n*6}×1000×60`],'公里換公尺乘 1000；每小時換每分鐘除以 60。');
  numeric('g6nfinal7,g6kfinal8',`走 ${n*100} 公尺，分速 ${n*20} 公尺`,'需要幾分鐘？',5,'時間＝距離÷速率。');
  numeric('g6nfinal8',`長桌排一列，每多 1 張多坐 4 人` ,`多放 ${n} 張，可多坐幾人？`,4*n,`${n}×4＝${4*n}。`);
  numeric('g6nfinal8',`正方形共用邊，每增加 1 個多用 3 根竹籤` ,`增加 ${n} 個，多用幾根？`,3*n,`${n}×3＝${3*n}。`);
  numeric('g6nfinal8',`${n}、${n*2}、${n*3}、□`,'依相同規律，□ 是多少？',n*4,`每次增加 ${n}。`);
  numeric('g6kfinal9',`原圖邊長 ${n} 公分，放大 3 倍`,'對應邊長幾公分？',n*3,'對應邊長乘 3，對應角不變。');
  numeric('g6kfinal9',`邊長放大 ${n} 倍`,'面積放大幾倍？',n*n,'面積倍數＝邊長倍數×邊長倍數。');
  numeric('g6kfinal9',`比例尺 1：1000，圖上 ${n} 公分`,'實際距離幾公尺？',n*10,'先乘 1000 得公分，再除以 100 換成公尺。');
 }
 for(const d of [2,3]){
  add('g5nfinal6,g5hfinal7',`3/4－1/${d*4}`,'選最簡分數',frac(3*d-1,d*4),[frac(2,d*4),frac(3*d+1,d*4)],`先通分成 ${3*d}/${d*4}－1/${d*4}，再減分子。`);
  add('g5nfinal6,g5hfinal7',`水壺有 1/2 公升，再倒入 1/${d*2} 公升`,'合計幾公升？',frac(d+1,d*2),[frac(d-1,d*2),frac(1,d*2)],'合計用加法，通分後只加分子。');
  add('g5nfinal6,g5hfinal7',`1/2＋1/${d*2}`,'選最簡分數',frac(d+1,d*2),[frac(2,d*2+2),frac(d-1,d*2)],`先通分成 ${d}/${d*2}＋1/${d*2}。`);
  add('g5nfinal6,g5hfinal7',`1/2＋1/${d*2}`,'先把 1/2 通分成哪個分數？',`${d}/${d*2}`,[`1/${d*2}`,`${d}/2`],'分子、分母同乘相同的數，分數大小不變。');
  numeric('g5hfinal7',`1/${d}＝□/${d*4}`,'□ 裡填多少？',4,'分母乘 4，分子也要乘 4。');
  add('g5hfinal7',`6/${d*6}`,'約成最簡分數',`1/${d}`,[`2/${d}`,`1/${d+1}`],'分子與分母同除以 6。');
 }
 for(const a of [30,45,60,90,120,180,270]){
  numeric('g5hfinal10',`圓中另一部分圓心角是 ${a} 度`,'剩下扇形的圓心角幾度？',360-a,'全圓 360 度，減去已知部分。');
  add('g5hfinal10',`圓心角 ${a} 度`,'占全圓幾分之幾？',frac(a,360),[frac(a,180),frac(a,720)],'圓心角除以 360，再約分。');
 }
 // Circle questions assess the formula instead of long decimal multiplication.
 for(let r=2;r<=6;r++){
  const circle=`半徑 ${r} 公分（圓周率 3.14）`;
  add('g6kfinal6',circle,'半圓周長的算式？',`${r}×3.14＋${2*r}`,[`${r}×3.14`,`${r}×${r}×3.14÷2`],'半個圓周加上直徑，才是半圓周長。');
  add('g6kfinal6',circle,'四分之一圓扇形周長的算式？',`${2*r}×3.14÷4＋${2*r}`,[`${2*r}×3.14÷4`,`${r}×${r}×3.14÷4`],'扇形周長＝弧長＋兩條半徑。');
  add('g6nfinal6,g6kfinal7',circle,'圓面積的算式？',`${r}×${r}×3.14`,[`${2*r}×3.14`,`${r}×3.14`],'圓面積＝半徑×半徑×3.14。');
  add('g6nfinal6,g6kfinal7',circle,'半圓面積的算式？',`${r}×${r}×3.14÷2`,[`${r}×${r}×3.14`,`${2*r}×3.14÷2`],'半圓面積＝全圓面積÷2。');
  add('g6nfinal6,g6kfinal7',`兩個不重疊的圓，半徑都是 ${r} 公分`,'合計面積的算式？',`${r}×${r}×3.14×2`,[`${2*r}×${2*r}×3.14`,`${r}×${r}×3.14÷2`],'兩個同樣大的圓：一個圓的面積乘 2。');
 }
 const concepts=[
 ['g5nfinal6,g5hfinal7','分母不同的分數相加','第一步要怎麼做？','先通分',['直接加分母','只加分子'],'先通分，讓分母相同，再把分子相加。'],
 ['g5nfinal6,g5hfinal7','通分後，分母相同','兩個分數相減時，分母怎麼做？','保持不變',['相減','相加'],'同分母相減，分母不變，只減分子。'],
 ['g4hfinal7','三個角都小於 90 度','這是什麼三角形？','銳角三角形',['直角三角形','鈍角三角形'],'三個角都是銳角。'],
 ['g4hfinal7','兩個圖形面積一樣','一定全等嗎？','不一定',['一定','一定不全等'],'全等要能完全疊合，只知道面積相等不夠。'],
 ['g4hfinal10','想觀察每個月體重的變化','哪種統計圖最適合？','折線圖',['圓形圖','無法畫圖'],'折線圖適合呈現隨時間的變化。'],
 ['g5nfinal10','正方體','有幾個面？','6',['8','12'],'正方體有 6 面、8 個頂點、12 條邊。'],
 ['g5nfinal10','長方體','相對的兩個面有什麼關係？','平行',['垂直','一定相交'],'長方體相對面平行，相鄰面垂直。'],
 ['g5hfinal10','扇形的邊界','由什麼圍成？','兩條半徑和一段弧',['一條直徑和兩條弧','任意三條線'],'兩條半徑交會於圓心。'],
 ['g6nfinal7,g6kfinal8','同一段路，去程 4 分鐘、回程 6 分鐘','哪一程平均速率較快？','去程',['回程','相同'],'距離相同，用時較少，平均速率較快。'],
 ['g6kfinal9','三角形等比例放大 2 倍','對應角會怎樣？','不變',['變成 2 倍','變成 4 倍'],'放大改變邊長，不改變對應角。']];
 for(const args of concepts)add(...args);
 // Keep existing quick drills available, while final-exam mixes include only their own edition.
 pools.g4nfinal8=ChapterMath.pools.g4calc.map(q=>({...q,id:'g4nfinal8|'+q.id}));
 for(const [id,meta] of Object.entries(units))if(meta.mix)pools[id]=Object.entries(units).filter(([,u])=>u.edition===meta.edition&&!u.mix).flatMap(([k])=>pools[k]);
 const original=ChapterMath.makeDeck;
 ChapterMath.makeDeck=(mode,last)=>units[mode]?Practice.balanced((units[mode].mix?Object.keys(units).filter(k=>units[k].edition===units[mode].edition&&!units[k].mix):[mode]).map(k=>[pools[k]]),last):original(mode,last);
 Object.assign(ChapterMath,{units,editions});
})();

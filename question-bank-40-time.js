'use strict';
const QuestionBankTime=(()=>{
 WordZhuyin.addPhrases({冒:['ㄇㄠˋ'],隨:['ㄙㄨㄟˊ'],分工:['ㄈㄣ','ㄍㄨㄥ'],時針:['ㄕˊ','ㄓㄣ'],分針:['ㄈㄣ','ㄓㄣ'],小時:['ㄒㄧㄠˇ','ㄕˊ']});
 const rows=[],unitId='g2kfinal8',source='https://www.cp.ptc.edu.tw/storage/134656/134656_114_B-04_2A.pdf?1767726836=';
 const stamp=(h,m)=>`${h}點${m}分`;
 function add(template,text,value,wrong,hint,explanation,facts,difficulty='標準'){
 const id=`qb40-v1:g2-time:${rows.length+1}`;
 rows.push({id,canonicalId:id,grade:'g2',publisher:'k',subject:'math',term:'上',unit:8,unitTitle:'幾時幾分',schoolYear:'115',advanced:true,wordPractice:true,template,questionType:template,difficulty,text,prompt:'選出正確答案',value:String(value),options:[value,...wrong].map(String),hint,explanation,facts,source,checkedAt:'2026-12-15',scopeStatus:'同版114活動一至四已核；115細目待核'});
 }
 for(const [h,m]of [[1,5],[2,8],[3,12],[4,25],[5,35],[6,42],[8,50],[10,59]])add('數字鐘認讀',`數字鐘顯示${h}:${String(m).padStart(2,'0')}，讀作什麼？`,stamp(h,m),[stamp(m,h),stamp(h+1,m)],'冒號前是幾點，後是幾分。',`左邊的${h}是小時，右邊的${String(m).padStart(2,'0')}是分鐘。`,{kind:'read',h,m},'基礎');
 for(const [h,m,d]of [[2,15,1],[4,20,2],[6,35,1],[8,45,2],[9,10,1],[10,50,2]])add('往後整小時',`現在${stamp(h,m)}，再過${d}小時是幾點幾分？`,stamp(h+d,m),[stamp(h,m+d),stamp(h+d,m+1)],'經過整小時，分鐘的位置不變。',`小時往後數${d}，分鐘仍是${m}分。`,{kind:'shift',h,m,d});
 for(const [h,m,d]of [[3,10,-1],[5,25,-2],[8,40,-1],[11,55,-2]])add('往前整小時',`現在${stamp(h,m)}，${-d}小時前是幾點幾分？`,stamp(h+d,m),[stamp(h-d,m),stamp(h,m+d)],'往前數小時，分鐘不變。',`${h}往前數${-d}是${h+d}，分鐘仍是${m}分。`,{kind:'shift',h,m,d});
 for(const [a,b]of [[1,3],[2,5],[3,7],[4,9],[6,8],[7,10]])add('整時經過時間',`同一天上午${a}點到上午${b}點，經過幾小時？`,`${b-a}小時`,[`${b-a-1}小時`,`${b}小時`],'數兩個時刻之間的間隔，不把起點算一小時。',`從${a}點逐小時數到${b}點，共${b-a}個一小時。`,{kind:'elapsed',a,b});
 for(const n of [2,4,8,11])add('分針大格',`分針指著鐘面數字${n}，表示幾分？`,`${n*5}分`,[`${n}分`,`${n*5+5}分`],'從12起，每一大格是5分。',`${n}個5分是${n*5}分。`,{kind:'minute',n},'基礎');
 const concepts=[
 ['針的分工','一般鐘面上，較短的針用來看什麼？','幾點',['幾分','幾月'],'想想時針的名稱。','時針用來認讀小時，分針用來認讀分鐘。'],
 ['分鐘小格','分針從12順時針走了3小格，表示幾分？','3分',['15分','30分'],'注意這裡說小格。','每小格是1分，3小格就是3分。'],
 ['時針位置','8點50分時，時針最接近哪個數字？','9',['8','10'],'快到下一個整點了。','時針隨分鐘慢慢移動，8點50分已接近9。'],
 ['半點認讀','數字鐘的6:30，也可以怎麼說？','6點半',['6點整','7點半'],'30分是一小時的一半。','6點30分可說成6點半。'],
 ['整點辨認','哪個數字鐘顯示整點？','9:00',['9:05','9:30'],'整點的分鐘是零。','9:00的分鐘是00，所以是9點整。'],
 ['時刻順序','同一天下午，哪個時刻最早？','2:15',['2:50','3:05'],'先比幾點，再比幾分。','2點早於3點；2點15分又早於2點50分。'],
 ['錯誤辨識','小安把4:09讀成4點90分，哪裡讀錯？','09是9分',['4是40點','冒號表示加法'],'分鐘前面的0不表示十位有數量。','09表示9，不是90，正確讀法是4點9分。']
 ];
 for(const [t,text,v,w,h,e]of concepts)add(t,text,v,w,h,e,{kind:'concept'},t==='錯誤辨識'?'進階':'標準');
 // Existing IDs retain answers/difficulty; diagrams improve representation, not counts.
 for(const q of rows)if(q.facts.kind==='minute'){
   q.clock={h:3,m:q.facts.n*5};q.text='看鐘面，長的分針表示幾分？';
   q.questionType='鐘面分針判讀';q.checkedAt='2026-12-16';
 }
 function clockSVG(h,m){
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
   svg.setAttribute('viewBox','0 0 220 220');svg.setAttribute('role','img');svg.setAttribute('aria-label',`鐘面：短時針在${h}與${h+1}之間，長分針指向${m/5}`);svg.classList.add('qbClock');
   const el=(tag,attrs,text)=>{const e=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;svg.append(e);return e;};
   el('circle',{cx:110,cy:110,r:104,fill:'#fff',stroke:'#174e50','stroke-width':3});
   for(let i=0;i<60;i++){const a=i*Math.PI/30,r=i%5?97:92;el('line',{x1:110+r*Math.sin(a),y1:110-r*Math.cos(a),x2:110+101*Math.sin(a),y2:110-101*Math.cos(a),stroke:'#174e50','stroke-width':i%5?1:3});}
   for(let i=1;i<=12;i++){const a=i*Math.PI/6;el('text',{x:110+79*Math.sin(a),y:110-79*Math.cos(a)+7,'text-anchor':'middle','font-size':20,fill:'#173d40','font-family':'sans-serif'},String(i));}
   for(const [kind,angle,r,width]of [['hour',(h%12)*30+m/2,49,7],['minute',m*6,69,4]]){const a=angle*Math.PI/180;el('line',{'data-hand':kind,'data-angle':angle,x1:110,y1:110,x2:110+r*Math.sin(a),y2:110-r*Math.cos(a),stroke:'#173d40','stroke-width':width,'stroke-linecap':'round'});}
   el('circle',{cx:110,cy:110,r:5,fill:'#173d40'});return svg;
 }
 function render(q){
   document.body.classList.toggle('qbClockMode',!!q.clock);const box=document.getElementById('equation');box.classList.toggle('qbClockQuestion',!!q.clock);if(!q.clock)return;
   const label=document.createElement('div');label.className='qbClockLabel';while(box.firstChild)label.append(box.firstChild);box.append(label,clockSVG(q.clock.h,q.clock.m));
 }
 const pool=ChapterMath.pools[unitId],ids=new Set(pool.map(q=>q.id));pool.push(...rows.filter(q=>!ids.has(q.id)));
 ChapterMath.pools.g2kfinal=Object.entries(ChapterMath.units).filter(([,u])=>u.edition==='g2k'&&!u.mix).flatMap(([id])=>ChapterMath.pools[id]);
 return {rows,unitId,source,clockSVG,render};
})();

'use strict';
// Exact geometry, deterministic labels and original short-answer learning items.
const MathVisual=(()=>{
 const pools={},modes={};
 const titles={boundary:'扇形・找周長邊界',fraction:'扇形・占全圓多少',length:'扇形・周長快判',area:'扇形・面積快判',combine:'拼合與挖空',all:'扇形看圖綜合',proof:'數學小老師・扇形批改'};
 for(const [type,title]of Object.entries(titles)){const key='g6visual-'+type;modes[key]={type,proof:type==='proof'};pools[key]=[];ChapterMath.labels[key]='六年級・'+title;}
 function add(type,n,spec){const q={id:'sector-v1-'+type+'-'+n,advanced:true,mathVisual:true,...spec};q.options=[q.value,...q.wrong];delete q.wrong;q.hint=q.explanation;if(new Set(q.options).size!==3)throw Error(q.id+' ambiguous choices');pools['g6visual-'+type].push(q);return q;}
 const angles=[90,180,270,90,180,270,90,180,270,90];
 const shares={90:'1/4',180:'1/2',270:'3/4'};
 const shareOptions=['1/4','1/2','3/4'];
 for(let i=0;i<10;i++){
  const theta=angles[i],rotation=[-90,0,90,180][i%4],geometry={kind:'sector',theta,rotation};
  add('boundary',i+1,{text:'周長要算哪些邊？',prompt:'A 是弧線，B、C 是直線邊。',geometry:{...geometry,edges:true},value:'A＋B＋C',wrong:['只有 A','A＋B'],explanation:'沿外圍走一圈，要走過弧 A 和兩條半徑 B、C；不能漏掉其中一條直線邊。'});
  add('fraction',i+1,{text:'有色部分占全圓的多少？',prompt:'看圓心角與有色區域。',geometry:{...geometry,full:true,angle:true},value:shares[theta],wrong:shareOptions.filter(x=>x!==shares[theta]),explanation:theta+'° 占 360° 的 '+shares[theta]+'；比較的是面積比例，不是邊長比例。'});
  const r=[2,4,6,8,10][i%5],a=i<5?90:180,arc=+(2*r*3.14*a/360).toFixed(2),perimeter=+(arc+2*r).toFixed(2);
  add('length',i+1,{text:'扇形周長怎麼算？',prompt:`弧長 ${arc} 公分；半徑 ${r} 公分。`,geometry:{kind:'sector',theta:a,rotation,radius:r,edges:true},value:`${arc}＋${r}＋${r}`,wrong:[String(arc),`${arc}＋${r}`],calculation:{r,theta:a,arc,perimeter},explanation:`弧 A 長 ${arc} 公分，B、C 各是 ${r} 公分。周長＝${arc}＋${r}＋${r}＝${perimeter} 公分。`});
  const full=[40,64,80,100,120][i%5],value=full*theta/360;
  add('area',i+1,{text:'有色扇形的面積是多少？',prompt:`整個圓的面積是 ${full} 平方公分。`,geometry:{...geometry,full:true,angle:true},value:String(value),wrong:[String(full),String(theta===180?full/4:full/2)],unit:'平方公分',calculation:{full,theta,area:value},explanation:`有色部分占全圓的 ${shares[theta]}，所以面積是 ${full}×${shares[theta]}＝${value} 平方公分。面積單位是平方公分。`});
 }
 for(let i=0;i<5;i++){
  const rotation=[0,90,180,270,45][i];
  add('combine',i+1,{text:'拼成半圓後，周長算哪些邊？',prompt:'大小相同、沒有重疊；D 是內部接縫。',geometry:{kind:'joined',rotation,edges:true},value:'A＋B＋C',wrong:['A＋B＋C＋D','只有 A'],explanation:'拼成半圓後，弧 A、直線 B 與 C 在外圍；D 藏在圖形內部，不算周長。不能把兩個扇形的周長直接相加。'});
  const part=[5,8,10,12,15][i];
  add('combine',i+6,{text:'兩塊合起來的面積是多少？',prompt:`每塊 ${part} 平方公分，沒有重疊。`,geometry:{kind:'joined',rotation},value:String(part*2),wrong:[String(part),String(part*4)],unit:'平方公分',calculation:{part,area:part*2},explanation:`兩塊沒有重疊，面積可以相加：${part}＋${part}＝${part*2} 平方公分。接縫本身沒有面積。`});
  add('combine',i+11,{text:'挖掉扇形後，剩下的面積怎麼算？',prompt:'求有色部分；空白處已挖掉。',geometry:{kind:'cutout',rotation},value:'正方形－扇形',wrong:['正方形＋扇形','只有扇形'],explanation:'有色部分原本在正方形裡。把挖掉的四分之一圓面積扣除，才是剩下的面積；不把空白區算進去。'});
  add('combine',i+16,{text:'挖掉扇形後，周長算哪些邊？',prompt:'A 是凹進去的弧；B、C 是保留的直邊。',geometry:{kind:'cutout',rotation,edges:true},value:'A＋B＋C',wrong:['只有 B＋C','正方形四邊'],explanation:'剩餘圖形的邊界包含凹弧 A 和兩條直邊 B、C。原正方形的另外兩邊已被挖掉；凹進去的弧仍是外圍邊界。'});
 }
 // Twenty distinct composite tasks; every outline is a true circular-arc SVG path in cm.
 // A dashed construction line is never part of the filled region's perimeter.
 const circle=(x,y,r)=>`M${x+r} ${y} A${r} ${r} 0 0 1 ${x-r} ${y} A${r} ${r} 0 0 1 ${x+r} ${y} Z`;
 const rect=(w,h)=>`M0 0 H${w} V${h} H0 Z`;
 const composite=(n,description,bounds,contours,guides,metric,prompt,answer,wrong,explanation,labels=[])=>{
  const unit=metric==='area'?'平方公分':'公分';
  add('combine',n,{text:metric==='area'?'有色部分面積是多少？':'有色圖形的周長是多少？',prompt:prompt+'（π＝3.14）',geometry:{kind:'composite',description,bounds,contours,guides,labels,metric},value:String(answer),wrong:wrong.map(String),unit,explanation,concept:description,difficulty:n<=26?'標準':'進階'});
 };
 composite(21,'正方形外接四分之一圓', [0,0,16,8],['M0 0 H8 A8 8 0 0 1 16 8 H0 Z'],['M8 0 V8'], 'area','正方形邊長8，90°扇形半徑8。',114.24,[64,50.24],'正方形8×8＝64；四分之一圓8×8×3.14÷4＝50.24。合起來是114.24平方公分。',[[4,8.65,'8'],[12,8.65,'8']]);
 composite(22,'長方形外接半圓的外圍', [0,0,13,6],['M0 0 H10 A3 3 0 0 1 10 6 H0 Z'],['M10 0 V6'],'perimeter','長方形長10、寬6，半圓直徑6。',35.42,[41.42,29.42],'外圍有兩條10公分、一條6公分和半圓弧3×3.14；接縫不算。周長＝20＋6＋9.42＝35.42公分。',[[5,6.65,'10'],[-0.75,3,'6']]);
 composite(23,'兩個半圓與長方形拼成膠囊形',[-2,0,14,4],['M0 0 H10 A2 2 0 0 1 10 4 H0 A2 2 0 0 1 0 0 Z'],['M0 0 V4','M10 0 V4'],'area','長方形長10、寬4，兩端各接半圓。',52.56,[46.28,65.12],'兩端半圓合成一個半徑2的圓，面積12.56；長方形面積40。合計52.56平方公分。',[[5,4.6,'10'],[0.8,2,'4']]);
 composite(24,'正方形相鄰兩邊各接半圓',[0,-3,9,9],['M0 0 A3 3 0 0 1 6 0 A3 3 0 0 1 6 6 H0 Z'],['M0 0 H6 V6'],'perimeter','正方形邊長6，兩個半圓直徑皆為6。',30.84,[42.84,21.42],'兩個半圓弧合成一圈，長6×3.14＝18.84；另兩條外邊各6。周長＝18.84＋12＝30.84公分。',[[3,6.65,'6']]);
 composite(25,'正方形挖掉內切圓',[0,0,8,8],[rect(8,8),circle(4,4,4)],['M4 4 H8'],'area','正方形邊長8，中央圓直徑8。',13.76,[50.24,64],'圓半徑4，面積50.24；正方形面積64。陰影＝64－50.24＝13.76平方公分。',[[4,8.65,'8']]);
 composite(26,'長方形邊上挖半圓的凹弧',[0,0,8,6],['M0 0 A4 4 0 0 0 8 0 V6 H0 Z'],['M0 0 H8'],'perimeter','長方形長8、寬6，挖去直徑8的半圓。',32.56,[28,40.56],'原上邊不再是邊界，改算凹弧4×3.14＝12.56；其餘8＋6＋6＝20。周長32.56公分。',[[4,6.6,'8'],[-0.7,3,'6']]);
 composite(27,'同心圓環的面積',[0,0,12,12],[circle(6,6,6),circle(6,6,2)],['M6 6 H12','M6 6 V4'],'area','外圓半徑6、內圓半徑2。',100.48,[113.04,50.24],'圓環面積＝（6×6－2×2）×3.14＝32×3.14＝100.48平方公分。');
 composite(28,'半圓環的內外弧與端點直邊',[0,0,12,6],['M0 6 A6 6 0 0 1 12 6 H9 A3 3 0 0 0 3 6 Z'],['M6 6 V0','M6 6 H9'],'perimeter','外半徑6、內半徑3。',34.26,[28.26,46.26],'兩段半圓弧長（6＋3）×3.14＝28.26；兩端直邊各6－3＝3。合計34.26公分。');
 composite(29,'四分之一圓環的面積',[0,0,8,8],['M8 0 A8 8 0 0 1 0 8 V4 A4 4 0 0 0 4 0 Z'],['M0 4 V0 H4'],'area','圓心角90°，外半徑8、內半徑4。',37.68,[50.24,12.56],'兩個四分之一圓相減：（8×8－4×4）×3.14÷4＝37.68平方公分。');
 composite(30,'四分之三圓環的完整邊界',[-4,-4,8,8],['M0 -4 A4 4 0 1 1 -4 0 H-2 A2 2 0 1 0 0 -2 Z'],['M-2 0 H0 V-2'],'perimeter','圓心角270°，外半徑4、內半徑2。',32.26,[28.26,40.26],'內外兩弧合計（4＋2）×2×3.14×3/4＝28.26；兩端各2，周長32.26公分。');
 composite(31,'對角四分之一圓的重疊葉形',[0,0,8,8],['M8 0 A8 8 0 0 1 0 8 A8 8 0 0 1 8 0 Z'],['M0 8 H0 V0 H8','M8 0 V8 H0'],'area','邊長8的正方形，對角各有半徑8的90°扇形。',36.48,[100.48,50.24],'兩個四分之一圓的面積和是100.48；它們合起來蓋住整個正方形64。重疊處＝100.48－64＝36.48平方公分。',[[4,-0.43,'8'],[-0.65,4,'8']]);
 const diag8=Math.SQRT1_2*8;
 composite(32,'同心扇形重疊45度後的聯集', [0,-8,8,8+diag8],[`M0 0 V-8 A8 8 0 0 1 ${diag8} ${diag8} Z`],[`M0 0 L${diag8} ${-diag8}`,'M0 0 H8'],'area','兩個90°扇形半徑8，重疊45°。求合起來的面積。',75.36,[100.48,25.12],'不能把重疊區算兩次。合成圓心角90＋90－45＝135°，面積8×8×3.14×135/360＝75.36平方公分。');
 composite(33,'大半圓挖去兩個不同直徑的小半圓',[0,0,12,6],['M0 6 A6 6 0 0 1 12 6 A4 4 0 0 0 4 6 A2 2 0 0 0 0 6 Z'],['M0 6 H12'],'area','大半圓直徑12，小半圓直徑4和8。',25.12,[56.52,31.4],'大半圓半徑6，兩小半圓半徑2、4；（36－4－16）×3.14÷2＝25.12平方公分。',[[2,6.65,'4'],[8,6.65,'8']]);
 composite(34,'大半圓挖去單側小半圓仍保留直徑一段',[0,0,12,6],['M0 6 A6 6 0 0 1 12 6 H4 A2 2 0 0 0 0 6 Z'],['M0 6 H4'],'perimeter','大半圓直徑12，左側挖去直徑4的半圓。',33.12,[25.12,37.12],'外大弧6π、內凹弧2π，以及留下的直邊12－4＝8。周長＝8×3.14＋8＝33.12公分。',[[2,6.65,'4'],[8,6.65,'8']]);
 composite(35,'四分之一圓的圓心角處挖小正方形',[0,0,10,10],['M4 0 H10 A10 10 0 0 1 0 10 V4 H4 Z'],['M0 4 V0 H4'],'area','90°扇形半徑10，挖去邊長4的正方形。',62.5,[78.5,94.5],'四分之一圓面積10×10×3.14÷4＝78.5，扣掉正方形16，剩62.5平方公分。',[[2,2,'4']]);
 composite(36,'長方形左右各挖一個半圓',[0,0,12,6],['M0 0 H12 A3 3 0 0 0 12 6 H0 A3 3 0 0 0 0 0 Z'],['M0 0 V6','M12 0 V6'],'perimeter','長方形長12、寬6，兩側各挖直徑6的半圓。',42.84,[36,30.84],'上下直邊長24；兩個凹半圓弧合成半徑3的圓周18.84。合計42.84公分。',[[6,6.65,'12'],[-0.75,3,'6']]);
 composite(37,'正方形四角各挖四分之一圓',[0,0,6,6],['M3 0 A3 3 0 0 0 6 3 A3 3 0 0 0 3 6 A3 3 0 0 0 0 3 A3 3 0 0 0 3 0 Z'],[rect(6,6)],'area','正方形邊長6，四角各挖半徑3的90°扇形。',7.74,[28.26,27.74],'四個四分之一圓合成一個半徑3的圓，面積28.26。留下36－28.26＝7.74平方公分。',[[3,6.55,'6']]);
 composite(38,'相鄰四分之一扇形半徑不同的階梯邊界',[0,-6,6,9],['M0 0 V-6 A6 6 0 0 1 6 0 H3 A3 3 0 0 1 0 3 Z'],['M0 0 H3'],'perimeter','兩個90°扇形半徑6和3，共用一段半徑。',26.13,[23.13,32.13],'兩弧合計（6＋3）×3.14÷2＝14.13；三條外直邊6、3、6－3，共12。周長26.13公分。');
 composite(39,'半圓等積移補',[0,0,6,9],['M0 0 A3 3 0 0 0 6 0 V6 A3 3 0 0 1 0 6 Z'],['M0 0 H6','M0 6 H6'],'area','邊長6的正方形，上方挖去半圓、下方接相同半圓。',36,[21.87,50.13],'挖去的半圓和接上的半圓面積相等，互相抵消；總面積仍是6×6＝36平方公分。',[[3,6.6,'6']]);
 composite(40,'長方形有兩個不等大的圓孔', [0,0,10,6],[rect(10,6),circle(3,3,2),circle(8,3,1)],['M3 3 H5','M8 3 H9'],'perimeter','長10、寬6，圓孔半徑2和1。外圍與孔邊都要算。',50.84,[32,44.56],'外框周長（10＋6）×2＝32；兩個圓孔周長（2＋1）×2×3.14＝18.84。總邊界50.84公分。',[[5,6.65,'10'],[-0.75,3,'6']]);
 pools['g6visual-all']=Object.entries(pools).filter(([k])=>!['g6visual-all','g6visual-proof'].includes(k)).flatMap(([,v])=>v);
 const proofSources=[...pools['g6visual-length'].slice(0,4),...pools['g6visual-area'].slice(0,4),...pools['g6visual-combine'].slice(0,4)];
 proofSources.forEach((source,i)=>{
  const isLength=i<4,isArea=i<8;
  const steps=isLength?['先找弧長和半徑。','周長只算弧線。']:isArea?['先找有色部分占全圓多少。','扇形面積一定等於全圓面積。']:['先看拼合後的外圍。','內部接縫 D 也算周長。'];
  const correct=isLength?'弧長＋兩條半徑':isArea?'全圓面積×占比':'不算內部接縫';
  const wrong=isLength?['只算弧長','弧長＋一條半徑']:isArea?['只算全圓面積','全圓面積＋占比']:['算入內部接縫','只算內部接縫'];
  add('proof',i+1,{...source,id:'sector-proof-v1-'+(i+1),text:'小老師，先找錯誤步驟，再訂正。',prompt:'點選有錯的那一步。',mathProof:{steps,error:1},value:correct,wrong,explanation:source.explanation});
 });
 for(const [key,rows]of Object.entries(pools))ChapterMath.pools[key]=rows;
 const original=ChapterMath.makeDeck;
 ChapterMath.makeDeck=(key,last)=>pools[key]?Practice.order(pools[key].map(q=>({...structuredClone(q),options:StarMath.shuffle([...q.options])})),last):original(key,last);
 const ns='http://www.w3.org/2000/svg';
 function diagram(g,reveal=false){
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 420 280');svg.setAttribute('role','img');svg.classList.add('mathDiagram');svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  const desc=g.kind==='composite'?g.description:g.kind==='joined'?'兩個四分之一圓合成半圓，D 是內部接縫':g.kind==='cutout'?'正方形挖掉角落四分之一圓，剩下有色區域':`${g.theta} 度扇形`;
  svg.setAttribute('aria-label',desc+(g.edges?'；A 為弧，B、C 為兩條外圍直邊':'')+(g.radius?`；半徑${g.radius}公分`:''));
  const el=(tag,attrs,parent=svg)=>{const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));parent.append(n);return n;};
  const text=(str,x,y,attrs={})=>{const t=el('text',{x,y,'text-anchor':'middle','dominant-baseline':'middle','font-size':21,fill:'#173f45',...attrs});t.textContent=str;return t;};
  const label=(str,x,y)=>{el('circle',{cx:x,cy:y,r:15,fill:'#fff',stroke:'#295f66','stroke-width':1.5});text(str,x,y,{'font-weight':700});};
  const edge={fill:'none',stroke:reveal?'#ba4c24':'#246673','stroke-width':reveal?5:3,'stroke-linecap':'round'};
  if(g.kind==='composite'){
   // Scale all outlines and guides together; label text remains upright and legible.
   svg.classList.add('compositeDiagram');
   svg.setAttribute('viewBox','0 0 320 220');
   const [x,y,w,h]=g.bounds,scale=Math.min(244/w,164/h),tx=160-(x+w/2)*scale,ty=108-(y+h/2)*scale;
   const grp=el('g',{transform:`translate(${tx} ${ty}) scale(${scale})`});
   const boundary={...edge,'vector-effect':'non-scaling-stroke','stroke-width':reveal?4:2.4,'stroke-linejoin':'round'};
   el('path',{d:g.contours.join(' '),...boundary,fill:'#a8ddd1','fill-rule':'evenodd'},grp);
   // Keep the boundary dark and construction marks lighter/dashed, even during review.
   for(const d of g.guides)el('path',{d,fill:'none',stroke:'#72828b','stroke-width':1.4,'stroke-dasharray':'5 4','vector-effect':'non-scaling-stroke'},grp);
   for(const [lx,ly,labelText] of g.labels)text(labelText,tx+lx*scale,ty+ly*scale,{'font-size':19,'font-weight':700,stroke:'#fff','stroke-width':3,'paint-order':'stroke','stroke-linejoin':'round'});
  }else if(g.kind==='sector'){
   const cx=210,cy=140,r=94,start=g.rotation??-90,end=start+g.theta;
   const pt=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
   const p=pt(start),q=pt(end),mid=pt(start+g.theta/2),arc=`M${p} A${r} ${r} 0 ${g.theta>180?1:0} 1 ${q}`;
   if(g.full)el('circle',{cx,cy,r,fill:'#f4f7f7',stroke:'#7b9094','stroke-width':2,'stroke-dasharray':'5 5'});
   el('path',{d:`M${cx} ${cy} L${p} A${r} ${r} 0 ${g.theta>180?1:0} 1 ${q} Z`,fill:'#bde3db',stroke:'none'});
   el('path',{d:arc,...edge});el('path',{d:`M${p} L${cx} ${cy} L${q}`,...edge});el('circle',{cx,cy,r:3,fill:'#173f45'});
   if(g.edges){label('A',cx+(mid[0]-cx)*1.2,cy+(mid[1]-cy)*1.2);label('B',(cx+p[0])/2,(cy+p[1])/2);label('C',(cx+q[0])/2,(cy+q[1])/2);}
   if(g.angle)text(g.theta+'°',210,263);
   if(!g.full){
    const pts=[[cx,cy],p,q];
    for(let a=start;a<=end;a++)pts.push(pt(a));
    if(g.edges)pts.push([cx+(mid[0]-cx)*1.2,cy+(mid[1]-cy)*1.2]);
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs)-22,y=Math.min(...ys)-22;
    svg.setAttribute('viewBox',[x,y,Math.max(...xs)-x+22,Math.max(...ys)-y+22].join(' '));
   }else svg.setAttribute('viewBox','90 25 240 255');
  }else if(g.kind==='joined'){
   // Rotate the shape and label anchors together; keep text itself upright.
   const rotate=(x,y)=>{const a=(g.rotation||0)*Math.PI/180;return [210+(x-210)*Math.cos(a)-(y-140)*Math.sin(a),140+(x-210)*Math.sin(a)+(y-140)*Math.cos(a)];};
   const grp=el('g',{transform:`rotate(${g.rotation||0} 210 140)`});
   el('path',{d:'M210 140 L116 140 A94 94 0 0 1 210 46 Z',fill:'#bde3db'},grp);el('path',{d:'M210 140 L210 46 A94 94 0 0 1 304 140 Z',fill:'#f3cf80'},grp);
   el('path',{d:'M116 140 A94 94 0 0 1 304 140 L116 140',...edge},grp);el('path',{d:'M210 140 L210 46',fill:'none',stroke:'#697d82','stroke-width':2,'stroke-dasharray':'6 5'},grp);
   if(g.edges)for(const [s,x,y]of [['A',210,26],['B',160,157],['C',260,157],['D',226,94]])label(s,...rotate(x,y));
   const anchors=[[116,140],[304,140],[210,46],[210,26],[160,157],[260,157],[226,94]];
   for(let a=180;a<=360;a++)anchors.push([210+94*Math.cos(a*Math.PI/180),140+94*Math.sin(a*Math.PI/180)]);
   const pts=anchors.map(p=>rotate(...p));
   const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs)-23,y=Math.min(...ys)-23;
   svg.setAttribute('viewBox',[x,y,Math.max(...xs)-x+23,Math.max(...ys)-y+23].join(' '));
  }else if(g.kind==='cutout'){
   const grp=el('g',{transform:`rotate(${g.rotation||0} 210 140)`});
   el('rect',{x:124,y:54,width:172,height:172,fill:'#fff',stroke:'#a0adb0','stroke-width':2,'stroke-dasharray':'5 5'},grp);
   el('path',{d:'M296 54 L296 226 L124 226 A172 172 0 0 0 296 54 Z',...edge,fill:'#bde3db'},grp);
   const rotate=(x,y)=>{const a=(g.rotation||0)*Math.PI/180;return [210+(x-210)*Math.cos(a)-(y-140)*Math.sin(a),140+(x-210)*Math.sin(a)+(y-140)*Math.cos(a)];};
   if(g.edges)for(const [s,x,y]of [['A',246,173],['B',210,246],['C',316,140]])label(s,...rotate(x,y));
   svg.setAttribute('viewBox','68 -2 284 284');
  }
  return svg;
 }
 function render(q){
  document.querySelector('.mathProofSteps')?.remove();
  document.body.classList.toggle('mathVisualMode',!!q.mathVisual);$('equation').classList.toggle('mathVisualQuestion',!!q.mathVisual);if(!q.mathVisual)return;
  const box=$('equation');box.classList.remove('proofPaper');box.replaceChildren();const title=document.createElement('strong');title.className='mathQuestionTitle';title.textContent=q.text;box.append(title,diagram(q.geometry));
  const note=document.createElement('span');note.className='mathFigureNote';note.textContent=q.prompt+(q.unit?'（單位：'+q.unit+'）':'');box.append(note);box.setAttribute('aria-label',q.text+' '+q.prompt);
  if(q.mathProof){
   $('choices').hidden=true;const steps=document.createElement('div');steps.className='mathProofSteps';
   q.mathProof.steps.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=(i+1)+'．'+s;b.onclick=()=>{tick();if(phase!=='playing'||answered||b.disabled||!b.isConnected)return;if(i!==q.mathProof.error){choose(Symbol('math-step-error'),b);feedback('這一步沒有錯；再檢查另一個步驟。','retry');return;}steps.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add('circled');steps.hidden=true;note.textContent='已找到錯誤步驟，選出正確的訂正方式。';$('choices').hidden=false;feedback('找到錯誤了，選正確的訂正方式。');};steps.append(b);});$('choices').before(steps);
  }
 }
 function review(q){document.body.classList.add('idiomReading');const box=$('idiomReview');box.replaceChildren();box.setAttribute('aria-label','數學看圖解說');for(const [tag,str]of [['strong','答對了！'+q.value+(q.unit?' '+q.unit:'')],['p',q.explanation],['small','閱讀暫停計時 · 看完再點下一題']]){const n=document.createElement(tag);n.textContent=str;box.append(n);}box.hidden=false;const old=$('equation').querySelector('svg');if(old)old.replaceWith(diagram(q.geometry,true));$('equation').querySelectorAll('button').forEach(b=>b.disabled=true);feedback('看懂外圍與區域，再繼續。','good');}
 return {pools,modes,diagram,render,review};
})();

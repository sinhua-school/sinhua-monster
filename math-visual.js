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
  const desc=g.kind==='joined'?'兩個四分之一圓合成半圓，D 是內部接縫':g.kind==='cutout'?'正方形挖掉角落四分之一圓，剩下有色區域':`${g.theta} 度扇形`;
  svg.setAttribute('aria-label',desc+(g.edges?'；A 為弧，B、C 為兩條外圍直邊':'')+(g.radius?`；半徑${g.radius}公分`:''));
  const el=(tag,attrs,parent=svg)=>{const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));parent.append(n);return n;};
  const text=(str,x,y,attrs={})=>{const t=el('text',{x,y,'text-anchor':'middle','dominant-baseline':'middle','font-size':21,fill:'#173f45',...attrs});t.textContent=str;return t;};
  const label=(str,x,y)=>{el('circle',{cx:x,cy:y,r:15,fill:'#fff',stroke:'#295f66','stroke-width':1.5});text(str,x,y,{'font-weight':700});};
  const edge={fill:'none',stroke:reveal?'#ba4c24':'#246673','stroke-width':reveal?5:3,'stroke-linecap':'round'};
  if(g.kind==='sector'){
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

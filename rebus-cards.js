'use strict';
// Exact typographic puzzles: SVG keeps every count, position and symbol deterministic.
const RebusCards=(()=>{
 const ns='http://www.w3.org/2000/svg';let serial=0;
 function create(kind,clue,diagram){
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.setAttribute('role','img');svg.setAttribute('aria-label',clue);svg.classList.add('idiomPicture','rebusCard');
  function el(tag,attrs){const n=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));svg.append(n);return n;}
  function text(value,x,y,size=64,attrs={}){const n=el('text',{x,y,'font-size':size,'text-anchor':'middle','dominant-baseline':'central',fill:'#183e40','font-family':'ClassroomKai, DFKai-SB, BiauKai, serif',...attrs});n.textContent=value;return n;}
  function line(x1,y1,x2,y2,attrs={}){return el('line',{x1,y1,x2,y2,stroke:'#183e40','stroke-width':6,'stroke-linecap':'round',...attrs});}
  function rect(x,y,width,height,attrs={}){return el('rect',{x,y,width,height,fill:'none',stroke:'#183e40','stroke-width':4,...attrs});}
  rect(3,3,314,314,{rx:18,fill:'#fffce7',stroke:'#e5d89c','stroke-width':2});
  if(kind>=1&&kind<=10){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   switch(kind){
    case 1:text('五',80,116,64,ink);text('十',210,232,64,ink);break;
    case 3:text('✓',225,74,88,{fill:'#23735b','font-family':'sans-serif'});text('×',205,238,88,{fill:'#a52f24','font-family':'sans-serif'});break;
    case 4:for(let i=0;i<9;i++)text(i===8?'舉':'此',[65,160,255][i%3],[67,160,254][Math.floor(i/3)],48,ink);break;
    case 5:text('七',160,65,60,ink);text('八',160,222,60,ink);break;
    case 7:text('意',235,155,66,ink);break;
    case 8:text('意',90,236,58,ink);text('意',230,236,58,ink);break;
    case 10:text('同',98,183,112,ink);text('異',260,237,32,ink);break;
   }
   return svg;
  }
  if(kind>=11&&kind<=20){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   switch(kind){
    case 13:for(const [x,y] of [[160,40],[260,85],[278,162],[255,246],[160,280],[65,246],[42,162],[65,85]])text('說',x,y,36,ink);break;
    case 14:text('正',162,154,42,{...ink,fill:'#fffdf0'});text('懷',162,239,38,ink);break;
    case 15:text('一',160,48,64,ink);text('3',160,267,46,{...ink,transform:'rotate(180 160 267)','font-family':'sans-serif'});break;
    case 16:text('三',283,192,26,ink);text('分',283,225,26,ink);break;
    case 17:for(const x of [54,160,266])text('言',x,99,58,ink);for(const x of [94,224])text('語',x,232,62,ink);break;
    case 18:text('德',55,137,29,ink);text('望',259,210,42,ink);break;
    case 19:text('無',64,59,35,ink);text('有',202,104,47,ink);break;
    case 20:text('應',111,199,35,ink);text('合',267,202,35,ink);break;
   }
   return svg;
  }
  if(kind>=21&&kind<=30){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   switch(kind){
    case 23:{
     const id='rebus-art3-half-'+serial++;const defs=el('defs',{});
     const clip=document.createElementNS(ns,'clipPath');clip.id=id;
     const box=document.createElementNS(ns,'rect');
     for(const [k,v]of Object.entries({x:0,y:0,width:320,height:162}))box.setAttribute(k,v);
     clip.append(box);defs.append(clip);
     for(const [word,x]of [['信',89],['疑',231]])text(word,x,162,98,{...ink,'clip-path':'url(#'+id+')'});
     break;
    }
    case 24:for(const x of [86,234])for(const y of [82,232])text('大',x,y,100,{fill:'none',stroke:'#173d39','stroke-width':1.7,'font-weight':700});break;
    case 28:for(const x of [49,269])text('得',x,139,60,ink);break;
    case 29:text('字',86,142,110,ink);text('1000金',258,152,29,ink);break;
    case 30:for(const x of [148,250])for(let i=0;i<5;i++)text('行',x,109+i*26,25,ink);break;
   }
   return svg;
  }
  // art7: generated scenes, exact symbols and text clues.
  if(kind>=61&&kind<=70){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   if(kind===62)text('天',160,83,68,{fill:'none',stroke:'#173d39','stroke-width':1.5});
   if(kind===66){text('霜',160,77,60,ink);text('雪',160,235,60,ink);text('↓',160,155,36,ink);}
   if(kind===67)text('油',239,91,46,ink);
   if(kind===68){for(const y of [54,122,190])text('丈',159,y,43,ink);text('↑',239,129,48,ink);}
   if(kind===69)text('≠',160,160,58,ink);
   return svg;
  }
  // art10: generated artwork with exact, minimal character clues.
  if(kind>=91&&kind<=100){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   if(kind===96){text('材',120,164,100,ink);text('用',254,214,26,ink);}
   if(kind===97){text('題',62,224,24,ink);text('作',212,136,100,ink);}
   if(kind===98){text('驚',143,104,94,ink);text('怪',272,177,24,ink);}
   if(kind===99){text('西',91,40,24,ink);text('東',239,40,24,ink);text('望',28,176,28,ink);text('張',306,176,28,ink);}
   if(kind===100){text('東',83,190,83,{...ink,transform:'rotate(180 83 190)'});text('西',238,190,83,{...ink,transform:'rotate(18 238 190)'});}
   return svg;
  }
  // art9: complete generated scenes; only essential exact wordplay is overlaid.
  if(kind>=81&&kind<=90){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   if(kind===85){
    const ink={fill:'#173d39','font-weight':700};
    text('新',239,146,36,ink);
    text('→',155,75,40,ink);
    text('≠',155,239,40,ink);
   }
   return svg;
  }
  // art8: generated subjects; exact glyphs preserve the inside/outside clues.
  if(kind>=71&&kind<=80){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   if(kind===71)text('123',160,158,70,{...ink,'font-family':'sans-serif'});
   if(kind===74)text('章',208,148,75,ink);
   if(kind===75)text('刀',160,154,64,ink);
   if(kind===76){text('話',142,77,55,ink);text('話',162,174,61,ink);}
   if(kind===77){text('弦',91,237,22,ink);text('音',248,160,78,ink);}
   if(kind===78){text('言',88,154,70,ink);text('意',248,154,70,ink);}
   if(kind===80)text('字',151,157,94,{...ink,fill:'#111111'});
   return svg;
  }
  // art6: generated scenes and exact directional/type clues.
  if(kind>=51&&kind<=60){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700,stroke:'#fffce7','stroke-width':2,'paint-order':'stroke'};
   if(kind===51){text('↑',135,72,48,ink);text('↓',274,140,48,ink);}
   if(kind===52){text('北',160,24,26,ink);text('南',160,297,26,ink);text('西',25,160,26,ink);text('東',295,160,26,ink);text('地',160,95,32,ink);text('天',160,225,32,ink);}
   if(kind===53){text('天',160,65,38,ink);text('地',160,240,38,{...ink,fill:'#fffce7',stroke:'#173d39'});}
   if(kind===54){text('天',80,160,42,{...ink,transform:'rotate(180 80 160)'});text('地',240,160,42,{...ink,transform:'rotate(180 240 160)'});}
   if(kind===55)text('天',150,135,34,ink);
   if(kind===59){text('原來',80,25,24,ink);text('後來',240,25,24,ink);}
   return svg;
  }
  // art5: generated subjects with deterministic clue typography.
  if(kind>=41&&kind<=50){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   if(kind===41){for(const [x,y]of [[160,42],[248,74],[280,157],[248,243],[160,273],[72,243],[40,157],[72,74]])text('面',x,y,26,ink);rect(123,142,74,36,{rx:8,fill:'#fffce7',stroke:'none'});text('玲瓏',160,160,28,ink);}
   if(kind===43){for(let i=0;i<10;i++)text(i===9?'生':'死',40+60*(i%5),i<5?23:173,22,ink);}
   if(kind===44){for(const y of [59,121])for(const x of [50,104,160,214,269])text('全',x,y,22,ink);for(const y of [205,266])for(const x of [50,104,160,214,269])text('美',x,y,22,ink);}
   if(kind===45){text('發出100次',90,54,23,ink);text('命中100次',230,54,23,ink);}
   if(kind===46){text('1000方',80,70,29,ink);text('100計',240,70,29,ink);}
   if(kind===47){text('1000言',80,70,32,ink);text('10000語',240,70,30,ink);}
   if(kind===48)text('10000人',160,38,30,ink);
   if(kind===49)text('其',160,160,65,ink);
   if(kind===50){text('行',218,77,56,ink);text('效',218,235,56,ink);}
   return svg;
  }
  // art4: generated illustrations; exact glyphs remain selectable SVG text.
  if(kind>=31&&kind<=40){
   el('image',{href:'rebus-art-'+String(kind).padStart(3,'0')+'.webp',x:0,y:0,width:320,height:320,preserveAspectRatio:'xMidYMid meet'});
   const ink={fill:'#173d39','font-weight':700};
   switch(kind){
    case 33:text('清',148,71,66,ink);text('楚',71,217,66,ink);text('楚',219,217,66,ink);break;
    case 35:for(const [x,y]of [[160,44],[249,72],[274,159],[249,248],[160,273],[70,248],[46,159],[70,72]])text('方',x,y,46,ink);break;
    case 36:
     for(const [x,y]of [[160,105],[106,158],[214,158],[160,214]])text('通',x,y,20,ink);
     for(const [x,y]of [[110,21],[210,21],[33,104],[287,104],[33,176],[287,176],[110,270],[210,270]])text('達',x,y,17,ink);
     break;
    case 39:for(const [x,y]of [[65,70],[58,164],[59,260],[259,69],[262,163],[263,262]])text('神',x,y,24,ink);break;
   }
   return svg;
  }
  if(Array.isArray(diagram)){
   for(const item of diagram){
    const stroke=item.color||'#183e40';
    switch(item.type){
     case 'text':text(item.text,item.x,item.y,item.size||64,{...(item.rotate?{transform:'rotate('+item.rotate+' '+item.x+' '+item.y+')'}:{}),...(item.family?{'font-family':item.family}:{}),...(item.outline?{fill:'#fffce7',stroke,'stroke-width':2}:{fill:stroke})});break;
     case 'line':line(item.x1,item.y1,item.x2,item.y2,{stroke,'stroke-width':item.width||5,...(item.dash?{'stroke-dasharray':'6 7'}:{})});break;
     case 'rect':rect(item.x,item.y,item.width,item.height,{fill:item.fill||'none',stroke});break;
     case 'circle':el('circle',{cx:item.cx,cy:item.cy,r:item.r,fill:item.fill||'none',stroke,'stroke-width':3});break;
     case 'path':el('path',{d:item.d,fill:item.fill||'none',stroke,'stroke-width':item.width||4,'stroke-linecap':'round','stroke-linejoin':'round'});break;
    }
   }
   return svg;
  }
  switch(kind){
   case 1:text('五',95,110,88);text('十',230,218,88);break;
   case 2:el('circle',{cx:112,cy:160,r:61,fill:'none',stroke:'#183e40','stroke-width':7});el('circle',{cx:245,cy:160,r:19,fill:'#183e40'});break;
   case 3:text('口',100,100,76);text('心',100,220,76);line(211,93,228,110);line(228,110,264,69);line(214,197,256,239);line(256,197,214,239);break;
   case 4:for(let i=0;i<9;i++)text(i===8?'舉':'此',72+i%3*88,70+Math.floor(i/3)*88,60);break;
   case 5:text('七',160,90,88);text('八',160,230,88);line(60,160,260,160,{'stroke-width':2,stroke:'#bfcca5','stroke-dasharray':'6 8'});break;
   case 6:for(let i=0;i<5;i++)line(65,65+i*47,i<3?255:155,65+i*47,{'stroke-width':10});break;
   case 7:text('心',100,160,76);text('意',222,160,76);break;
   case 8:for(let i=0;i<3;i++)text('心',65+i*95,105,66);for(let i=0;i<2;i++)text('意',110+i*105,225,66);break;
   case 9:text('面',100,95,75);text('面',225,95,75);for(let i=0;i<3;i++)text('刀',65+i*95,220,66);break;
   case 10:text('同',125,165,165);text('異',257,215,38);break;
   case 11:text('曲',95,95,76,{'font-weight':900});text('曲',225,95,76,{'font-family':'sans-serif','font-weight':300});text('工',95,225,80);text('工',225,225,80);break;
   case 12:el('path',{d:'M115 55 Q20 160 115 265 M205 55 Q300 160 205 265',fill:'none',stroke:'#183e40','stroke-width':8});el('path',{d:'M115 55 L145 160 L115 265 M205 55 L175 160 L205 265',fill:'none',stroke:'#183e40','stroke-width':3});break;
   case 13:for(let i=0;i<10;i++){const a=(i*36-90)*Math.PI/180;text('說',160+111*Math.cos(a),160+111*Math.sin(a),42)}break;
   case 14:for(let i=0;i<=3;i++){line(40+i*80,40,40+i*80,280,{'stroke-width':2,stroke:'#c7c8a8'});line(40,40+i*80,280,40+i*80,{'stroke-width':2,stroke:'#c7c8a8'})}text('正',160,160,65);text('懷',160,240,65);break;
   case 15:text('一',160,75,100);text('3',160,220,110,{transform:'rotate(180 160 220)','font-family':'sans-serif'});break;
   case 16:text('木',165,168,240);text('三',145,155,42,{fill:'#bf3e2c',stroke:'#fffce7','stroke-width':6,'paint-order':'stroke fill'});break;
   case 17:for(let i=0;i<3;i++)text('言',65+i*95,100,65);for(let i=0;i<2;i++)text('語',110+i*105,225,65);break;
   case 18:line(65,120,255,190);el('path',{d:'M160 160 L125 260 L195 260 Z',fill:'#c7d9ca',stroke:'#183e40','stroke-width':3});line(65,120,65,90,{'stroke-width':2});line(255,190,255,225,{'stroke-width':2});text('德',65,62,62);text('望',255,260,62);break;
   case 19:text('無',160,160,230);rect(110,113,100,94,{fill:'#fffce7',stroke:'none',rx:9});text('有',160,160,72,{fill:'#bf3e2c'});break;
   case 20:rect(35,70,155,180,{rx:8});text('應',113,160,85);text('合',254,160,72);break;
   case 21:rect(55,35,210,250,{fill:'#f2edcc'});text('山',160,155,95);el('path',{d:'M55 35 L100 70 L100 250 L55 285 Z M265 35 L220 70 L220 250 L265 285 Z',fill:'#d0e1ca',stroke:'#183e40','stroke-width':4});break;
   case 22:rect(85,35,150,250,{'stroke-width':10});line(85,118,235,118,{'stroke-width':8});line(85,202,235,202,{'stroke-width':8});break;
   case 23:{const id='rebus-half-'+serial++;const defs=el('defs',{});const clip=document.createElementNS(ns,'clipPath');clip.id=id;const a=document.createElementNS(ns,'rect');for(const [k,v]of Object.entries({x:35,y:70,width:250,height:120}))a.setAttribute(k,v);clip.append(a);defs.append(clip);text('信',95,160,120,{'clip-path':'url(#'+id+')'});text('疑',228,160,120,{'clip-path':'url(#'+id+')'});line(35,190,285,190,{stroke:'#c7c8a8','stroke-width':2,'stroke-dasharray':'5 7'});break;}
   case 24:for(let i=0;i<4;i++)text('大',92+i%2*136,92+Math.floor(i/2)*136,115,{fill:'#fffce7',stroke:'#183e40','stroke-width':2});break;
  }
  return svg;
 }
 return {create};
})();

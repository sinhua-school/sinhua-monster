'use strict';
const QuestionBankMultiply=(()=>{
 WordZhuyin.addPhrases({繩:['ㄕㄥˊ']});
 const rows=[],unitId='g2kfinal7',source='https://www.cp.ptc.edu.tw/storage/134656/134656_114_B-04_2A.pdf?1767726836=';
 function add(template,text,value,wrong,hint,explanation,facts,difficulty='標準'){
 const id=`qb40-v1:g2-multiply:${rows.length+1}`;
 rows.push({id,canonicalId:id,grade:'g2',publisher:'k',subject:'math',term:'上',unit:7,unitTitle:'2、5、4、8的乘法',schoolYear:'115',advanced:true,wordPractice:true,template,questionType:template,difficulty,text,prompt:'選出正確答案',value:String(value),options:[value,...wrong].map(String),hint,explanation,facts,source,checkedAt:'2026-12-12',scopeStatus:'同版114活動一至五已核；115細目待核'});
 }
 // Different facts across tasks; no reversed-factor duplicate drilling.
 for(const [a,b]of [[2,2],[2,3],[2,4],[2,5],[5,5],[5,6],[5,7],[5,8],[4,4],[4,6],[4,7],[4,8],[8,6],[8,7],[8,8],[8,9]])
 add('乘法快答',`${a}×${b}＝？`,a*b,[a*b-a,a*b+a],'把每份的數量連加。',`${b}個${a}合起來是${a*b}。`,{kind:'product',a,b},'基礎');
 for(const [a,b,unit]of [[2,7,'枝筆'],[5,9,'顆球'],[4,9,'本書'],[8,10,'張卡']])
 add('等量分組',`每盒${a}${unit}，${b}盒共有多少？`,a*b,[a+b,a*b-a],'每一盒的數量相同。',`${a}×${b}＝${a*b}，共有${a*b}${unit}。`,{kind:'product',a,b});
 for(const [a,b]of [[2,8],[5,10],[4,10],[8,5]])
 add('倍的意義',`小安有${a}張卡，小文的張數是他的${b}倍，小文有幾張？`,a*b,[a+b,a*b-a],'幾倍就是幾份一樣的數量。',`${b}個${a}是${a*b}，小文有${a*b}張。`,{kind:'product',a,b});
 for(const [a,b]of [[2,9],[5,3],[4,5],[8,4]])
 add('乘法表補數',`${a*(b-2)}、${a*(b-1)}、□，每次增加${a}，□填多少？`,a*b,[a*b-1,a*b+1],'照相同的數量往上數。',`${a*(b-1)}再加${a}，得到${a*b}。`,{kind:'product',a,b});
 add('辨認每份','每盒有4枝筆，買2盒。「每份」是多少？','4枝',['2枝','6枝'],'一份就是一盒。','一盒有4枝；2是盒數。',{kind:'concept',answer:'4枝'},'基礎');
 add('辨認份數','每袋有5顆糖，拿3袋，共有幾份？','3份',['5份','15份'],'一袋算一份。','拿3袋就是3份，不是每袋的5顆。',{kind:'concept',answer:'3份'},'基礎');
 add('判斷等量','哪一組可以直接用「每袋顆數×袋數」算總數？','每袋都4顆',['一袋4顆一袋5顆','每袋顆數不同'],'先看每份是否一樣多。','每袋都4顆才是相同數量的連加。',{kind:'concept',answer:'每袋都4顆'});
 add('加乘辨別','2＋5和2×5的答案相比，哪個較大？','2×5',['2＋5','一樣大'],'分別算出兩個答案。','2＋5＝7，2×5＝10，10比7大。',{kind:'compare',a:2,b:5},'標準');
 add('一倍概念','一條繩子長8公分，它的1倍是多長？','8公分',['9公分','16公分'],'1倍就是原來的一份。','8的1倍是8，不是加1。',{kind:'concept',answer:'8公分'},'基礎');
 add('多一份','每盒5枝筆，從6盒增加到7盒，總數增加多少？','5枝',['1枝','7枝'],'只增加一盒。','每盒5枝，多一盒就多5枝。',{kind:'concept',answer:'5枝'});
 add('錯誤辨識','每盒8顆球，3盒。小安用8＋3算總數，錯在哪裡？','把每份量加份數',['少算一顆球','每盒數量不同'],'總數要把3個8相加。','8是每盒的球數，3是盒數，不能把它們直接相加求總數。',{kind:'concept',answer:'把每份量加份數'},'進階');
 const pool=ChapterMath.pools[unitId],ids=new Set(pool.map(q=>q.id));pool.push(...rows.filter(q=>!ids.has(q.id)));
 ChapterMath.pools.g2kfinal=Object.entries(ChapterMath.units).filter(([,u])=>u.edition==='g2k'&&!u.mix).flatMap(([id])=>ChapterMath.pools[id]);
 return {rows,unitId,source};
})();

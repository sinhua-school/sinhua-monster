'use strict';
// Reconstructed from the conversation checkpoint after temporary workspace loss.
const QuestionBankTwoStep=(()=>{
 const unitId='g2kfinal6',source='https://www.cp.ptc.edu.tw/storage/134656/134656_114_B-04_2A.pdf?1767726836=',rows=[];
 WordZhuyin.addPhrases({預:['ㄩˋ'],午:['ㄨˇ'],支:['ㄓ'],卡:['ㄎㄚˇ'],元:['ㄩㄢˊ'],付:['ㄈㄨˋ'],價:['ㄐㄧㄚˋ'],借:['ㄐㄧㄝˋ'],改:['ㄍㄞˇ'],歸還:['ㄍㄨㄟ','ㄏㄨㄢˊ'],還要:['ㄏㄞˊ','ㄧㄠˋ'],得分:['ㄉㄜˊ','ㄈㄣ'],得幾:['ㄉㄜˊ','ㄐㄧˇ'],得:['ㄉㄜˊ'],總分:['ㄗㄨㄥˇ','ㄈㄣ']});
 function add(template,text,value,hint,explanation,facts,activity,difficulty='標準',wrong){
 const id=`qb80-v1:g2-two-step:${template}:${rows.length+1}`;
 rows.push({id,canonicalId:id,grade:'g2',publisher:'k',subject:'math',term:'上',schoolYear:'115',unit:6,unitTitle:'兩步驟的加減',advanced:true,wordPractice:true,template,questionType:template,difficulty,text,prompt:'選出正確答案',value:String(value),options:(wrong?[value,...wrong]:[value,value+1,value-1]).map(String),hint,explanation,facts,activity,source,checkedAt:'2026-12-07',scopeStatus:'同版114課程活動核對；115細目待核'});
 }
 for(const [a,b,c]of [[12,3,4],[20,5,2],[18,4,6],[25,3,7],[30,8,5]]){
 add('連加',`有${a}張卡，先拿到${b}張，再拿到${c}張，共幾張？`,a+b+c,'兩次拿到都增加。',`${a}＋${b}＝${a+b}，${a+b}＋${c}＝${a+b+c}。`,{a,b,c,op:'++'},1,'基礎');
 add('連減',`有${a}顆糖，先吃${b}顆，再吃${c}顆，剩幾顆？`,a-b-c,'每次吃完都減少。',`${a}－${b}＝${a-b}，${a-b}－${c}＝${a-b-c}。`,{a,b,c,op:'--'},2,'基礎');
 add('先加後減',`盒內有${a}枝筆，放入${b}枝，再拿走${c}枝，剩幾枝？`,a+b-c,'先增加，再減少。',`${a}＋${b}＝${a+b}，${a+b}－${c}＝${a+b-c}。`,{a,b,c,op:'+-'},3,'基礎');
 add('先減後加',`車上有${a}人，下車${b}人，再上車${c}人，現在幾人？`,a-b+c,'先算下車後，再算上車後。',`${a}－${b}＝${a-b}，${a-b}＋${c}＝${a-b+c}。`,{a,b,c,op:'-+'},3,'基礎');
 add('合成再比較',`紅隊得${a}分、再得${b}分。藍隊得${c}分，紅隊多幾分？`,a+b-c,'先求紅隊總分，再比較。',`紅隊${a}＋${b}＝${a+b}分，多${a+b}－${c}＝${a+b-c}分。`,{a,b,c,op:'+-'},4);
 add('比多合計',`小安有${a}張卡，小文比他多${b}張，兩人共有幾張？`,2*a+b,'先求小文有幾張。',`小文${a}＋${b}＝${a+b}張，合計${a}＋${a+b}＝${2*a+b}張。`,{a,b,c,op:'more'},4);
 add('比少合計',`小安有${a}張卡，小文比他少${b}張，兩人共有幾張？`,2*a-b,'先求小文有幾張。',`小文${a}－${b}＝${a-b}張，合計${a}＋${a-b}＝${2*a-b}張。`,{a,b,c,op:'less'},4);
 add('合計找零',`買${b}元的筆和${c}元的卡，付${a}元，找回幾元？`,a-b-c,'先算總價，再算找零。',`總價${b}＋${c}＝${b+c}元，找${a}－${b+c}＝${a-b-c}元。`,{a,b,c,op:'change'},3);
 add('第二步',`有${a}本書，借出${b}本再買${c}本。第一步剩${a-b}本，第二步得幾本？`,a-b+c,'用第一步剩下的加上新買的。',`先${a}－${b}＝${a-b}，再${a-b}＋${c}＝${a-b+c}。`,{a,b,c,op:'-+'},3);
 add('兩次支出',`預算${a}元，上午花${b}元，下午花${c}元，比預算少花幾元？`,a-b-c,'先合計支出，再與預算比較。',`共花${b}＋${c}＝${b+c}元，少花${a}－${b+c}＝${a-b-c}元。`,{a,b,c,op:'change'},4);
 add('借還紀錄',`原有${a}本書，借出${b}本，別人歸還${c}本，現在幾本？`,a-b+c,'借出減少，歸還增加。',`借出後${a}－${b}＝${a-b}，歸還後${a-b}＋${c}＝${a-b+c}。`,{a,b,c,op:'-+'},3);
 }
 add('漏算','有12張卡，拿到3張再拿到4張，只算12＋3，漏了什麼？','再加4','想一想第二次拿到的卡。','第一次共15張，還要再加4張才是19張。',{kind:'omit'},1,'標準',['再減4','再加12']);
 add('加數順序','三盒各有8、2、5顆球，先合哪兩盒最容易湊成10？','8和2','找能湊成10的一組。','先8＋2＝10，再10＋5＝15；全部的球沒有增加或減少。',{kind:'order'},1,'標準',['8和5','2和5']);
 add('淨變化','有20張卡，先拿到5張再送出5張，最後與原來相比？','一樣多','拿到和送出的張數相同。','20＋5＝25，25－5＝20，所以一樣多。',{kind:'net'},3,'標準',['多5張','少5張']);
 add('錯誤辨識','車上有15人，下車3人再上車2人。小安第一步算15＋3，應改成？','15－3','下車後人數變少。','第一步15－3＝12，再12＋2＝14。',{kind:'error'},3,'進階',['15＋2','15－2']);
 const pool=ChapterMath.pools[unitId];if(!pool)throw Error('Missing '+unitId);const ids=new Set(pool.map(q=>q.id));pool.push(...rows.filter(q=>!ids.has(q.id)));
 ChapterMath.pools.g2kfinal=Object.entries(ChapterMath.units).filter(([,u])=>u.edition==='g2k'&&!u.mix).flatMap(([id])=>ChapterMath.pools[id]);
 return {rows,unitId,source,templates:15};
})();

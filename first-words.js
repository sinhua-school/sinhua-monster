"use strict";
// Introductory two-choice matching. Function particles 的/了/啊 are excluded.
const FirstWords = (() => {
  const rows=[["拍", "拍手", "魚"], ["手", "小手", "晚"], ["左", "左手", "雨"], ["右", "右手", "花"], ["你", "你好", "山"], ["他", "他們", "雨"], ["也", "也是", "魚"], ["上", "上學", "貓"], ["下", "下雨", "狗"], ["這", "這裡", "魚"], ["是", "不是", "花"], ["誰", "是誰", "山"], ["我", "我們", "石"], ["分", "分享", "朵"], ["好", "好吃", "針"], ["多", "很多", "門"], ["個", "一個", "魚"], ["秋", "秋天", "手"], ["千", "秋千", "門"], ["和", "和平", "蛙"], ["玩", "玩具", "雲"], ["陪", "陪伴", "米"], ["高", "高山", "朵"], ["山", "山上", "們"], ["到", "遲到", "蛙"], ["大", "大海", "們"], ["海", "海水", "們"], ["朋", "朋友", "花"], ["友", "好友", "雨"], ["們", "我們", "山"], ["起", "起床", "魚"], ["子", "孩子", "左"], ["小", "小手", "們"], ["課", "下課", "魚"], ["兩", "兩個", "醒"], ["人", "家人", "朵"], ["拉", "拉手", "雲"], ["看", "看書", "們"], ["找", "尋找", "門"], ["隻", "一隻", "樹"], ["青", "青草", "們"], ["蛙", "青蛙", "早"], ["開", "開門", "們"], ["心", "開心", "朵"], ["比", "比賽", "雲"], ["門", "大門", "們"], ["裡", "裡面", "貓"], ["外", "外面", "蛙"], ["有", "沒有", "蛙"], ["什", "什麼", "花"], ["麼", "什麼", "手"], ["不", "不同", "蛙"], ["同", "同學", "傘"], ["早", "早上", "蛙"], ["晚", "晚上", "魚"], ["王", "國王", "朵"], ["主", "主人", "蛙"], ["又", "又來", "魚"], ["路", "馬路", "們"], ["長", "長大", "們"], ["白", "白雲", "們"], ["花", "花朵", "們"], ["紅", "紅色", "們"], ["走", "走路", "們"], ["在", "正在", "朵"], ["向", "方向", "朵"], ["說", "說話", "們"], ["朵", "花朵", "們"], ["從", "從前", "蛙"], ["頭", "頭髮", "們"], ["那", "那裡", "蛙"]];
  const byCharacter=new Map(rows.map(([character,fullWord,wrong])=>{
    const position=fullWord.indexOf(character), missing=1-position;
    const value=fullWord[missing];
    const text=position===0?character+"□":"□"+character;
    return [character,{advanced:true,wordPractice:true,simpleWord:true,id:"word-pair-v1:"+character,
      targetCharacter:character,fullWord,text,prompt:"選一個字",value,options:[value,wrong],
      hint:"一起讀："+fullWord,explanation:fullWord}];
  }));
  const pools=strokeLessons.map(chars=>[...chars].map(character=>byCharacter.get(character)).filter(Boolean));
  function makeDeck(mode,last){
    const groups=mode==="words"?pools.map(pool=>[pool]):[[pools[Number(mode.slice(5))-1]]];
    return Practice.balanced(groups,last);
  }
  return {pools,makeDeck};
})();

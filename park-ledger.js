/* Learning park collection persistence. Cosmetics do not change gameplay scores. */
(function(root){
'use strict';
const KEY='sinhua-park-v1';
const costs=[1,2,3,4,5,6];
function empty(){return {version:1,stamps:0,awards:{},equipped:[false,false,false,false,false,false]};}
function valid(x){return x&&x.version===1&&Number.isSafeInteger(x.stamps)&&x.stamps>=0&&x.awards&&typeof x.awards==='object'&&!Array.isArray(x.awards)&&Object.values(x.awards).every(v=>v===1)&&x.stamps===Object.keys(x.awards).length&&Array.isArray(x.equipped)&&x.equipped.length===6&&x.equipped.every((v,i)=>typeof v==='boolean'&&(!v||x.stamps>=costs[i]));}
function create(storage){
 let state=empty(),error='',blocked=false;
 function sync(){try{const raw=storage.getItem(KEY);if(raw!==null){const parsed=JSON.parse(raw);if(!valid(parsed))throw Error('invalid');state=parsed;}else state=empty();return true;}catch(e){blocked=true;error='收藏紀錄暫時無法讀取，原資料保留；本次不發放印章。';return false;}}
 sync();
 function write(next){if(blocked)return false;try{storage.setItem(KEY,JSON.stringify(next));state=next;error='';return true;}catch(e){error='收藏紀錄儲存失敗，尚未發放印章或更換配件；可稍後重試。';return false;}}
 function reset(){try{const next=empty();storage.setItem(KEY,JSON.stringify(next));state=next;blocked=false;error='';return true;}catch(e){error='成就紀錄重置失敗，原資料沒有變更。';return false;}}
 function award(kind,id){if(typeof id!=='string'||!id||id.length>200||blocked||!sync())return false;const key=kind+':'+id;if(Object.hasOwn(state.awards,key))return false;const next=structuredClone(state);next.awards[key]=1;next.stamps++;return write(next);}
 return {
  snapshot:()=>structuredClone(state),status:()=>({error,blocked,scope:'本機共用，沒有跨設備同步'}),
  // A finished round with at least five completed answers earns one stamp.
  // Corrections carry the original round ID and stable question ID, once per question.
  finish:r=>!!r&&r.finished===true&&r.review!==true&&Number.isSafeInteger(r.completed)&&r.completed>=5&&award('round',r.id),
  correction:r=>!!r&&r.correct===true&&r.wasWrong===true&&typeof r.roundId==='string'&&typeof r.questionId==='string'&&award('correction',JSON.stringify([r.roundId,r.questionId])),
  equip:(member,on)=>{if(blocked||!sync())return false;if(!Number.isInteger(member)||member<0||member>=6||typeof on!=='boolean'||(on&&state.stamps<costs[member]))return false;const next=structuredClone(state);next.equipped[member]=on;return write(next);},
  reset,
  construction:()=>{if(!sync())return {rounds:0,stages:[],blocked:true};const rounds=Object.keys(state.awards).filter(k=>k.startsWith('round:')).length;return {rounds,blocked:false,scope:'本機共用',stages:[{id:'lamp',name:'路燈',goal:3},{id:'flowers',name:'花圃',goal:8},{id:'house',name:'怪獸休息屋',goal:15}].map(s=>({...s,unlocked:rounds>=s.goal,remaining:Math.max(0,s.goal-rounds)}))};},
  costs:()=>costs.slice()
 };
}
const api={create,KEY};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ParkLedger=api;
})(globalThis);

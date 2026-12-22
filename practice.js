"use strict";
// Shared, browser-local history. Only actual displayed questions are marked.
const Practice = (() => {
  const storageKey="practice-seen-v2", limit=3000;
  let seen=Object.create(null), clock=0;
  const legacyId=q=>q.id || (q.character ? (q.nextPart?"paired:":q.radical?"radical:":"stroke:")+q.character : [q.op,q.a,q.b].join(":"));
  const id=q=>q.canonicalId || legacyId(q);
  function mergeStored() {
    try {
      const v=JSON.parse(localStorage.getItem(storageKey));
      if(v&&typeof v==="object"&&!Array.isArray(v))for(const [key,value] of Object.entries(v)){
        const time=Number(value);
        if(Number.isFinite(time)&&time>0){seen[key]=Math.max(seen[key]||0,time);clock=Math.max(clock,time);}
      }
    } catch {}
  }
  mergeStored();
  function clearMemory(){seen=Object.create(null);clock=0;}
  function resetHistory(){
    try{localStorage.removeItem(storageKey);}catch{return false;}
    clearMemory();return true;
  }
  // A reset in another tab must not be undone by its stale in-memory history.
  if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('storage',event=>{
    if(event.key===null||(event.key===storageKey&&event.newValue===null)){clearMemory();mergeStored();}
  });
  const age=q=>Math.max(seen[id(q)]||0,seen[legacyId(q)]||0);
  function mark(q) {
    mergeStored();
    // Keep marks in chronological order even if two questions display in one ms.
    seen[id(q)]=clock=Math.max(Date.now(),clock+1);
    seen=Object.assign(Object.create(null),Object.fromEntries(Object.entries(seen).sort((a,b)=>b[1]-a[1]).slice(0,limit)));
    try {localStorage.setItem(storageKey,JSON.stringify(seen));} catch {}
  }
  function unique(pool) {
    const used=new Set();
    return pool.filter(q=>{const key=id(q);if(used.has(key))return false;used.add(key);return true;});
  }
  // Stable global partition: unseen first, including across lessons and types;
  // after exhaustion the longest-unseen question comes first. Keep the balanced
  // order among equal-priority items; avoid the immediately previous card on ties.
  function sorted(pool,last) {
    return unique(pool).sort((a,b)=>age(a)-age(b)||(id(a)===last)-(id(b)===last));
  }
  function prioritize(pool,last) {
    mergeStored();
    return sorted(pool,last);
  }
  function order(pool,last) {
    return prioritize(StarMath.shuffle(pool),last);
  }
  // Each outer group gets a turn; its inner question types rotate independently.
  // Prioritize across the entire result, never just within the small type queue.
  function balanced(groups,last) {
    mergeStored();
    const queues=StarMath.shuffle(groups).map(types=>({types:StarMath.shuffle(types).map(pool=>sorted(StarMath.shuffle(pool),last)),next:0}));
    const result=[],used=new Set();
    let progress=true;
    while(progress) {
      progress=false;
      for(const group of queues) {
        for(let attempt=0;attempt<group.types.length;attempt++) {
          const queue=group.types[group.next++%group.types.length];
          while(queue.length&&used.has(id(queue[0])))queue.shift();
          if(!queue.length)continue;
          const q=queue.shift();used.add(id(q));result.push({...q,options:StarMath.shuffle(q.options)});progress=true;break;
        }
      }
    }
    return sorted(result,last);
  }
  return {id,mark,order,balanced,prioritize,resetHistory};
})();

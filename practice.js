"use strict";
// Persist only questions actually displayed during play, never previewed decks.
const Practice = (() => {
  let seen={};
  try { const v=JSON.parse(localStorage.getItem("practice-seen-v2")); if(v&&typeof v==="object"&&!Array.isArray(v)) seen=v; } catch {}
  const id=q=>q.id || (q.character ? (q.nextPart?"paired:":q.radical?"radical:":"stroke:")+q.character : [q.op,q.a,q.b].join(":"));
  const age=q=>Number(seen[id(q)])||0;
  function mark(q) {
    seen[id(q)]=Date.now();
    const entries=Object.entries(seen).sort((a,b)=>b[1]-a[1]).slice(0,3000);
    seen=Object.fromEntries(entries);
    try {localStorage.setItem("practice-seen-v2",JSON.stringify(seen));} catch {}
  }
  function order(pool,last) {
    return StarMath.shuffle(pool).sort((a,b)=>(id(a)===last)-(id(b)===last)||age(a)-age(b));
  }
  // Each outer group gets a turn; its inner question types rotate independently.
  function balanced(groups,last) {
    const queues=StarMath.shuffle(groups).map(types=>({types:StarMath.shuffle(types).map(pool=>order(pool,last)),next:0}));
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
    return result;
  }
  return {id,mark,order,balanced};
})();

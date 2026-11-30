"use strict";
const StarMath = (() => {
  const count = 5;
  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function poolFor(op) {
    const pool = [];
    for (let a = 0; a <= 10; a++) {
      for (let b = 0; b <= 10; b++) {
        const value = op === "+" ? a + b : a - b;
        if (value >= 0 && value <= 10) pool.push({a,b,op,value});
      }
    }
    return pool;
  }
  const pools = {"+":poolFor("+"),"−":poolFor("−")};
  function makeRound(mode) {
    const keys=mode==="mixed"?["+","−"]:[mode==="add"?"+":"−"];
    return Practice.balanced(keys.map(op=>[pools[op].map(q=>{
      const nearby=shuffle([q.value-1,q.value+1,q.value-2,q.value+2]).filter(n=>n>=0&&n<=10);
      return {...q,options:shuffle([q.value,...nearby.slice(0,2)])};
    })]));
  }
  return {makeRound,count,shuffle};
})();

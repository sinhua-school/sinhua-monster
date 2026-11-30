"use strict";
const ChapterMath = (() => {
  const labels = {
    g4:"四年級・四則混合", g4calc:"四年級・四則快算", g4order:"四年級・運算順序",
    g5:"五年級・分數混合", g5expand:"五年級・擴分", g5reduce:"五年級・約分",
    g5add:"五年級・分數加法", g5sub:"五年級・分數減法",
    g6:"六年級・圓單元混合", g6length:"六年級・圓周長", g6area:"六年級・圓面積"
  };
  const scopes = {
    g4:"四年級・四則運算", g5:"五年級・擴分、約分、分數加減",
    g6:"六年級・圓周長與圓面積"
  };
  const pools = {};
  for (const key of Object.keys(labels)) pools[key] = [];

  function gcd(a,b) {
    while (b) [a,b] = [b,a%b];
    return a;
  }
  function fraction(n,d) {
    const divisor = gcd(n,d);
    n /= divisor;
    d /= divisor;
    return d === 1 ? String(n) : n+"/"+d;
  }
  function html(text) {
    const safe = String(text).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
    return safe.replace(/(□|\d+)\/(\d+)/g, '<span class="fraction"><span>$1</span><span>$2</span></span>');
  }
  function add(mode,text,prompt,value,wrong,hint) {
    value = String(value);
    const distractors = [...new Set(wrong.map(String))].filter(v=>v!==value).slice(0,2);
    if (distractors.length !== 2) throw new Error("Missing choices: "+text);
    pools[mode].push({
      advanced:true, id:mode+"|"+text+"|"+prompt,
      text,prompt,value,options:[value,...distractors],hint
    });
  }
  function numberChoices(value) {
    return [value+1,value+2];
  }

  // All divisions are exact, with nonnegative results and small operands.
  for (let a=2;a<=9;a++) {
    for (let b=2;b<=5;b++) {
      const c=3;
      const templates = [
        [a+"＋"+b+"×"+c, a+b*c, (a+b)*c, "先算 "+b+"×"+c+"，再加 "+a+"。", b+"×"+c,a+"＋"+b],
        [a*b+"－"+b+"÷"+b, a*b-1, (a*b-b)/b, "先算 "+b+"÷"+b+"＝1，再做減法。", b+"÷"+b,a*b+"－"+b],
        ["（"+a+"＋"+b+"）×"+c, (a+b)*c, a+b*c, "括號裡先算，再乘 "+c+"。", a+"＋"+b,b+"×"+c],
        [a*b+"÷"+b+"×"+c, a*c, a, "乘除同級，從左到右算。", a*b+"÷"+b,b+"×"+c],
        [a+b+c+"－"+b+"＋"+c, a+2*c, a, "加減同級，從左到右算。", a+b+c+"－"+b,b+"＋"+c]
      ];
      for (const [expr,value,error,hint,first,other] of templates) {
        add("g4calc",expr+"＝？","算一算，選出答案",value,[error,...numberChoices(value)],hint);
        add("g4order",expr,"先算哪一段？",first,[other,"任選一段"],hint);
      }
    }
  }

  for (const d of [2,3,4,5,6]) {
    for (let n=1;n<d;n++) {
      if (gcd(n,d)!==1) continue;
      for (const factor of [2,3,4]) {
        add("g5expand",n+"/"+d+"＝□/"+d*factor,"□ 裡要填多少？",n*factor,
          [n,n+1,n*factor+1],"分母乘 "+factor+"，分子也要乘 "+factor+"。");
        add("g5reduce",n*factor+"/"+d*factor,"約成最簡分數",n+"/"+d,
          [fraction(n+1,d),fraction(n,d+1)],"分子、分母同除以 "+factor+"，得到 "+n+"/"+d+"。");
      }
    }
  }
  const denominatorPairs = [[2,4],[2,6],[3,6],[4,8],[4,4],[5,5]];
  for (const [d,e] of denominatorPairs) {
    for (let n=1;n<d;n++) {
      for (let m=1;m<e;m++) {
        const common=d*e/gcd(d,e);
        const left=n*(common/d), right=m*(common/e);
        if (left+right<=common) {
          add("g5add",n+"/"+d+"＋"+m+"/"+e+"＝？","選出答案（最簡分數）",
            fraction(left+right,common),
            [fraction(left+right+1,common),fraction(left+right+2,common)],
            "通分成分母 "+common+"："+left+"/"+common+"＋"+right+"/"+common+"，分母不變，分子相加。");
        }
        if (left>right) {
          add("g5sub",n+"/"+d+"－"+m+"/"+e+"＝？","選出答案（最簡分數）",
            fraction(left-right,common),
            [fraction(left-right+1,common),fraction(left-right+2,common)],
            "通分成分母 "+common+"："+left+"/"+common+"－"+right+"/"+common+"，分母不變，分子相減。");
        }
      }
    }
  }

  for (let radius=1;radius<=6;radius++) {
    const diameter=radius*2;
    for (const known of ["半徑","直徑"]) {
      const size = known==="半徑" ? radius : diameter;
      const text = known+" "+size+" 公分";
      const lengthFormula = known==="半徑" ? radius+"×2×3.14" : diameter+"×3.14";
      add("g6length",text,"圓周長的算式是哪個？",lengthFormula,
        [size+"＋3.14",size+"×3.14÷2"],
        "圓周長＝直徑×3.14＝半徑×2×3.14。");
      add("g6area",text,"圓面積的算式是哪個？",radius+"×"+radius+"×3.14",
        [radius+"×"+radius+"＋3.14",diameter+"×"+diameter+"×3.14"],
        "先找半徑 "+radius+" 公分。圓面積＝半徑×半徑×3.14。");

    }
  }
  for (let diameter=2;diameter<=20;diameter+=2) {
    add("g6length","直徑 "+diameter+" 公分","半徑是多少公分？",diameter/2,
      [diameter,diameter*2],"半徑＝直徑÷2。");
    add("g6area","半徑 "+diameter/2+" 公分","直徑是多少公分？",diameter,
      [diameter/2,diameter/4],"直徑＝半徑×2。");
  }

  // A mixed deck rotates through its subtopics before repeating a subtopic.
  const groups = {
    g4:["g4calc","g4order"],
    g5:["g5expand","g5reduce","g5add","g5sub"],
    g6:["g6length","g6area"]
  };
  for (const key of Object.keys(labels)) {
    pools[key] = [...new Map(pools[key].map(q=>[q.id,q])).values()];
  }
  function makeDeck(mode,previousId) {
    const keys=groups[mode]||[mode];
    return Practice.balanced(keys.map(key=>[pools[key]]),previousId);
  }
  return {labels,scopes,pools,makeDeck,html};
})();

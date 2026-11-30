"use strict";
const Family = (() => {
  const members=[
    {name:"書蟲寶",quote:"愛閱讀、愛思考，知識是我的超能力！",color:"#dff1f8",pos:"-23px -149px"},
    {name:"運動將",quote:"愛運動、愛挑戰，汗水讓我更強壯！",color:"#fff0be",pos:"-123px -116px"},
    {name:"詩書仙",quote:"飽讀詩書、出口成章，我是文學小博士！",color:"#edf3c9",pos:"-189px -116px"},
    {name:"數學王",quote:"數字在我手中跳舞，難題都難不倒我！",color:"#ffe4d6",pos:"-263px -163px"},
    {name:"英文達",quote:"英文我最行，世界和我做朋友！",color:"#eee2f5",pos:"-329px -103px"},
    {name:"科學家",quote:"探索世界的奧秘，好奇心是我的指南針！",color:"#d7f3ec",pos:"-409px -89px"}
  ];
  let selected=3;
  try {const n=Number(localStorage.getItem("sinhua-companion"));if(localStorage.getItem("sinhua-companion")!==null&&Number.isInteger(n)&&n>=0&&n<members.length)selected=n;}catch{}
  const el=id=>document.getElementById(id);
  function portrait(node,m){node.style.backgroundPosition=(members.indexOf(m)*20)+"% 0%";node.style.backgroundColor=m.color;}
  function say(kind){
    const m=members[selected];
    const lines={ready:m.quote,start:"先看清題目，我陪你一起想！",correct:"答對了，繼續前進！",combo:"連擊成功！保持專心，一起發光！",retry:"先看提示、想一想，再試一次！",finish:"完成挑戰！看看今天學會了什麼。"};
    el("companionMessage").textContent=lines[kind]||m.quote;
  }
  function select(index){
    selected=index;const m=members[index];
    portrait(el("companionPortrait"),m);el("companionName").textContent=m.name+"陪你學";
    [...el("familyChoices").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
    renderHero();say("ready");try{localStorage.setItem("sinhua-companion",String(index));}catch{}
  }
  function init(){
    members.forEach((m,i)=>{
      const b=document.createElement("button");b.className="familyChoice";b.type="button";b.setAttribute("aria-label","選擇"+m.name);b.title=m.quote;
      const pic=document.createElement("span");pic.className="familyPortrait";pic.setAttribute("aria-hidden","true");portrait(pic,m);
      const name=document.createElement("strong");name.textContent=m.name;b.append(pic,name);b.onclick=()=>select(i);el("familyChoices").appendChild(b);
    });
    select(selected);
    el("familyAbout").onclick=()=>{
      modal("family","認識薪樺小怪獸","star");
      const img=document.createElement("img");img.src="family-poster.jpeg";img.className="familyPoster";img.alt="薪樺小怪獸家族：書蟲寶、運動將、詩書仙、數學王、英文達與科學家，一起學習、一起成長、一起發光。";
      const lead=document.createElement("p");lead.textContent="我們不只是一群小怪獸，我們是薪樺孩子最棒的學習夥伴！";
      const list=document.createElement("div");list.className="familyBios";
      for(const m of members){const row=document.createElement("p"),name=document.createElement("strong");name.textContent=m.name;row.append(name,document.createTextNode(m.quote));list.appendChild(row);}
      const note=document.createElement("p");note.className="smallnote";note.textContent="六位夥伴都能陪你挑戰現有的國語與數學題目；選擇角色不影響題目、計分或排名。";
      el("dialogBody").append(img,lead,list,note);mainAction("回去挑戰",()=>el("dialog").close());
    };
  }
  function playing(value){el("familyHome").hidden=value;el("familyFooter").hidden=value;}
  function renderHero(){
    const arena=el("arena");let hero=el("battleHero");
    if(!hero){hero=document.createElement("div");hero.id="battleHero";hero.innerHTML='<span class="heroLabel">我的夥伴</span><span id="heroPortrait" class="familyPortrait"></span><strong id="heroName"></strong>';arena.append(hero);}
    portrait(el("heroPortrait"),members[selected]);el("heroName").textContent=members[selected].name;
  }
  function strike(critical){
    const hero=el("battleHero");
    el("companionMessage").textContent=critical?"三連擊！使出知識重擊！":"答對了！我來出招！";
    if(hero?.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.animate([{transform:'translateX(0)'},{transform:'translateX(18px)',offset:.4},{transform:'translateX(0)'}],{duration:critical?420:280});
    return members[selected].name;
  }
  return {init,say,playing,renderHero,strike};
})();

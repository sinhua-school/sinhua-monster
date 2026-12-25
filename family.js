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
  const poses=['idle','encourage','correct','victory'];
  const warmed=new Set();
  let currentPose='idle';
  // The home screen needs the idle portrait only. Warm feedback poses when a game is chosen.
  function prepare(){
    if(warmed.has(selected))return;
    warmed.add(selected);
    for(const pose of poses.slice(1)){
      const image=new Image();
      image.fetchPriority='low';
      image.src='companion-v1-'+selected+'-'+pose+'.webp';
    }
  }
  function portrait(node,m,pose='idle'){
    if(!node)return;
    node.dataset.member=members.indexOf(m);node.dataset.pose=pose;
    if(typeof ParkCollection!=="undefined")ParkCollection.decorate(node);
  }
  function paintPortrait(node,pose=currentPose){portrait(node,members[selected],pose);}
  function setPose(pose){
    currentPose=poses.includes(pose)?pose:'idle';
    for(const node of [el('companionPortrait'),el('heroPortrait'),document.querySelector('#worldScene .sortDriver')]){
      if(node){node.getAnimations?.().forEach(a=>a.cancel());paintPortrait(node);}
    }
  }
  function question(){el('battleHero')?.getAnimations?.().forEach(a=>a.cancel());setPose('idle');}
  const styles=['細心觀察','熱血加油','語文引導','分步思考','勇敢嘗試','找出線索'];
  const cheers=[['看清楚了，你找到答案！','先讀完整句，再看選項。'],['漂亮的一擊！再接再厲！','深呼吸，下一次再試！'],['語詞小高手，繼續前進！','看看前後文，意思就藏在裡面。'],['一步一步想，你做到了！','先找題目告訴你的線索。'],['勇敢挑戰，這題過關！','慢慢來，每一次嘗試都算數。'],['線索找到了，答得好！','先觀察，再比較，最後選答案。']];
  let reminders=true,lastLine='';
  try{reminders=localStorage.getItem('sinhua-companion-reminders')!=='off';}catch{}
  function say(kind){
    setPose(({ready:'idle',start:'idle',retry:'encourage',hint:'encourage',correct:'correct',combo:'correct',finish:'victory'})[kind]||'idle');
    const lines={ready:members[selected].quote,start:'看清楚題目，需要幫忙就點「夥伴提示」。',correct:cheers[selected][0],combo:'連續答對！穩穩讀題，繼續加油！',retry:cheers[selected][1],hint:'一起找線索，提示會記錄在本局成績。',finish:'挑戰完成！看看這次的稱號與學習紀錄。'};
    const line=lines[kind]||members[selected].quote;
    if(line!==lastLine){el('companionMessage').textContent=line;lastLine=line;}
    el('companionMessage').hidden=!reminders;
  }
  function select(index){
    selected=index;const m=members[index];
    portrait(el("companionPortrait"),m);el("companionName").textContent=m.name+"陪你學";
    [...el("familyChoices").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
    el("familyHome").querySelector("summary").textContent="我的夥伴："+m.name+"・更換角色";renderHero();say("ready");try{localStorage.setItem("sinhua-companion",String(index));}catch{}
  }
  function init(){
    members.forEach((m,i)=>{
      const b=document.createElement("button");b.className="familyChoice";b.type="button";b.setAttribute("aria-label","選擇"+m.name);b.title=m.quote;
      const pic=document.createElement("span");pic.className="familyPortrait";pic.setAttribute("aria-hidden","true");portrait(pic,m);
      const name=document.createElement("strong");name.textContent=m.name;const style=document.createElement("small");style.textContent=styles[i];b.append(pic,name,style);b.onclick=()=>select(i);el("familyChoices").appendChild(b);
    });
    const companion=el('companion');
    el('gameScreen').insertAdjacentElement('afterend',companion);
    const actions=document.createElement('div');actions.className='companionActions';
    const hint=document.createElement('button');hint.id='buddyHint';hint.className='tool';hint.type='button';hint.textContent='夥伴提示';hint.onclick=()=>{if(phase==='playing'&&!answered)setHint(true);};
    const toggle=document.createElement('button');toggle.id='buddyReminders';toggle.className='tool';toggle.type='button';toggle.textContent='加油提醒';toggle.setAttribute('aria-pressed',String(reminders));toggle.onclick=()=>{reminders=!reminders;toggle.setAttribute('aria-pressed',String(reminders));el('companionMessage').hidden=!reminders;try{localStorage.setItem('sinhua-companion-reminders',reminders?'on':'off');}catch{}};
    actions.append(hint,toggle);companion.append(actions);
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
  function playing(value){if(value)prepare();el("buddyHint").disabled=!value;el("familyHome").hidden=value;el("familyFooter").hidden=value;}
  function renderHero(){
    const arena=el("arena");let hero=el("battleHero");
    if(!hero){hero=document.createElement("div");hero.id="battleHero";hero.innerHTML='<span class="heroLabel">我的夥伴</span><span id="heroPortrait" class="familyPortrait"></span><strong id="heroName"></strong>';arena.append(hero);}
    paintPortrait(el("heroPortrait"));el("heroName").textContent=members[selected].name;
  }
  function strike(critical){
    const hero=el("battleHero");
    if(critical)say("combo");
    hero?.getAnimations?.().forEach(a=>a.cancel());
    if(hero?.animate&&!document.body.classList.contains('reducedEffects')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.animate([{transform:'translateX(0)'},{transform:'translateX(8px)',offset:.4},{transform:'translateX(0)'}],{duration:220});
    return members[selected].name;
  }
  return {init,prepare,say,playing,renderHero,strike,question,paintPortrait};
})();

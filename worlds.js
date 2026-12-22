"use strict";
const worlds = {
  sorting:["怪獸分貨站","看貨物，點分類箱。答對自動送貨；達成 3、6、9 連擊，升級配送車！","配送升級"],
  idiom:["看圖猜妙語","看圖找線索，答對後讀意思與例句；閱讀不計時。","妙語星星"],
  proof: ["小老師批改","圈出錯字、選正字，完成一題蓋一個章。三連擊獲得優秀小老師星章！","星章"],
  monster: ["薪樺夥伴出擊","答對一題，薪樺夥伴出招！","重擊"],
  photo: ["神祕照片","答對一題揭開一片，每 12 題揭曉照片。三連擊優先揭開關鍵線索！","關鍵線索"],
  tower: ["堆積木","答對就落下一塊不同形狀的積木，越堆越高！三連擊得到金色星星積木。","星星積木"]
};
const PHOTO_TILES = 12;
const photoRevealOrder = [0,3,8,11,1,2,9,10,4,7,5,6];
const photoClueOrder = [5,6,4,7,1,2,9,10,0,3,8,11];
const photoNames = ["太空人","升空的火箭","虎斑貓","咖啡杯","攝影師","遙遠的星系","中式建築","花朵","薪樺小怪獸家族"];
const rooms = [["🐠","水族館"],["🍰","甜點店"],["🔭","天文台"],["📚","圖書館"],["🎨","畫室"]];
let world = "monster", photoOrder = [], openTiles = [], photoNumber = 0;
let tower;
try { tower = JSON.parse(localStorage.getItem("sky-tower-1")); } catch {}
if (!Number.isSafeInteger(tower?.blocks) || tower.blocks < 0 || !Array.isArray(tower.stars)) tower = {blocks:0,stars:[]};
function clearTowerMemory(){
  tower={blocks:0,stars:[]};
  const board=document.querySelector('.risingStack');
  if(board){if(board._motionFrame)cancelAnimationFrame(board._motionFrame);board.remove();}
}
function resetTowerRecord(){
  try{localStorage.removeItem('sky-tower-1');}catch{return false;}
  clearTowerMemory();return true;
}
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('storage',event=>{
  if(event.key===null||(event.key==='sky-tower-1'&&event.newValue===null))clearTowerMemory();
});
function resetWorld() {
  photoOrder = Practice.order(photoNames.map((_,i)=>({id:"photo:"+i,index:i}))).map(q=>q.index);
  openTiles = [];
  photoNumber = 0;
  const other = world !== "monster";
  $("worldScene").hidden = !other;
  $("worldCard").dataset.world = world;
  $("worldCard").setAttribute("aria-label",worlds[world][0]);
  $("worldTitle").textContent = worlds[world][0];
  $("progressLabel").textContent = other ? world === "photo" ? "揭開拼片" : "積木高度" : "怪獸體力";
  $("hpBar").hidden=world==="tower";
  $("hpBar").setAttribute("aria-label",$("progressLabel").textContent);
  $("unitLabel").textContent = world === "tower" ? "本局新增" : other ? "已揭曉" : "已擊敗";
  $("unitName").textContent = world === "tower" ? "塊" : other ? "張" : "隻";
  if (other) {
    $("introNote").textContent = worlds[world][1];
    drawWorld();
  }
  $("battleMessage").textContent = worlds[world][1];
  if(world==="sorting"){$("progressLabel").textContent="配送進度";$("hpBar").hidden=true;$("unitLabel").textContent="已配送";$("unitName").textContent="件";}
  if(world==="idiom"){$("progressLabel").textContent="學習進度";$("hpBar").hidden=true;$("unitLabel").textContent="已答對";$("unitName").textContent="題";}
  if(world==="proof"){$("progressLabel").textContent="批改進度";$("hpBar").hidden=true;$("unitLabel").textContent="已批改";$("unitName").textContent="題";}
}
// Bottom-up cell coordinates. Automatic placement settles each shape onto the skyline.
const stackShapes=[
 {name:'L 形',cells:[[0,0],[1,0],[0,1],[0,2]]},
 {name:'T 形',cells:[[0,1],[1,1],[2,1],[1,0]]},
 {name:'階梯形',cells:[[0,0],[1,0],[1,1],[2,1]]},
 {name:'反 L 形',cells:[[0,0],[1,0],[1,1],[1,2]]},
 {name:'方形',cells:[[0,0],[1,0],[0,1],[1,1]]},
 {name:'長條形',cells:[[0,0],[1,0],[2,0],[3,0]]},
 {name:'反階梯形',cells:[[0,1],[1,1],[1,0],[2,0]]}
];
let stackLayout=[],stackSky=Array(6).fill(0);
function layoutStack(count){
 if(count<stackLayout.length){stackLayout=[];stackSky=Array(6).fill(0);}
 while(stackLayout.length<count){
  const index=stackLayout.length,shape=stackShapes[index%stackShapes.length];
  const width=Math.max(...shape.cells.map(c=>c[0]))+1;
  let best;
  for(let x=0;x<=6-width;x++){
   let y=0;
   for(let col=0;col<width;col++){
    const bottom=Math.min(...shape.cells.filter(c=>c[0]===col).map(c=>c[1]));
    y=Math.max(y,stackSky[x+col]-bottom);
   }
   const center=Math.abs(x+width/2-3);
   if(!best||y<best.y||y===best.y&&center<best.center)best={x,y,center};
  }
  const piece={...best,index,shape};
  for(const [dx,dy] of shape.cells)stackSky[best.x+dx]=Math.max(stackSky[best.x+dx],best.y+dy+1);
  piece.top=Math.max(...shape.cells.map(c=>best.y+c[1]+1));stackLayout.push(piece);
 }
 return {pieces:stackLayout,height:Math.max(...stackSky)};
}
function drawTower(scene, animate) {
 const layout=layoutStack(tower.blocks),camera=Math.max(0,layout.height-9);
 let board=scene.querySelector('.risingStack');
 if(!board){scene.innerHTML='<div class="stackCloud cloudA"></div><div class="stackCloud cloudB"></div><div class="risingStack"></div><div class="stackGround"></div>';board=scene.querySelector('.risingStack');}
 // Retain old pieces until the camera finishes; removing them early exposes gaps.
 const previousCamera=Number(board.dataset.camera||0);
 const existing=new Set([...board.children].map(p=>Number(p.dataset.index)));
 for(const item of layout.pieces){
  if(item.top<Math.min(previousCamera,camera)-2||existing.has(item.index))continue;
  const piece=document.createElement('div');piece.className='shapePiece tint'+item.index%5;piece.dataset.index=item.index;
  piece.style.left=`calc(${item.x} * var(--tile))`;piece.style.bottom=`calc(${item.y} * var(--tile))`;
  piece.setAttribute('aria-label','第 '+(item.index+1)+' 塊，'+item.shape.name);
  const star=tower.stars.includes(item.index+1);
  if(star)piece.classList.add('starShape');
  for(const [j,[x,y]] of item.shape.cells.entries()){
   const cell=document.createElement('i');cell.style.left=`calc(${x} * var(--tile))`;cell.style.bottom=`calc(${y} * var(--tile))`;
   cell.textContent=j===0?(star?'★':String(item.index+1)):'';piece.append(cell);
  }
  if(animate&&item.index===tower.blocks-1){
   piece.dataset.dropStart=String(performance.now());
  }
  board.append(piece);
 }
 if(board._motionFrame)cancelAnimationFrame(board._motionFrame);
 const tile=parseFloat(getComputedStyle(scene).getPropertyValue('--tile'))||24;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('reducedEffects');
 const started=performance.now(),from=previousCamera;
 function paint(now){
  const progress=animate&&!reduced?Math.min(1,(now-started)/300):1;
  const view=from+(camera-from)*(1-Math.pow(1-progress,3));
  board.dataset.camera=String(view);
  board.style.transform=`translate3d(0,${view*tile}px,0)`;
  let falling=false;
  for(const piece of [...board.children]){
   if(piece.dataset.dropStart){
    const t=reduced?1:Math.min(1,(now-Number(piece.dataset.dropStart))/280);
    // Accelerate into contact, then settle 1.5px without a bounce or opacity flash.
    const fall=Math.min(1,t/.82),settle=Math.max(0,(t-.82)/.18);
    const y=t<.82?-280*(1-fall*fall):1.5*Math.sin(settle*Math.PI);
    piece.style.transform=`translate3d(0,${y}px,0)`;
    if(t===1){delete piece.dataset.dropStart;piece.style.transform='translate3d(0,0,0)';}else falling=true;
   }
  }
  if(progress<1||falling)board._motionFrame=requestAnimationFrame(paint);
  else{
   board._motionFrame=0;
   for(const piece of [...board.children])if(layout.pieces[Number(piece.dataset.index)]?.top<camera-2)piece.remove();
  }
 }
 paint(started);
 scene.querySelector('.stackGround').hidden=camera>0;
 scene.setAttribute('aria-label','已堆 '+tower.blocks+' 塊不同形狀的積木');
}
function drawWorld(animate=false) {
  if(world==="sorting"){Sorting.drawScene();return;}
  if(world==="idiom"){Idioms.drawScene();return;}
  if(world==="proof"){Proofreading.drawDesk();return;}
  const photo = world === "photo", scene = $("worldScene");
  const count = photo ? openTiles.length : tower.blocks ? (tower.blocks-1)%5+1 : 0;
  scene.className = photo ? "photoScene pic"+photoOrder[photoNumber%photoOrder.length] : "towerScene";
  if (photo) {
    if(window.PhotoArt) {
      PhotoArt.draw(scene,animate);
    } else {
    if(scene.children.length!==PHOTO_TILES || !scene.firstElementChild?.matches('i')) {
      scene.replaceChildren(...Array.from({length:PHOTO_TILES},()=>document.createElement('i')));
    }
    [...scene.children].forEach((tile,i)=>{tile.className=openTiles.includes(i)?'clear':'cover';});
    }
    scene.setAttribute('aria-label','神祕照片，已揭開 '+count+'／'+PHOTO_TILES+' 格');
  } else {
    drawTower(scene,animate);
  }
  $("stage").textContent = photo ? "第 "+(photoNumber+1)+" 張" : "一起往上堆";
  $("beastName").textContent = photo ? count===PHOTO_TILES ? photoNames[photoOrder[photoNumber%photoOrder.length]] : "猜猜這是什麼？" : tower.blocks+" 塊高";
  $("hpLabel").textContent = photo ? count+" / "+PHOTO_TILES : tower.blocks+" 塊";
  $("hpBar").setAttribute("aria-valuemax",photo ? PHOTO_TILES : 5);
  $("hpBar").setAttribute("aria-valuenow",count);
  $("hpBar").firstElementChild.style.width = count/(photo ? PHOTO_TILES : 5)*100+"%";
  $("defeated").textContent = photo ? photoNumber+Number(count===PHOTO_TILES) : completed;
}
function advanceWorld() {
  const bonus = combo>0 && combo%3===0;
  if(world==="sorting"){$("battleMessage").textContent=bonus?"三連擊！貨物順利送達！":"貨物送對了，繼續下一件！";drawWorld(true);return bonus;}
  if(world==="idiom"){drawWorld(true);return bonus;}
  if(world==="proof"){$("battleMessage").textContent=bonus?"三連擊！獲得優秀小老師星章！":"批改完成，蓋章！";drawWorld(true);return bonus;}
  if (world==="photo") {
    if (openTiles.length===PHOTO_TILES) { photoNumber++; openTiles=[]; }
    const tile = (bonus ? photoClueOrder : photoRevealOrder).find(i=>!openTiles.includes(i));
    if(!openTiles.length)Practice.mark({id:"photo:"+photoOrder[photoNumber%photoOrder.length]});
    openTiles.push(tile);
    $("battleMessage").textContent = openTiles.length===PHOTO_TILES ? "揭曉了！是"+photoNames[photoOrder[photoNumber%photoOrder.length]]+"。" : bonus ? "三連擊！看看這片關鍵線索。" : "揭開一片，再猜猜看！";
  } else {
    tower.blocks++;
    if (bonus) tower.stars.push(tower.blocks);
    tower.stars=tower.stars.filter(n=>n>tower.blocks-20);
    $("battleMessage").textContent = bonus ? "三連擊！金色星星積木落下！" : tower.blocks%10===0 ? "突破 "+tower.blocks+" 塊！繼續往上堆！" : "又高一塊！已堆到 "+tower.blocks+" 塊。";
    try { localStorage.setItem("sky-tower-1",JSON.stringify(tower)); } catch { $("battleMessage").textContent+=" 本次進度僅保留在本頁。"; }
  }
  drawWorld(true);
  return bonus;
}

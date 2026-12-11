'use strict';
// Presentation only. Photo sources, reveal order, scoring and progress remain in worlds.js.
(()=>{
 const reduced=()=>document.body.classList.contains('reducedEffects')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function fit(scene){
  const frame=scene.querySelector('.photoArtFrame');if(!frame)return;
  const w=scene.clientWidth,h=scene.clientHeight;
  frame.style.width=Math.max(1,Math.min(w*.98,(h-8)*4/3,580))+'px';
  scene.dataset.compact=String(w<400||h<220);
 }
 function draw(scene,animate){
  scene.className='photoScene photoArtScene';
  let frame=scene.querySelector('.photoArtFrame');
  if(!frame){
   frame=document.createElement('div');frame.className='photoArtFrame';
   const photo=document.createElement('div');photo.className='photoArtImage';
   for(let i=0;i<PHOTO_TILES;i++){const tile=document.createElement('i');tile.className='cover';tile.setAttribute('aria-hidden','true');photo.append(tile);}
   const rim=document.createElement('img');rim.className='photoArtRim';rim.src='photo-frame-v1.webp';rim.alt='';rim.draggable=false;
   const label=document.createElement('div');label.className='photoArtLabel';label.setAttribute('aria-hidden','true');label.textContent='照片調查桌';
   frame.append(photo,rim);scene.replaceChildren(frame,label);
  }
  const photo=frame.querySelector('.photoArtImage'),key=photoNumber+':'+photoOrder[photoNumber%photoOrder.length];
  const changed=photo.dataset.key!==key;
  photo.className='photoArtImage pic'+photoOrder[photoNumber%photoOrder.length];photo.dataset.key=key;
  const motion=animate&&!changed&&!reduced();
  [...photo.children].forEach((tile,i)=>{
   const was=tile.classList.contains('clear'),open=openTiles.includes(i);
   // Cancel obsolete animation when returning, resetting, or switching photographs.
   tile.getAnimations().forEach(a=>a.cancel());
   tile.className=open?'clear':'cover';
   if(motion&&open&&!was)tile.animate([{opacity:1,transform:'translateY(0) rotate(0)'},{opacity:0,transform:'translateY(-10px) rotate(-5deg)'}],{duration:180,easing:'ease-out'});
  });
  const full=openTiles.length===PHOTO_TILES;
  const newlyFull=full&&frame.dataset.revealed!=='true';
  frame.dataset.revealed=String(full);
  if(!motion)frame.getAnimations().forEach(a=>a.cancel());
  if(motion&&newlyFull)frame.animate([{transform:'translate(-50%,-50%) scale(.98)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:180,easing:'ease-out'});
  fit(scene);
 }
 const observer=new ResizeObserver(()=>{const scene=document.getElementById('worldScene');if(scene?.classList.contains('photoArtScene'))fit(scene);});
 const scene=document.getElementById('worldScene');if(scene)observer.observe(scene);
 window.PhotoArt={version:1,draw};
})();

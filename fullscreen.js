"use strict";
(() => {
  const button=document.getElementById("fullscreenButton");
  const notice=document.getElementById("screenNotice");
  let focusMode=false;
  function sync(){
    const active=!!document.fullscreenElement||focusMode;
    document.body.classList.toggle("focusView",active);
    button.textContent=active?"離開全螢幕":"全螢幕";
    button.setAttribute("aria-pressed",String(active));
    notice.hidden=!focusMode;
    notice.textContent=focusMode?"此瀏覽器無法隱藏網址列，已切換專注版面。按「離開全螢幕」或 Esc 還原。":"";
  }
  button.addEventListener("click",async()=>{
    button.disabled=true;
    try {
      if(document.fullscreenElement){await document.exitFullscreen();}
      else if(focusMode){focusMode=false;}
      else if(document.documentElement.requestFullscreen){
        try {await document.documentElement.requestFullscreen();}catch{focusMode=true;}
      }else{focusMode=true;}
    } catch {focusMode=!document.fullscreenElement;} finally {button.disabled=false;sync();}
  });
  document.addEventListener("fullscreenchange",sync);
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&focusMode){focusMode=false;sync();}});
  sync();
})();

'use strict';
// Original synthesized cues: no network request, tracking, or third-party audio asset.
const GameAudio=(()=>{
 let enabled=false,volume=.45,ctx,active=[],last=0;
 try{const v=JSON.parse(localStorage.getItem('sinhua-audio-v2'));if(v){enabled=v.enabled===true;volume=Number.isFinite(v.volume)?Math.min(1,Math.max(0,v.volume)):.45;}}catch{}
 const cues={tap:[440],start:[392,523,659],correct:[659,784],wrong:[220,196],hint:[440,554],combo:[523,659,784],defeat:[392,523,784],tower:[330,440],photo:[587,880],proof:[440,659],idiom:[523,698,880],finish:[523,659,784,1047]};
 function unlock(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx ||= new A();if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch{}}
 function stop(){for(const n of active){try{n.stop();}catch{}}active=[];}
 function play(name='tap'){
  if(!enabled||volume===0||document.hidden)return;
  unlock();if(!ctx||ctx.state!=='running')return;
  const now=performance.now();if(name==='tap'&&now-last<90)return;last=now;stop();
  (cues[name]||cues.correct).forEach((hz,i)=>{try{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.075;o.type=name==='wrong'?'triangle':'sine';o.frequency.setValueAtTime(hz,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.11*volume+.0001,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g);g.connect(ctx.destination);o.onended=()=>{o.disconnect();g.disconnect();active=active.filter(x=>x!==o);};active.push(o);o.start(t);o.stop(t+.17);}catch{}});
 }
 function persist(){try{localStorage.setItem('sinhua-audio-v2',JSON.stringify({enabled,volume}));}catch{}}
 function sync(){const b=document.getElementById('sound');b.setAttribute('aria-pressed',String(enabled));b.innerHTML='<svg class="ic"><use href="#i-'+(enabled?'sound':'quiet')+'"/></svg><span>音效'+(enabled?'開':'關')+'</span>';const v=document.getElementById('audioVolume');if(v)v.value=String(Math.round(volume*100));const label=document.getElementById('audioVolumeValue');if(label)label.textContent=Math.round(volume*100)+'%';}
 function toggle(){enabled=!enabled;persist();sync();if(enabled){unlock();play('start');}else stop();}
 function init(){sync();document.getElementById('sound').onclick=toggle;document.getElementById('audioVolume').addEventListener('input',e=>{volume=Number(e.target.value)/100;persist();sync();});document.getElementById('audioTest').onclick=()=>{if(!enabled){enabled=true;persist();sync();}unlock();play('combo');};document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});}
 return {init,play,unlock,stop};
})();

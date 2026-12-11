/* Exact draft diagrams. Source data drives visible counts; no generated art for quantities. */
(function(root){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function figure(a){if(!a)return '';let parts=[],h=190;const text=(s,x,y,size=25)=>parts.push(`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${esc(s)}</text>`);const dot=(x,y,fill='#277c75')=>parts.push(`<circle data-countable="true" cx="${x}" cy="${y}" r="7" fill="${fill}"/>`);
if(a.type==='numberLine'){h=130;parts.push('<path d="M40 55H450" stroke="#254b50" stroke-width="3"/>');a.labels.forEach((s,i)=>{let x=45+i*100;parts.push(`<path d="M${x} 45v20" stroke="#254b50" stroke-width="3"/>`);text(s,x,101);});}
else if(a.type==='frames'){h=180;a.filled.forEach((n,r)=>{for(let j=0;j<10;j++){let x=45+j*40,y=18+r*51;parts.push(`<rect ${j<n?'data-countable="true"':''} x="${x}" y="${y}" width="33" height="33" rx="3" fill="${j<n?'#277c75':'#fff'}" stroke="#254b50" stroke-width="2"/>`)}});}
else if(a.type==='groups'){h=200;a.groups.forEach((n,i)=>{let x=18+(i%4)*120,y=10+Math.floor(i/4)*90;parts.push(`<rect x="${x}" y="${y}" width="104" height="75" rx="12" fill="#eef7f3" stroke="#779d94"/>`);for(let j=0;j<n;j++)dot(x+18+(j%3)*30,y+22+Math.floor(j/3)*28);});}
else if(a.type==='ordinal'){h=120;for(let j=0;j<a.count;j++){let x=28+j*50;if(j===a.marked)parts.push(`<path data-countable="true" transform="translate(${x},55)" d="M0,-19L5,-6 19,-6 8,3 12,18 0,9 -12,18 -8,3 -19,-6 -5,-6Z" fill="#c17819"/>`);else{parts.push(`<circle data-countable="true" cx="${x}" cy="55" r="14" fill="${a.colored?.includes(j)?'#277c75':'#fff'}" stroke="#254b50" stroke-width="2"/>`)}}}
else if(a.type==='spacing'){h=160;a.counts.forEach((n,r)=>{for(let i=0;i<n;i++)dot((r?50:160)+i*(r?75:30),40+r*75);});}
else if(a.type==='compare'){h=220;a.counts.forEach((n,r)=>{let x=10+r*245;parts.push(`<rect x="${x}" y="10" width="225" height="200" rx="14" fill="#eef7f3" stroke="#779d94"/>`);for(let j=0;j<n;j++)dot(x+28+(j%5)*40,30+Math.floor(j/5)*25);});}
else if(a.type==='path'||a.type==='cards'){h=125;a.labels.forEach((s,i)=>{let x=15+i*124;parts.push(`<rect x="${x}" y="20" width="88" height="66" rx="10" fill="#eef7f3" stroke="#779d94"/>`);text(s,x+44,64,30);if(a.type==='path'&&i<a.labels.length-1)parts.push(`<path d="M${x+94} 53h22m-7 -6 7 6-7 6" fill="none" stroke="#254b50" stroke-width="3"/>`);});}
else if(a.type==='badge'){h=180;parts.push('<rect x="150" y="8" width="200" height="160" rx="18" fill="#eef7f3" stroke="#277c75" stroke-width="3"/>');text(a.label,250,57,32);text(a.number,250,125,54);}
return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="題目圖形" viewBox="0 0 500 ${h}" style="font-family:ClassroomKai,DFKai-SB,serif;fill:#254b50">${parts.join('')}</svg>`;}
if(typeof module!=='undefined')module.exports={figure};root.Semester2Figures={figure};
})(typeof window==='undefined'?globalThis:window);

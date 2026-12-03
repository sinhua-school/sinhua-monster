'use strict';
const SayingsCards=(()=>{
 function create(q){
  const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 768 768');svg.setAttribute('class','idiomPicture rebusCard');svg.setAttribute('role','img');svg.setAttribute('aria-label',q.clue);
  const image=document.createElementNS(ns,'image');image.setAttribute('href',q.image);image.setAttribute('width','768');image.setAttribute('height','768');image.setAttribute('preserveAspectRatio','xMidYMid meet');svg.append(image);return svg;
 }
 return {create};
})();

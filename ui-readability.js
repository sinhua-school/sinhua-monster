/* Presentation helpers, independent of question banks and scoring. */
(()=>{
 document.addEventListener('DOMContentLoaded',()=>{
  const review=document.getElementById('idiomReview');
  review.tabIndex=0;
  function tools(){
   if(review.hidden||review.querySelector('.reviewTools'))return;
   const bar=document.createElement('div');bar.className='reviewTools';bar.dataset.noZhuyin='';
   const note=document.createElement('span');note.textContent='解說可上下滑動';
   const expand=document.createElement('button');expand.type='button';expand.className='tool';expand.textContent='放大解說';
   expand.onclick=()=>{
    // The original reading pause and Next button remain untouched.
    modal('idiom-reading','妙語解說','help');
    const body=document.getElementById('dialogBody');
    for(const n of review.children)if(n!==bar)body.append(n.cloneNode(true));
    mainAction('回到題目',()=>document.getElementById('dialog').close());
   };
   bar.append(note,expand);review.prepend(bar);review.scrollTop=0;
  }
  new MutationObserver(tools).observe(review,{childList:true,attributes:true,attributeFilter:['hidden']});tools();
 });
})();

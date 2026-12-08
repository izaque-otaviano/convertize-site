'use strict';
document.querySelector('.audience-review-offer')?.addEventListener('click',()=>{
  const tab=document.getElementById('tab-offers');
  if(tab){tab.click();tab.focus({preventScroll:true});}
});

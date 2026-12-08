/* Entrada suave ao rolar: linha do tempo de implantação e demais seções */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
const j=document.querySelector('.journey');if(j){j.classList.add('will-animate');const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){j.classList.add('is-in');o.disconnect()}},{threshold:.25});o.observe(j)}
const pr=document.querySelector('.how-stage');if(pr){pr.classList.add('will-animate');const po=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){pr.classList.add('is-in');po.disconnect()}},{threshold:.45});po.observe(pr)}
const groups=[['.section-intro','h2,p'],['.problem','h2'],['.feature-row','h2,p,.btn'],['.capabilities','.capability'],['.segments-grid','.segment'],['.segments-more','.btn'],['.integrations-card','.int-group'],['.infrastructure>div:first-child','h2,p,.infra-list li'],['.quote-slides','figure'],['.closing','h2,p,.cta']];
for(const [cs,is] of groups){for(const c of document.querySelectorAll(cs)){const items=[...c.querySelectorAll(is)].filter(e=>!e.closest('[hidden]'));if(!items.length)continue;items.forEach((e,n)=>{e.classList.add('rv-item');e.style.setProperty('--i',n)});c.classList.add('rv');
const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){c.classList.add('is-in');o.disconnect();setTimeout(()=>{c.classList.remove('rv','is-in');items.forEach(e=>{e.classList.remove('rv-item');e.style.removeProperty('--i')})},items.length*90+1400)}},{threshold:.15});o.observe(c)}}
})();

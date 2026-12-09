/* convertize-v3 · comportamento mínimo: menu do celular e abas */
(function(){
  var b=document.querySelector('.cv-burger'),m=document.querySelector('.cv-menu');
  if(b&&m){
    var set=function(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';
      var i=b.querySelector('.cv-ic');if(i)i.style.setProperty('--i',o?'var(--ic-close)':'var(--ic-menu)');};
    b.addEventListener('click',function(){set(!m.classList.contains('open'))});
    m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    matchMedia('(min-width:992px)').addEventListener('change',function(e){if(e.matches)set(false)});
  }
  document.querySelectorAll('.cv-tabs').forEach(function(t){
    var tabs=[].slice.call(t.querySelectorAll('[role="tab"]'));
    var pick=function(x){tabs.forEach(function(y){var on=y===x;y.setAttribute('aria-selected',on);y.tabIndex=on?0:-1;
      var p=document.getElementById(y.getAttribute('aria-controls'));if(p)p.hidden=!on;});};
    tabs.forEach(function(x,i){x.addEventListener('click',function(){pick(x)});
      x.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();pick(n);}});});
  });
})();

/* Páginas de necessidade: o fluxo da abertura acende um passo por vez e o ponto laranja acompanha. */
(() => {
  const { ciclo } = window.Seg;
  /* iPhone da abertura: a home da loja de exemplo (a mesma do filme da home), rolando devagar */
  const tel = document.querySelector('.nc-tel .zw'), F = window.Filme;
  if (tel && F && F.loja) {
    tel.innerHTML = `<div class="f-a"><div class="f-t"><div class="f-st"><b>9:41</b><u></u><span></span></div><div class="f-v">${F.loja.topo}<div class="f-tr">${F.loja.inicio}</div></div></div></div>`;
    const fc = tel.querySelector('.f-c'); let baixo = false;
    if (fc && !matchMedia('(prefers-reduced-motion: reduce)').matches) { fc.style.transition = 'transform 1.4s cubic-bezier(.6,.02,.16,1)'; ciclo(tel.parentNode, 2600, () => { baixo = !baixo; fc.style.transform = baixo ? 'translateY(-196px)' : ''; return 3600; }); }
  }
  const fx = document.querySelector('.nc-fx'); if (!fx) return;
  const li = [...fx.querySelectorAll('li')], pt = fx.querySelector('.nc-pt'), fio = fx.querySelector('.nc-fio');
  let i = 0;
  const centro = (e) => e.offsetTop + e.offsetHeight / 2;
  const marca = () => {
    li.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('ja', k < i); });
    const ol = fx.querySelector('ol'), base = ol.offsetTop;
    fio.style.top = base + centro(li[0]) + 'px'; fio.style.bottom = fx.offsetHeight - (base + centro(li[li.length - 1])) + 'px';
    pt.style.setProperty('--y', base + centro(li[i]) - 5.5 + 'px');
  };
  marca(); addEventListener('resize', marca);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ciclo(fx, 1600, () => { i = (i + 1) % li.length; marca(); return i === li.length - 1 ? 3200 : 2200; });
})();

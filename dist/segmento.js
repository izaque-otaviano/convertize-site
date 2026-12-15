/* Base das páginas por segmento: links para a home, ciclo de cena e as fases.
   `Seg.ciclo(el, espera, passo)` roda só na tela; `passo` devolve quanto esperar. */
(() => {
  // links do menu que apontam para seções da home
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'), h = a && a.getAttribute('href');
    if (!h || h === '#' || document.getElementById(h.slice(1))) return;
    e.preventDefault(); location.href = 'index.html' + h;
  });
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // `passo` avança a cena e devolve quanto esperar; com o mouse em cima, espera
  const ciclo = (el, inicio, passo) => {
    if (!el || reduz) return;
    let t = 0, vista = false, mouse = false, espera = inicio;
    const agenda = () => { clearTimeout(t); if (vista && !mouse && !document.hidden) t = setTimeout(() => { espera = passo(); agenda(); }, espera); };
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !el.hasAttribute('data-sem-pausa')) { mouse = true; agenda(); } });
    el.addEventListener('pointerleave', () => { mouse = false; agenda(); });
    document.addEventListener('visibilitychange', agenda);
    new IntersectionObserver((es) => { vista = es[0].isIntersecting; agenda(); }, { threshold: .4 }).observe(el);
  };
  const so = (l, i) => l.forEach((e, k) => e.classList.toggle('on', k === i));

  /* fases: o desenho de cada fase se move na sua vez */
  window.Seg = { ciclo, so };
  const f = document.querySelector('.md-f');
  if (f) { const li = [...f.children]; let w = 0;
    so(li, 0); li.forEach((e, i) => e.classList.toggle('is-on', i === 0));
    ciclo(f, 5200, () => { w = (w + 1) % 3; li.forEach((e, i) => e.classList.toggle('is-on', i === w)); return 5200; }); }
})();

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

/* Telas prontas dos cartões: cada [data-ui] tem um passo, e um cartão se mexe por vez. */
(() => {
  const S = window.Seg; if (!S) return;
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.dd[data-auto]').forEach((dd) => {
    const P = [];
    dd.querySelectorAll('[data-ui]').forEach((el) => {
      const t = el.dataset.ui, R = [...el.querySelectorAll('[data-r]')]; let n, f;
      if (t === 'sel') { n = 0; const o = el.querySelector('[data-o]'); f = () => { S.so(R, n); if (o) o.textContent = R[n].dataset.out || ''; }; f(); P.push(() => { n = (n + 1) % R.length; f(); }); }
      if (t === 'seq') { n = R.length - 1; f = () => R.forEach((e, k) => { e.classList.toggle('on', k === n); e.classList.toggle('ja', k < n); }); f(); P.push(() => { n = (n + 1) % R.length; f(); }); }
      if (t === 'bar') { const E = JSON.parse(el.dataset.st); n = E.length - 1; f = () => { const [p, x, ok, v] = E[n]; el.classList.toggle('ok', !!ok); el.querySelector('.ui-pg u u').style.width = p + '%'; el.querySelector('.ui-pg span').textContent = x; const b = el.querySelector('[data-v]'); if (b) b.textContent = v || ''; }; f(); P.push(() => { n = (n + 1) % E.length; f(); }); }
      if (t === 'tog') { n = 0; const sg = [...el.querySelectorAll('.ui-sg span')], K = [...el.querySelectorAll('[data-a]')]; f = () => { S.so(sg, n); el.classList.toggle('rev', !!n); K.forEach((e) => { e.textContent = n ? e.dataset.b : e.dataset.a; }); }; f(); P.push(() => { n = 1 - n; f(); }); }
      if (t === 'msg') { const M = [...el.querySelectorAll('.ui-ms p')]; n = M.length - 1; S.so(M, n); P.push(() => { n = (n + 1) % M.length; S.so(M, n); }); }
      if (t === 'add') { const T = JSON.parse(el.dataset.tot); n = R.length; f = () => { R.forEach((e, k) => e.classList.toggle('in', k < n)); el.querySelector('[data-v]').textContent = T[n]; el.classList.toggle('ok', n === R.length); }; f(); P.push(() => { n = n >= R.length ? 1 : n + 1; f(); }); }
    });
    let q = 0;
    const U = [...dd.querySelectorAll('[data-ui]')], palco = dd.closest('.fx-palco');
    if (P.length && !parado) S.ciclo(dd, 1400, () => {
      if (palco) { U.forEach((u, k) => { if (P[k] && u.closest('.bt-q.on')) P[k](); }); return 1500; } // no palco, só a tela à mostra se mexe
      P[q](); q = (q + 1) % P.length; return 1300; });
  });
})();

/* Composições dos cartões de recursos (.fx): lista com palco e trilho horizontal. */
(() => {
  const S = window.Seg;
  document.querySelectorAll('.fx-palco .dd').forEach((dd) => {
    const Q = [...dd.querySelectorAll('.bt-q')]; let n = 0, mexeu = false;
    const vai = (k) => { n = k; Q.forEach((q, i) => { q.classList.toggle('on', i === k); q.querySelector('h3').setAttribute('aria-pressed', i === k); }); };
    Q.forEach((q, i) => { const h = q.querySelector('h3'); h.tabIndex = 0; h.setAttribute('role', 'button');
      h.addEventListener('click', () => { mexeu = true; vai(i); });
      h.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mexeu = true; vai(i); } }); });
    vai(0);
    if (S) S.ciclo(dd, 6000, () => { if (!mexeu) vai((n + 1) % Q.length); return 6000; }); // para de trocar sozinho depois da primeira escolha
  });
  document.querySelectorAll('.fx-trilho').forEach((sec) => {
    const dd = sec.querySelector('.dd'), head = sec.querySelector('.cv-head'); if (!dd || !head) return;
    const nav = document.createElement('div'); nav.className = 'fx-nav';
    nav.innerHTML = '<button type="button" aria-label="Recursos anteriores"><svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg></button><button type="button" aria-label="Próximos recursos"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button>';
    head.append(nav); const [a, b] = nav.children;
    const passo = () => (dd.querySelector('.bt-q').offsetWidth + 12);
    const estado = () => { a.disabled = dd.scrollLeft < 8; b.disabled = dd.scrollLeft + dd.clientWidth > dd.scrollWidth - 8; };
    a.addEventListener('click', () => dd.scrollBy({ left: -passo(), behavior: 'smooth' }));
    b.addEventListener('click', () => dd.scrollBy({ left: passo(), behavior: 'smooth' }));
    dd.addEventListener('scroll', estado, { passive: true }); estado();
  });
})();

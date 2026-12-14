/* Página de moda: um movimento por quadro, só enquanto ele está na tela. */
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
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { mouse = true; agenda(); } });
    el.addEventListener('pointerleave', () => { mouse = false; agenda(); });
    document.addEventListener('visibilitychange', agenda);
    new IntersectionObserver((es) => { vista = es[0].isIntersecting; agenda(); }, { threshold: .4 }).observe(el);
  };
  const so = (l, i) => l.forEach((e, k) => e.classList.toggle('on', k === i));

  /* arara: a fila anda uma peça e a do meio ganha a cor */
  const ar = document.querySelector('.md-arara'), ol = ar.querySelector('ol'), leg = ar.querySelector('p');
  const meio = 4;
  const conta = (li) => { leg.children[0].textContent = li.dataset.n; leg.children[1].textContent = li.dataset.c; leg.children[2].textContent = li.dataset.t; };
  const foca = (i) => { so([...ol.children], i); conta(ol.children[i]); };
  foca(meio);
  ol.addEventListener('transitionend', (e) => {
    if (e.target !== ol) return;
    ol.append(ol.firstElementChild); ol.classList.remove('anda');
  });
  ciclo(ar, 2200, () => { leg.classList.add('sai'); so([...ol.children], meio + 1); ol.classList.add('anda'); const li = ol.children[meio + 1]; setTimeout(() => { conta(li); leg.classList.remove('sai'); }, 620); return 3600; });

  /* grade: percorre algumas variações e a camisa troca de cor */
  const g = document.querySelector('.md-grade'), cel = [...g.querySelectorAll('[data-q]')], cor = [...g.querySelectorAll('em')], tam = [...g.querySelectorAll('.md-g b')], cam = g.querySelector('.md-cam');
  const ROTA = [[2, 2], [3, 1], [0, 3], [2, 4], [4, 2], [1, 0]]; let r = 0;
  const escolhe = ([c, t]) => {
    const i = c * 5 + t, q = +cel[i].dataset.q;
    so(cel, i); cam.style.setProperty('--tecido', cor[c].querySelector('i').style.backgroundColor);
    cam.querySelector('b').textContent = cor[c].textContent + ' · ' + tam[t].textContent;
    cam.querySelector('p span').textContent = q ? q + (q > 1 ? ' peças disponíveis' : ' peça disponível') : 'Esgotado: avise-me quando voltar';
  };
  escolhe(ROTA[0]);
  ciclo(g, 1800, () => { r = (r + 1) % ROTA.length; escolhe(ROTA[r]); return 2400; });

  /* estoque: cada pedido sai de um lugar */
  const m = document.querySelector('.md-estoque'), no = [...m.querySelectorAll('.md-no')], fio = [...m.querySelectorAll('path')].filter((p) => p.parentNode.classList.contains('md-fios')), dot = [...m.querySelectorAll('.md-fios circle')], st = m.querySelector('.md-st');
  const TXT = ['Sai da Loja Centro, a 2 km do cliente', 'Espera o cliente na Loja Jardins', 'Sai da Loja Norte, a 14 km do cliente', 'Sai do centro de distribuição']; let n = 0;
  const origem = (i) => { so(no, i); so(fio, i); so(dot, i); };
  origem(0); st.textContent = TXT[0];
  ciclo(m, 2400, () => { n = (n + 1) % 4; st.classList.add('sai'); origem(n); setTimeout(() => { st.textContent = TXT[n]; st.classList.remove('sai'); }, 420); return 3400; });

  /* look: as peças entram uma a uma e o total soma */
  const l = document.querySelector('.md-look'), pt = [...l.querySelectorAll('.md-foto i')], it = [...l.querySelectorAll('li')], tot = l.querySelector('.md-lk>div b');
  const val = it.map((e) => +e.querySelector('b').textContent.replace(/\D/g, '')); let k = it.length;
  const mostra = () => { it.forEach((e, i) => e.classList.toggle('on', i < k)); pt.forEach((e, i) => e.classList.toggle('on', i < k)); tot.textContent = 'R$ ' + val.slice(0, k).reduce((a, b) => a + b, 0); };
  mostra();
  ciclo(l, 1800, () => { k = k >= it.length ? 0 : k + 1; mostra(); return k === it.length ? 3800 : k ? 1300 : 900; });

  /* fases: o desenho de cada fase se move na sua vez */
  const f = document.querySelector('.md-f'), li = [...f.children]; let w = 0;
  so(li, 0); li.forEach((e, i) => e.classList.toggle('is-on', i === 0));
  ciclo(f, 5200, () => { w = (w + 1) % 3; li.forEach((e, i) => e.classList.toggle('is-on', i === w)); return 5200; });
})();

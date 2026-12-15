/* Página de moda: um movimento por quadro, só enquanto ele está na tela. */
(() => {
  const { ciclo, so } = window.Seg;

  /* Loja WhatsApp: os celulares da home, com uma loja de roupas no lugar da de casa */
  const zs = document.querySelector('.zsec');
  if (zs && window.Filme) {
    const FOTO = { vaso: 'blazer', luminaria: 'listrada', tacas: 'jeans', presente: 'look', banner: 'banner' };
    zs.querySelectorAll('img[src*="assets/demo/"]').forEach((im) => {
      const n = im.getAttribute('src').match(/demo\/(\w+)\./)[1];
      if (FOTO[n]) im.src = 'assets/moda-loja/' + FOTO[n] + '.webp';
    });
    const TXT = { 'Vaso terracota': 'Blazer de alfaiataria', 'Luminária de mesa': 'Camiseta listrada', 'Jogo de taças': 'Calça jeans reta', 'Kit presente': 'Look completo',
      'Ateliê Terra': 'Sua Loja', 'Casa Clara': 'Sua Loja', Cristal: 'Sua Loja', 'Coleção Terra': 'Coleção Inverno', Casa: 'Novidades', 'Iluminação': 'Feminino', Presentes: 'Acessórios',
      'Oi! Vocês têm vaso terracota?': 'Oi! Vocês têm o blazer preto da vitrine?' };
    const w = document.createTreeWalker(zs, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) { const k = n.nodeValue.trim(); if (TXT[k]) n.nodeValue = n.nodeValue.replace(k, TXT[k]); }
    zs.querySelectorAll('.lj-f span i').forEach((i, k) => { i.innerHTML = window.Filme.ic(['tag', 'user-round', 'shopping-bag'][k]); });
  }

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

  /* estoque: o pedido chega, cada origem é conferida e a mais perto com a peça é escolhida */
  const m = document.querySelector('.md-estoque'), rw = [...m.querySelectorAll('.rt-card li')], pn = [...m.querySelectorAll('.rt-p')], rota = [...m.querySelectorAll('.rota')], dot = m.querySelector('.rt-dot'), res = m.querySelector('.rt-r'), hd = m.querySelector('.rt-h');
  const CEN = [['#66231', 'Camisa de linho', 'Musgo · M', 'Entrega', [4, 0, 5, 60], 0, 'Sai da Loja Centro, a 2 km do cliente'],
    ['#66232', 'Vestido midi', 'Terracota · P', 'Retirada', [0, 2, 0, 12], 1, 'Espera o cliente no balcão da Loja Jardins'],
    ['#66233', 'Blazer de alfaiataria', 'Grafite · 42', 'Entrega', [0, 0, 0, 18], 3, 'Nenhuma loja tem a peça: sai do centro de distribuição']];
  let ce = 0, fa = 5;
  const rtLin = (i, c) => { const q = c[4][i]; rw[i].classList.add('ver'); rw[i].classList.toggle('sem', !q); pn[i].classList.toggle('sem', !q); rw[i].querySelector('em').textContent = q ? q + (q === 1 ? ' peça' : ' peças') : 'Sem estoque'; };
  const rtLim = (c) => { rw.forEach((e) => e.classList.remove('ver', 'sem', 'on')); pn.forEach((e) => e.classList.remove('sem', 'on')); rota.forEach((e) => e.classList.remove('on')); res.classList.remove('on'); dot.classList.remove('vai'); dot.style.opacity = '';
    hd.querySelector('small u').textContent = c[0]; hd.querySelector('b').textContent = c[1]; hd.querySelector('span u').textContent = c[2]; hd.querySelector('em').textContent = c[3]; };
  const rtEsc = (c) => { const k = c[5], p = pn[k], cl = m.querySelector('.rt-c'); rw[k].classList.add('on'); p.classList.add('on'); rota[k].classList.add('on'); res.querySelector('span').textContent = c[6]; res.classList.add('on');
    const ida = c[3] === 'Entrega', de = ida ? p : cl, para = ida ? cl : p; dot.style.left = de.style.left; dot.style.top = de.style.top;
    requestAnimationFrame(() => requestAnimationFrame(() => { dot.classList.add('vai'); dot.style.left = para.style.left; dot.style.top = para.style.top; })); };
  rtLim(CEN[0]); [0, 1, 2, 3].forEach((i) => rtLin(i, CEN[0])); rtEsc(CEN[0]);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ciclo(m, 3200, () => {
    if (fa === 5) { ce = (ce + 1) % CEN.length; rtLim(CEN[ce]); fa = 0; return 600; }
    if (fa < 4) { rtLin(fa, CEN[ce]); fa++; return 420; }
    rtEsc(CEN[ce]); fa = 5; return 3800;
  });

  /* look: as peças entram uma a uma e o total soma */
  const l = document.querySelector('.md-look'), pt = [...l.querySelectorAll('.md-foto i')], it = [...l.querySelectorAll('li')], tot = l.querySelector('.md-lk>div b');
  const val = it.map((e) => +e.querySelector('b').textContent.replace(/\D/g, '')); let k = it.length;
  const mostra = () => { it.forEach((e, i) => e.classList.toggle('on', i < k)); pt.forEach((e, i) => e.classList.toggle('on', i < k)); tot.textContent = 'R$ ' + val.slice(0, k).reduce((a, b) => a + b, 0); };
  mostra();
  ciclo(l, 1800, () => { k = k >= it.length ? 0 : k + 1; mostra(); return k === it.length ? 3800 : k ? 1300 : 900; });

  /* quadros do dia a dia: um cartão se mexe por vez, em sequência */
  const bt = document.querySelector('.dd');
  if (bt) {
    const vq = bt.querySelector('.bt-ui.bt-var'), sw = [...vq.querySelectorAll('.bt-sw li')], tm = [...vq.querySelectorAll('.bt-tm li')], vp = vq.querySelector('.bt-vp'), nm = vq.querySelector('.bt-cor span'), es = vq.querySelector('.bt-est');
    let ci = 0;
    const cor = () => { const e = sw[ci], q = +e.dataset.q; sw.forEach((x) => x.classList.toggle('on', x === e)); vp.style.setProperty('--c', e.style.getPropertyValue('--c')); nm.textContent = e.dataset.n;
      tm.forEach((x, k) => { x.classList.toggle('z', !q || (q < 6 && k === 0)); x.classList.toggle('on', !!q && k === 2); });
      es.classList.toggle('z', !q); es.querySelector('span').textContent = q ? q + ' em estoque' : 'Avise-me quando voltar'; };
    const tr = [...bt.querySelectorAll('.bt-med tbody tr')], fit = bt.querySelector('.bt-fit b'); let mi = 2;
    const med = () => { tr.forEach((x, k) => x.classList.toggle('on', k === mi)); fit.textContent = tr[mi].firstChild.textContent; };
    const sac = bt.querySelector('.bt-sac'), si = [...sac.querySelectorAll('li:not(.sc-br)')], sb = sac.querySelector('.sc-br'), pg = sac.querySelector('.sc-pg'), tt = sac.querySelector('.sc-t'); let sk = 3;
    const sacola = () => { si.forEach((e, i) => e.classList.toggle('on', i < sk)); const v = sk * 99, ok = v >= 150, gr = sk === 3; sb.classList.toggle('on', ok); pg.classList.toggle('ok', ok);
      pg.querySelector('span').textContent = ok ? 'Você ganhou a ecobag da coleção' : 'Faltam R$ ' + (150 - v) + ' para ganhar a ecobag'; pg.querySelector('u u').style.width = Math.min(100, Math.round(v / 1.5)) + '%';
      si[2].classList.toggle('gr', gr); si[2].querySelector('strong').textContent = gr ? 'Grátis' : 'R$ 99'; sac.querySelector('.sc-h small').textContent = (sk + (ok ? 1 : 0)) + (sk + (ok ? 1 : 0) === 1 ? ' item' : ' itens'); tt.classList.toggle('de', gr); tt.querySelector('b').textContent = 'R$ ' + (gr ? 198 : v); };
    const li = [...bt.querySelectorAll('.bt-vit li')], ord = [0, 1, 2, 3]; let vi = 0;
    const vit = () => { ord.forEach((s, pos) => { li[s].style.transform = 'translateY(' + (pos - s) * 48 + 'px)'; }); li.forEach((x, k) => x.classList.toggle('on', k === vi)); };
    const rv = [...bt.querySelectorAll('.bt-rev .bt-ui')]; let ri = 0;
    const av = bt.querySelector('.bt-avi'), cam = av.querySelector('.bt-cam'), ab = av.querySelector('.bt-avb'), ae = av.querySelector('em'); let as = 2;
    const avi = () => { av.classList.toggle('s1', as === 1); av.classList.toggle('s2', as === 2); cam.textContent = as ? 'ana@email.com' : 'Seu e-mail'; ab.textContent = as === 0 ? 'Avise-me quando voltar' : as === 1 ? 'Aviso cadastrado' : 'Comprar agora'; ae.textContent = as === 2 ? 'Disponível' : 'Esgotado'; };
    avi(); cor(); med(); sacola(); vit(); so(rv, 0);
    const PASSOS = [() => { ci = (ci + 1) % sw.length; cor(); }, () => { mi = mi === 2 ? 3 : mi === 3 ? 1 : 2; med(); }, () => { sk = sk >= 3 ? 1 : sk + 1; sacola(); },
      () => { const a = ord.indexOf(2); if (a > 0) { [ord[a - 1], ord[a]] = [ord[a], ord[a - 1]]; } else { ord.splice(0, 4, 0, 1, 2, 3); } vi = 2; vit(); }, () => { ri = (ri + 1) % rv.length; so(rv, ri); }, () => { as = (as + 1) % 3; avi(); }];
    let pq = 0;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ciclo(bt, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1500; });
  }
})();

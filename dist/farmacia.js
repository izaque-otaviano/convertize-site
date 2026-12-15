/* Página de farmácia: a compra com PBM na abertura e um movimento por quadro nos recursos. */
(() => {
  const { ciclo, so } = window.Seg;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* palco: desenhado em 1140x600; até 600px vira coluna e a tela do celular se ajusta à largura */
  const pa = document.querySelector('.fa-palco'), tl = pa.querySelector('.fa-tl');
  const mede = () => { const w = pa.clientWidth; pa.style.setProperty('--k', w <= 600 ? 1 : Math.min(1, w / 1140)); pa.style.setProperty('--ks', tl.clientWidth / 260); };
  mede(); addEventListener('resize', mede);

  const ps = [...pa.querySelectorAll('.fa-ps li')], avs = [...pa.querySelectorAll('.fa-av')], cpf = pa.querySelector('.fa-cpf b'), bt = pa.querySelector('.fa-bt'), dedo = pa.querySelector('.fa-dedo'), ui = pa.querySelector('.fa-ui');
  const CPF = '123.456.789-09';
  // cada passo acende os seus avisos; no celular aparece um por vez (o último que acendeu)
  const passo = (n) => {
    pa.dataset.p = n;
    ps.forEach((e, i) => { e.classList.toggle('on', i === n - 1); e.classList.toggle('ja', i < n - 1); });
    avs.forEach((e) => { const p = +e.dataset.p; e.classList.toggle('on', p === n); e.classList.toggle('ja', p < n); e.classList.remove('vez'); });
  };
  const vez = (i) => { avs.forEach((e) => e.classList.remove('vez')); if (avs[i]) avs[i].classList.add('vez'); };
  const aponta = (el) => { const t = el.getBoundingClientRect(), o = ui.getBoundingClientRect(), s = o.width / 260; dedo.style.transform = `translate(${(t.left + t.width / 2 - o.left) / s}px,${(t.top + t.height / 2 - o.top) / s}px)`; dedo.classList.add('ve'); };
  const toca = () => { bt.classList.add('ap'); setTimeout(() => bt.classList.remove('ap'), 160); setTimeout(() => dedo.classList.remove('ve'), 420); };
  const zera = () => { passo(0); cpf.textContent = ''; dedo.classList.remove('ve'); };
  let dig = 0;
  const ROTEIRO = [
    [900, () => { passo(1); vez(0); dig = 0; }],
    ...Array.from({ length: CPF.length }, () => [85, () => { cpf.textContent = CPF.slice(0, ++dig); }]),
    [500, () => aponta(bt)], [900, toca],
    [300, () => { passo(2); vez(3); }],
    [1700, () => vez(1)],
    [1500, () => { passo(3); vez(2); }],
    [2000, () => aponta(bt)], [900, toca],
    [300, () => { passo(4); vez(4); }],
    [1700, () => vez(5)],
    [3200, zera],
  ];
  if (reduz) { passo(3); cpf.textContent = CPF; vez(2); }
  else { zera(); let i = 0; ciclo(pa, 600, () => { ROTEIRO[i][1](); i = (i + 1) % ROTEIRO.length; return ROTEIRO[i][0]; }); }

  /* busca: digita, e os resultados sobem juntos */
  const bx = document.querySelector('.fa-bx'), q = bx.querySelector('.fa-q span'), li = [...bx.querySelectorAll('li')], nota = bx.querySelector('p');
  const BUS = [['dipirona', [['Dipirona monoidratada 500 mg', '10 comprimidos'], ['Dipirona monoidratada 1 g', '10 comprimidos'], ['Dipirona gotas 500 mg/ml', '20 ml']], 'Encontrado pelo <b>nome</b>'],
    ['losartana', [['Losartana potássica 50 mg', '30 comprimidos'], ['Losartana potássica 100 mg', '30 comprimidos'], ['Losartana + hidroclorotiazida', '30 comprimidos']], 'Encontrado pelo <b>princípio ativo</b> cadastrado'],
    ['protetor solr', [['Protetor solar FPS 50', '200 ml'], ['Protetor solar facial FPS 60', '50 g'], ['Protetor solar infantil FPS 50', '120 ml']], 'Achou mesmo com <b>erro de digitação</b>']];
  let r = 0, c = 0, fase = 'digita';
  const mostra = (n) => { const [t, it, no] = BUS[n]; q.textContent = t; li.forEach((e, k) => { e.children[1].textContent = it[k][0]; e.children[2].textContent = it[k][1]; }); nota.innerHTML = no; bx.classList.add('on'); };
  mostra(0);
  if (!reduz) ciclo(bx.parentNode, 2600, () => {
    if (fase === 'digita') { const t = BUS[r][0]; if (c === 0) bx.classList.remove('on'); if (c < t.length) { q.textContent = t.slice(0, ++c); return 75; } fase = 'mostra'; mostra(r); return 3000; }
    r = (r + 1) % BUS.length; c = 0; fase = 'digita'; bx.classList.remove('on'); q.textContent = ''; return 450;
  });

  /* receita: a folha chega, o farmacêutico confere e o selo aparece */
  const rc = document.querySelector('.md-receita'), et = [...rc.querySelectorAll('.fa-rc li')]; let s = 3;
  const est = () => { rc.classList.toggle('nada', s === 0); rc.classList.toggle('ok', s === 3); et.forEach((e, k) => e.classList.toggle('on', k < s)); };
  est();
  if (!reduz) ciclo(rc, 2000, () => { s = (s + 1) % 4; est(); return s === 3 ? 3400 : s ? 1700 : 900; });

  /* receita manipulada: receita, orçamento aprovado, pagamento, cápsulas no pote e entrega */
  const mp = document.querySelector('.md-manip'), etp = [...mp.querySelectorAll('.fa-et li')], ms = [...mp.querySelectorAll('.fa-msg p')]; let ee = 0;
  const etapa = () => { for (let k = 0; k < 5; k++) mp.classList.toggle('e' + k, k === ee); etp.forEach((x, k) => { x.classList.toggle('on', k === ee); x.classList.toggle('ja', k < ee); }); so(ms, ee); };
  etapa();
  if (reduz) { ee = 4; etapa(); }
  else ciclo(mp, 1600, () => {
    if (ee === 1) { mp.classList.add('ap'); setTimeout(() => mp.classList.remove('ap'), 170); }
    ee = (ee + 1) % 5; etapa(); return [1400, 2600, 1900, 2600, 3400][ee];
  });

  /* televendas: carrinho montado, link enviado, pagamento aprovado */
  const tv = document.querySelector('.fa-tv'), tm = [...tv.querySelectorAll('.fa-msg p')]; let tk = 0;
  const tvp = () => { so(tm, tk); tv.classList.toggle('pago', tk === 2); };
  tvp();
  if (reduz) { tk = 2; tvp(); }
  else ciclo(tv.parentNode, 1800, () => { tk = (tk + 1) % 3; tvp(); return [2400, 2400, 3200][tk]; });

  /* dia a dia: um cartão se mexe por vez, em sequência */
  const dd = document.querySelector('.dd');
  if (dd) {
    const rx = [...dd.querySelectorAll('.fq-rx li')], ok = dd.querySelector('.fq-ok'); let ri = 0;
    const rxp = () => { const alvo = rx.filter((e) => e.dataset.r === '1'); alvo.forEach((e, k) => e.classList.toggle('on', k < ri)); ok.classList.toggle('on', ri >= alvo.length); };
    const lj = [...dd.querySelectorAll('.fq-ret li')], pr = dd.querySelector('.fq-pr'); let li = 0;
    const ret = () => { so(lj, li); pr.querySelector('span').textContent = 'Retirada na ' + lj[li].querySelector('b').textContent + ' · aviso quando estiver pronto'; pr.classList.add('on'); };
    const qs = [...dd.querySelectorAll('.fq-est li b')]; let qi = 0;
    const est = () => { qs.forEach((e) => e.classList.remove('mud')); const e = qs[qi], v = +e.textContent; e.textContent = qi === 1 ? (v > 1 ? v - 1 : 6) : v + (qi === 3 ? 24 : -1); e.classList.add('mud'); qi = (qi + 1) % qs.length; };
    const jn = [...dd.querySelectorAll('.fq-ent li')]; let ji = 0;
    const ent = () => { so(jn, ji); const em = jn[ji].querySelector('em'); let v = +em.dataset.v; v = v > 1 ? v - 1 : +em.textContent || 3; em.dataset.v = v; em.textContent = v + (v === 1 ? ' vaga' : ' vagas'); };
    const vale = dd.querySelector('.fq-vale'); let vl = 0;
    ret(); rxp(); so(jn, 0); vale.classList.add('on'); vl = 1; ri = 3; rxp(); ri = 3;
    const PASSOS = [() => { ri = (ri + 1) % 4; rxp(); }, () => { li = (li + 1) % lj.length; ret(); }, est, () => { ji = (ji + 1) % jn.length; ent(); }, () => { vl = 1 - vl; vale.classList.toggle('on', !!vl); }];
    let pq = 0;
    if (!reduz) ciclo(dd, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1500; });
  }
})();

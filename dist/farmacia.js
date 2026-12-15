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
  const BUS = [['dor de cabeça', [['Dipirona monoidratada 500 mg', '10 comprimidos'], ['Paracetamol 750 mg', '20 comprimidos'], ['Ibuprofeno 400 mg', '10 cápsulas']], 'Encontrado pelo <b>sintoma</b>'],
    ['losartana', [['Losartana potássica 50 mg', '30 comprimidos'], ['Losartana potássica 100 mg', '30 comprimidos'], ['Losartana + hidroclorotiazida', '30 comprimidos']], 'Encontrado pelo <b>princípio ativo</b>'],
    ['protetor solr', [['Protetor solar FPS 50', '200 ml'], ['Protetor solar facial FPS 60', '50 g'], ['Protetor solar infantil FPS 50', '120 ml']], 'Você quis dizer <b>protetor solar</b>']];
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

  /* uso contínuo: os comprimidos acabam e a reposição sai antes */
  const u = document.querySelector('.fa-uso'), cp = [...u.querySelectorAll('li')], av = u.querySelector('p');
  const M = [[0, 'Caixa nova em uso'], [10, 'Faltam 20 dias'], [19, 'Faltam 11 dias'], [26, 'A próxima caixa já saiu para entrega'], [30, 'Chegou antes de acabar']]; let m = 1;
  const mes = () => { const [d, t] = M[m]; cp.forEach((e, k) => { e.classList.toggle('on', k < d); e.classList.toggle('env', k === 25 && d > 25); }); if (av.textContent !== t) { av.classList.add('sai'); setTimeout(() => { av.textContent = t; av.classList.remove('sai'); }, 280); } };
  av.textContent = M[m][1]; mes();
  if (!reduz) ciclo(u.parentNode, 1800, () => { m = (m + 1) % M.length; mes(); return m > 2 ? 2600 : 1900; });
})();

/* Página de farmácia: a compra com PBM na abertura e um movimento por quadro nos recursos. */
(() => {
  const { ciclo, so } = window.Seg;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* palco: desenhado em 1140x520; abaixo de 900px os passos somem e o celular e os nós se reorganizam */
  const pa = document.querySelector('.fa-palco'), inn = pa.querySelector('.fa-in');
  const mede = () => {
    // até 600px o palco vira coluna (CSS) e não escala; acima, o desenho de 1140 cabe na largura
    const w = pa.clientWidth, k = w <= 600 ? 1 : Math.min(1, w / 1140);
    pa.style.setProperty('--k', k);
  };
  mede(); addEventListener('resize', mede);

  const ps = [...pa.querySelectorAll('.fa-ps li')], cpf = pa.querySelector('.fa-cpf b'), bt = pa.querySelector('.fa-bt'), dedo = pa.querySelector('.fa-dedo');
  const [a, b] = pa.querySelectorAll('.fa-fios circle'), prog = pa.querySelector('.fa-prog'), farm = pa.querySelector('.fa-farm');
  const CPF = '123.456.789-09';
  const passo = (n) => { pa.dataset.p = n; ps.forEach((e, i) => { e.classList.toggle('on', i === n - 1 || (n === 0 && false)); e.classList.toggle('ja', i < n - 1); }); };
  const aponta = (el) => { const t = el.getBoundingClientRect(), o = pa.querySelector('.fa-tl').getBoundingClientRect(), k = +getComputedStyle(pa).getPropertyValue('--k') || 1; dedo.style.transform = `translate(${(t.left + t.width / 2 - o.left) / k}px,${(t.top + t.height / 2 - o.top) / k}px)`; dedo.classList.add('ve'); };
  const toca = () => { bt.classList.add('ap'); setTimeout(() => bt.classList.remove('ap'), 160); setTimeout(() => dedo.classList.remove('ve'), 420); };
  const ponto = (c, cls) => { c.classList.remove('vai', 'volta', 'fim'); void c.getBoundingClientRect(); c.classList.add(cls); };
  const zera = () => { passo(0); cpf.textContent = ''; [a, b].forEach((c) => c.className.baseVal = c === a ? 'a' : 'b'); prog.classList.remove('on'); farm.classList.remove('on'); dedo.classList.remove('ve'); };
  let dig = 0;
  const ROTEIRO = [
    [900, () => { passo(1); dig = 0; }],
    ...Array.from({ length: CPF.length }, () => [85, () => { cpf.textContent = CPF.slice(0, ++dig); }]),
    [500, () => aponta(bt)], [900, toca],
    [300, () => { passo(2); ponto(a, 'vai'); }],
    [1200, () => prog.classList.add('on')],
    [900, () => ponto(a, 'volta')],
    [1000, () => { passo(3); a.classList.add('fim'); }],
    [1900, () => aponta(bt)], [900, toca],
    [300, () => { passo(4); ponto(b, 'vai'); }],
    [1200, () => { farm.classList.add('on'); b.classList.add('fim'); }],
    [3600, zera],
  ];
  if (reduz) { passo(3); cpf.textContent = CPF; prog.classList.add('on'); }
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

  /* uso contínuo: os comprimidos acabam e a reposição sai antes */
  const u = document.querySelector('.fa-uso'), cp = [...u.querySelectorAll('li')], av = u.querySelector('p');
  const M = [[0, 'Caixa nova em uso'], [10, 'Faltam 20 dias'], [19, 'Faltam 11 dias'], [26, 'A próxima caixa já saiu para entrega'], [30, 'Chegou antes de acabar']]; let m = 1;
  const mes = () => { const [d, t] = M[m]; cp.forEach((e, k) => { e.classList.toggle('on', k < d); e.classList.toggle('env', k === 25 && d > 25); }); if (av.textContent !== t) { av.classList.add('sai'); setTimeout(() => { av.textContent = t; av.classList.remove('sai'); }, 280); } };
  av.textContent = M[m][1]; mes();
  if (!reduz) ciclo(u.parentNode, 1800, () => { m = (m + 1) % M.length; mes(); return m > 2 ? 2600 : 1900; });
})();

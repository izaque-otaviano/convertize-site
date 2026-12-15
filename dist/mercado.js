/* Página de mercado: um movimento por quadro, só enquanto ele está na tela. */
(() => {
  const { ciclo, so } = window.Seg;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rs = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');

  /* cesta: um item por vez, e a legenda soma a compra */
  const pa = document.querySelector('.me-palco'), it = [...pa.querySelectorAll('li')], leg = pa.querySelector('p');
  let n = 0, tot = 0;
  const conta = (a, b, c) => { leg.classList.add('sai'); setTimeout(() => { [a, b, c].forEach((t, k) => { leg.children[k].textContent = t; }); leg.classList.remove('sai'); }, 260); };
  leg.children[0].textContent = 'Compra da semana'; leg.children[1].textContent = '8 itens'; leg.children[2].textContent = 'lista de sempre';
  if (reduz) it.forEach((e) => e.classList.add('in'));
  else ciclo(pa, 1200, () => {
    if (n < it.length) { const e = it[n]; e.classList.add('in'); tot += +e.dataset.v; n++; conta(e.dataset.n, `${n} de ${it.length} itens`, rs(tot)); return n === it.length ? 1400 : 1250; }
    if (n === it.length) { n++; conta('Compra da semana', `${it.length} itens`, rs(tot)); return 3200; }
    n = 0; tot = 0; it.forEach((e) => e.classList.remove('in')); conta('Compra da semana', `${it.length} itens`, 'lista de sempre'); return 1800;
  });

  /* substituição: o leite acabou, a loja sugere, o cliente aprova */
  const sb = document.querySelector('.md-subs'); let s = 0;
  const est = () => { for (let k = 0; k < 4; k++) sb.classList.toggle('s' + k, k === s); };
  if (reduz) { s = 3; est(); } else { est(); ciclo(sb, 1400, () => { s = (s + 1) % 4; est(); return [1400, 1700, 2200, 3400][s]; }); }

  /* entrega ou retirada: escolhe a janela, depois mostra a retirada */
  const jn = document.querySelector('.md-janela'), sl = [...jn.querySelectorAll('.me-sl span')]; let j = 0;
  const vaga = (e, v) => { e.querySelector('em').textContent = `${v} ${v === 1 ? 'vaga' : 'vagas'}`; };
  const jan = () => { jn.classList.toggle('rt', j === 2); so(sl, j === 1 ? 0 : -1); sl.forEach((e) => vaga(e, +e.dataset.v - (j >= 1 && e === sl[0] ? 1 : 0))); };
  if (reduz) { j = 1; jan(); } else { jan(); ciclo(jn, 1600, () => { j = (j + 1) % 3; jan(); return [1800, 2600, 3200][j]; }); }

  /* lista de sempre: um toque e a sacola enche */
  const ls = document.querySelector('.md-lista'), bt = ls.querySelector('.me-rep'), nn = ls.querySelector('.me-n'), dedo = ls.querySelector('.me-dedo'); let f = 0;
  const conta32 = () => { let k = 0; const t = setInterval(() => { k = Math.min(32, k + 2); nn.textContent = k; if (k === 32) clearInterval(t); }, 28); };
  const mira = () => { dedo.style.top = bt.offsetTop + bt.offsetHeight / 2 + 'px'; dedo.classList.add('ve'); };
  if (reduz) { ls.classList.add('ok'); nn.textContent = 32; }
  else ciclo(ls, 1500, () => {
    f = (f + 1) % 3;
    if (f === 1) { mira(); return 700; }
    if (f === 2) { bt.classList.add('ap'); setTimeout(() => { bt.classList.remove('ap'); dedo.classList.remove('ve'); }, 180); ls.classList.add('ok'); conta32(); return 3600; }
    ls.classList.remove('ok'); nn.textContent = 0; return 1400;
  });

  /* dia a dia: um cartão se mexe por vez, em sequência */
  const dd = document.querySelector('.dd');
  if (dd) {
    const brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
    const pdp = dd.querySelector('.mq-pdp'), sg = [...pdp.querySelectorAll('.mq-sg span')], UN = [[0, '0,5 kg', 3.49, 'R$ 6,98 o quilo'], [0, '1 kg', 6.98, 'R$ 6,98 o quilo'], [0, '1,5 kg', 10.47, 'R$ 6,98 o quilo'], [1, '6 unidades', 8.4, 'R$ 1,40 a unidade']]; let ui = 1;
    const unq = () => { const [m, q, v, r] = UN[ui]; so(sg, m); pdp.querySelector('.mq-st b').textContent = q; pdp.querySelector('.mq-pr small').textContent = r; pdp.querySelector('.mq-pr b').textContent = brl(v); };
    const kit = dd.querySelector('.mq-kit'), ki = [...kit.querySelectorAll('li')], kv = [5.49, 9.9, 18.9]; let kn = 3;
    const kitq = () => { ki.forEach((e, k) => e.classList.toggle('on', k < kn)); const ok = kn === 3; kit.classList.toggle('ok', ok); kit.querySelector('.mq-pg u u').style.width = Math.round(kn / 3 * 100) + '%'; kit.querySelector('.mq-pg span').textContent = ok ? 'Kit completo: preço de kit aplicado' : kn + ' de 3 na sacola'; kit.querySelector('.mq-tt b').textContent = brl(ok ? 29.9 : kv.slice(0, kn).reduce((a, b) => a + b, 0)); };
    const l3 = dd.querySelector('.mq-l3'), li = [...l3.querySelectorAll('li')]; let ln = 3;
    const l3q = () => { li.forEach((e, k) => e.classList.toggle('on', k < ln)); const gr = ln === 3; l3.classList.toggle('ok', gr); li[2].classList.toggle('gr', gr); li[2].querySelector('strong').textContent = gr ? 'Grátis' : 'R$ 5,49'; l3.querySelector('.mq-h small').textContent = ln + (ln === 1 ? ' item' : ' itens'); l3.querySelector('.mq-tt b').textContent = brl(gr ? 10.98 : ln * 5.49); };
    const es = [...dd.querySelectorAll('.mq-est li')], log = dd.querySelector('.mq-log'); let ei = 0;
    const estq = () => { const e = es[ei], b = e.querySelector('b'), m = +e.dataset.m, v = +b.textContent; let n = ei === 3 ? v + 60 : v - (ei === 2 ? 3 : 1); if (n < 2 || n > m) n = Math.round(m * .6);
      es.forEach((x) => x.classList.toggle('mud', x === e)); b.textContent = n; e.querySelector('u u').style.width = Math.round(n * 100 / m) + '%'; log.querySelector('b').textContent = e.firstChild.textContent + ' ' + v + ' → ' + n; log.classList.add('pisca'); setTimeout(() => log.classList.remove('pisca'), 700); ei = (ei + 1) % es.length; };
    const tm = [...dd.querySelectorAll('.mq-ms p')]; let ti = 2;
    const cb = [...dd.querySelectorAll('.mq-cb li')], sal = dd.querySelector('.mq-vale b span'); let ci = cb.length;
    const cash = () => { cb.forEach((e, k) => e.classList.toggle('on', k < ci)); sal.textContent = cb.slice(0, ci).reduce((a, e) => a + +e.dataset.v.replace(',', '.'), 0).toFixed(2).replace('.', ','); };
    unq(); kitq(); l3q(); so(tm, ti); cash();
    const PASSOS = [() => { ui = (ui + 1) % UN.length; unq(); }, () => { kn = kn >= 3 ? 1 : kn + 1; kitq(); }, () => { ln = ln >= 3 ? 1 : ln + 1; l3q(); }, estq, () => { ti = (ti + 1) % tm.length; so(tm, ti); }, () => { ci = ci >= cb.length ? 0 : ci + 1; cash(); }];
    let pq = 0;
    if (!reduz) ciclo(dd, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1300; });
  }
})();

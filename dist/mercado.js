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
})();

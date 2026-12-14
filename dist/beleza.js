/* Página de beleza: um movimento por quadro, só enquanto ele está na tela. */
(() => {
  const { ciclo, so } = window.Seg;

  /* prateleira: uma embalagem fecha, a próxima abre */
  const p = document.querySelector('.bz-prat'), emb = [...p.querySelectorAll('li')], leg = p.querySelector('p'); let i = 3;
  const conta = () => { const d = emb[i].dataset; [d.n, d.c, d.t].forEach((t, k) => { leg.children[k].textContent = t; }); };
  so(emb, i); conta();
  ciclo(p, 2200, () => { i = (i + 1) % emb.length; so(emb, i); p.style.setProperty('--i', i); leg.classList.add('sai'); setTimeout(() => { conta(); leg.classList.remove('sai'); }, 480); return 3200; });

  /* tons: a escolha anda pela cartela e o frasco muda de cor */
  const t = document.querySelector('.md-tom'), cor = [...t.querySelectorAll('.bz-t i')], sub = ['Subtom frio', 'Subtom neutro', 'Subtom quente'], fr = t.querySelector('.bz-fr');
  const ROTA = [14, 9, 4, 17, 1, 12]; let r = 0;
  const tom = () => { const k = ROTA[r]; so(cor, k); fr.style.setProperty('--tecido', cor[k].style.backgroundColor); fr.querySelector('b').textContent = 'Tom ' + (k % 6 + 1) * 10; fr.querySelector('span').textContent = sub[Math.floor(k / 6)]; };
  tom();
  ciclo(t, 1800, () => { r = (r + 1) % ROTA.length; tom(); return 2400; });

  /* reposição: o mês passa, o frasco baixa e o novo sai antes do fim */
  const q = document.querySelector('.md-rep'), dia = [...q.querySelectorAll('li')], av = q.querySelector('p');
  const M = [[1, 'Frasco novo em uso'], [10, 'Faltam 20 dias'], [19, 'Faltam 11 dias'], [26, 'O próximo já saiu para entrega'], [30, 'Chegou. Nada de ficar sem']]; let m = 1;
  const mes = () => { const [d, txt] = M[m]; dia.forEach((e, k) => { e.classList.toggle('on', k < d); e.classList.toggle('env', k === 25 && d > 25); }); q.style.setProperty('--nv', Math.min(d, 28) / 30 * 112 + 'px'); if (av.textContent !== txt) { av.classList.add('sai'); setTimeout(() => { av.textContent = txt; av.classList.remove('sai'); }, 300); } };
  av.textContent = M[m][1]; mes();
  ciclo(q, 1800, () => { m = (m + 1) % M.length; mes(); return m > 2 ? 2800 : 2000; });

  /* rotina: os produtos da foto entram na sacola */
  const l = document.querySelector('.md-look'), pt = [...l.querySelectorAll('.md-foto i')], it = [...l.querySelectorAll('li')], tot = l.querySelector('.md-lk>div b'); let k = it.length;
  const mostra = () => { [it, pt].forEach((x) => x.forEach((e, n) => e.classList.toggle('on', n < k))); tot.textContent = k + (k === 1 ? ' item' : ' itens'); };
  mostra();
  ciclo(l, 1800, () => { k = k >= it.length ? 0 : k + 1; mostra(); return k === it.length ? 3800 : k ? 1300 : 900; });
})();

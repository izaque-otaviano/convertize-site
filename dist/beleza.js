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

  /* dia a dia: um cartão se mexe por vez, em sequência */
  const dd = document.querySelector('.dd');
  if (dd) {
    const reduzQ = matchMedia('(prefers-reduced-motion: reduce)').matches, brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
    const sw = [...dd.querySelectorAll('.bq-sw li')], pdp = dd.querySelector('.bq-pdp'), es = pdp.querySelector('.bq-es'); let ti = 0;
    const tomq = () => { const e = sw[ti], q = +e.dataset.q; so(sw, ti); pdp.querySelector('.bq-ph').style.setProperty('--tom', e.style.getPropertyValue('--c')); pdp.querySelector('.bq-lb span').textContent = e.dataset.n; es.classList.toggle('sem', !q); es.querySelector('span').textContent = q ? q + ' em estoque' : 'Avise-me quando voltar'; };
    const kit = dd.querySelector('.bq-kit'), ki = [...kit.querySelectorAll('li')], kv = [89, 69, 79]; let kn = 3;
    const kitq = () => { ki.forEach((e, k) => e.classList.toggle('on', k < kn)); const ok = kn === 3; kit.classList.toggle('ok', ok); kit.querySelector('.bq-pg u u').style.width = Math.round(kn / 3 * 100) + '%'; kit.querySelector('.bq-pg span').textContent = ok ? 'Kit completo: preço de kit aplicado' : kn + ' de 3 escolhidos';
      kit.querySelector('.bq-tt b').textContent = brl(ok ? 199 : kv.slice(0, kn).reduce((a, b) => a + b, 0)); };
    const prg = dd.querySelector('.bq-prg'), pl = [...prg.querySelectorAll('ul li')], pf = [...prg.querySelectorAll('ol li')]; let pn = 3;
    const prgq = () => { pl.forEach((e, k) => e.classList.toggle('on', k < pn)); pf.forEach((e, k) => e.classList.toggle('on', k === pn - 2)); const d = [0, 0, .1, .15, .2][pn], v = pn * 60; prg.classList.toggle('ok', d > 0);
      prg.querySelector('.bq-h small').textContent = pn + (pn === 1 ? ' item' : ' itens'); prg.querySelector('.bq-tt span').textContent = d ? Math.round(d * 100) + '% de desconto' : 'Leve mais 1 e ganhe 10%'; prg.querySelector('.bq-tt s').textContent = brl(v); prg.querySelector('.bq-tt b').textContent = brl(v * (1 - d)); };
    const rv = [...dd.querySelectorAll('.bq-rv .bt-ui')]; let ri = 0;
    const cl = [...dd.querySelectorAll('.bq-can li')], cc = [...dd.querySelectorAll('.bq-cn span')]; let ci = 0;
    const can = (conta) => { so(cl, ci); const c = cl[ci].dataset.c; cc.forEach((e) => { const on = e.dataset.c === c; e.classList.toggle('on', on); if (on && conta) { const b = e.querySelector('b'); b.textContent = +b.textContent + 1; } }); };
    const bri = dd.querySelector('.bq-bri'), bv = [60, 120, 180]; let bi = 2;
    const briq = () => { const v = bv[bi], ok = v >= 150; bri.classList.toggle('ok', ok); bri.querySelector('.bq-pg u u').style.width = Math.min(100, Math.round(v / 1.5)) + '%'; bri.querySelector('.bq-pg span').textContent = ok ? 'Você ganhou a miniatura de sérum' : 'Faltam ' + brl(150 - v) + ' para ganhar o brinde'; bri.querySelector('.bq-tt b').textContent = brl(v); };
    tomq(); kitq(); prgq(); so(rv, 0); can(false); briq();
    const PASSOS = [() => { ti = (ti + 1) % sw.length; tomq(); }, () => { kn = kn >= 3 ? 1 : kn + 1; kitq(); }, () => { pn = pn >= 4 ? 1 : pn + 1; prgq(); },
      () => { ri = (ri + 1) % rv.length; so(rv, ri); }, () => { ci = (ci + 1) % cl.length; can(true); }, () => { bi = (bi + 1) % bv.length; briq(); }];
    let pq = 0;
    if (!reduzQ) ciclo(dd, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1300; });
  }
})();

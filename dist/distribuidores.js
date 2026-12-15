/* Página de distribuidores: um cartão se mexe por vez, só enquanto a seção está na tela. */
(() => {
  const { ciclo, so } = window.Seg, dd = document.querySelector('.dd');
  if (!dd) return;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const tb = dd.querySelector('.dq-tab'), tr = [...tb.querySelectorAll('.ui-rw')]; let ti = 0;
  const tab = () => { so(tr, ti); tb.querySelector('.ui-tt span').textContent = tr[ti].dataset.n + ' vê'; tb.querySelector('.ui-tt b').textContent = tr[ti].querySelector('strong').textContent; };
  const mn = dd.querySelector('.dq-min'), CX = [1, 2, 3, 4]; let mi = 3;
  const min = () => { const cx = CX[mi], v = cx * 219, ok = v >= 800; mn.classList.toggle('ok', ok); mn.querySelector('.ui-pg u u').style.width = Math.min(100, Math.round(v / 8)) + '%'; mn.querySelector('.ui-pg span').textContent = ok ? 'Pedido mínimo atingido' : 'Faltam ' + brl(800 - v) + ' para o pedido mínimo';
    mn.querySelector('.dq-st b').textContent = cx + (cx === 1 ? ' caixa' : ' caixas') + ' · ' + cx * 10 + ' unidades'; mn.querySelector('.ui-rw strong').textContent = brl(v); mn.querySelector('.ui-bt').classList.toggle('off', !ok); };
  const et = [...dd.querySelectorAll('.dq-et .ui-rw')]; let ei = 2;
  const orc = () => et.forEach((e, k) => { e.classList.toggle('on', k === ei); e.classList.toggle('ja', k < ei); });
  const rp = dd.querySelector('.dq-rep'), rr = [...rp.querySelectorAll('.ui-rw')], rv = [12480, 4318, 2960]; let ri = 0;
  const rep = (soma) => { so(rr, ri); if (soma) { rv[ri] += 640; rr[ri].querySelector('strong').textContent = brl(rv[ri]); } rp.querySelector('.ui-tt b').textContent = brl(rv.reduce((a, b) => a + b, 0) * .03); };
  const cr = dd.querySelector('.dq-crd'), AB = [7200, 12480, 18900]; let ci = 1;
  const crd = () => { const a = AB[ci], cheio = a > 18000; cr.classList.toggle('cheio', cheio); cr.querySelector('.ui-pg u u').style.width = Math.round(a / 200) + '%'; cr.querySelector('.ui-pg span').textContent = Math.round(a / 200) + '% do limite em uso'; cr.querySelector('.dq-ab').textContent = brl(a); cr.querySelector('.dq-dp').textContent = brl(20000 - a);
    cr.querySelector('.ui-ms b').textContent = cheio ? 'Limite quase no fim' : 'Compra a prazo liberada'; cr.querySelector('.ui-ms small').textContent = cheio ? 'O próximo pedido passa pela análise da equipe' : 'O pedido segue sem análise manual'; };
  const at = dd.querySelector('.dq-ata'), sg = [...at.querySelectorAll('.ui-sg span')]; let rev = 0;
  const ata = () => { so(sg, rev); at.classList.toggle('rev', !!rev); at.querySelector('.dq-un').textContent = rev ? 'Caixa com 10 unidades' : '1 unidade'; at.querySelector('.dq-tb').textContent = rev ? 'Tabela do revendedor' : 'Preço de varejo'; at.querySelector('.ui-tt b').textContent = rev ? 'R$ 219,00' : 'R$ 32,90'; };
  tab(); min(); orc(); rep(false); crd(); ata();
  const PASSOS = [() => { ti = (ti + 1) % tr.length; tab(); }, () => { mi = (mi + 1) % CX.length; min(); }, () => { ei = (ei + 1) % et.length; orc(); }, () => { ri = (ri + 1) % rr.length; rep(true); }, () => { ci = (ci + 1) % AB.length; crd(); }, () => { rev = 1 - rev; ata(); }];
  let pq = 0;
  if (!reduz) ciclo(dd, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1300; });
})();

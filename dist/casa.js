/* Página de casa e eletro: um movimento por quadro, só enquanto ele está na tela. */
(() => {
  const { ciclo, so } = window.Seg;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* vitrine: a etiqueta passa de produto em produto com preço, crediário e seguro */
  const pa = document.querySelector('.ca-palco'), it = [...pa.querySelectorAll('li')], et = pa.querySelector('.ca-et'); let i = 2;
  const preenche = (e) => { const d = e.dataset; et.children[0].textContent = d.n; et.children[1].textContent = d.v + ' à vista'; et.children[2].textContent = d.p + ' no crediário';
    const g = et.children[3]; g.classList.toggle('nao', !d.g); g.lastChild.textContent = d.g; };
  const leva = () => { const e = it[i], r = e.getBoundingClientRect(), o = pa.getBoundingClientRect(), w = et.offsetWidth;
    const x = Math.max(12, Math.min(o.width - w - 12, r.left - o.left + r.width / 2 - w / 2)); et.style.transform = `translateX(${x}px)`;
    et.style.setProperty('--seta', `${r.left - o.left + r.width / 2 - x}px`); };
  const vai = () => { so(it, i); leva(); };
  preenche(it[i]); vai(); addEventListener('resize', leva);
  if (!reduz) ciclo(pa, 2400, () => { i = (i + 1) % it.length; et.classList.add('sai'); so(it, i); leva(); setTimeout(() => { preenche(it[i]); et.classList.remove('sai'); }, 520); return 3400; });

  /* crediário: escolhe, vê o limite, escolhe as parcelas, aprovado */
  const cr = document.querySelector('.md-cred'); let c = 0;
  const cst = () => { for (let k = 0; k < 5; k++) cr.classList.toggle('c' + k, k === c); };
  if (reduz) { c = 4; cst(); } else { cst(); ciclo(cr, 1500, () => { c = (c + 1) % 5; cst(); return [1600, 1500, 1500, 1500, 3400][c]; }); }

  /* seguro: o dedo escolhe 12 meses, o seguro entra na sacola e o total sobe */
  const sg = document.querySelector('.md-seg'), op = sg.querySelector('.ca-pt span'), dedo = sg.querySelector('.ca-dedo'), cart = sg.querySelector('.ca-cart'); let g = 0;
  const gst = () => { for (let k = 0; k < 4; k++) sg.classList.toggle('g' + k, k === g); };
  const mira = () => { const r = op.getBoundingClientRect(), o = cart.getBoundingClientRect(); dedo.style.transform = `translate(${r.left - o.left + r.width / 2}px,${r.top - o.top + r.height / 2}px)`; dedo.classList.add('ve'); };
  if (reduz) { g = 3; gst(); } else { gst(); ciclo(sg, 1500, () => { g = (g + 1) % 4; gst(); if (g === 1) mira(); if (g === 2) setTimeout(() => dedo.classList.remove('ve'), 300); return [1500, 900, 2400, 3200][g]; }); }

  /* voltagem: 127 V e 220 V se alternam, com estoque de cada uma */
  const vt = document.querySelector('.md-volt'); let v = false;
  if (!reduz) ciclo(vt, 2200, () => { v = !v; vt.classList.toggle('v2', v); return 2600; });

  /* dia a dia: um cartão se mexe por vez, em sequência */
  const dd = document.querySelector('.dd');
  if (dd) {
    const brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const ls = dd.querySelector('.cq-lst'), lr = [...ls.querySelectorAll('.ui-rw')]; let ln = 2;
    const lst = () => { lr.forEach((e, k) => { const g = k < ln, c = e.querySelector('.ui-chip'); c.textContent = g ? 'Presenteado' : 'Disponível'; c.classList.toggle('ok', g); e.classList.toggle('off', g); }); const n = 8 + ln; ls.querySelector('.ui-pg u u').style.width = Math.round(n / 14 * 100) + '%'; ls.querySelector('.ui-pg span').textContent = n + ' de 14 presentes já comprados'; };
    const fr = [...dd.querySelectorAll('.cq-frt .ui-rw')]; let fi = 1;
    const kt = dd.querySelector('.cq-kit'), kr = [...kt.querySelectorAll('.ui-rw')], kv = [2799, 149, 59]; let kn = 3;
    const kit = () => { kr.forEach((e, k) => e.classList.toggle('in', k < kn)); const ok = kn === 3; kt.classList.toggle('ok', ok); kt.querySelector('.ui-tt span').textContent = ok ? 'Levando os 3' : kn === 1 ? '1 produto' : kn + ' produtos'; kt.querySelector('.ui-tt b').textContent = brl(ok ? 2949 : kv.slice(0, kn).reduce((a, b) => a + b, 0)); };
    const tm = [...dd.querySelectorAll('.cq-tv .ui-ms p')]; let ti = 2;
    const cr = [...dd.querySelectorAll('.cq-can .ui-rw')]; let ci = 0;
    const can = () => { so(cr, ci); cr.forEach((e, k) => e.querySelector('.ui-chip').classList.toggle('lj', k === ci)); };
    const av = dd.querySelector('.cq-avi'); let as = 2;
    const avi = () => { av.classList.toggle('s1', as === 1); av.classList.toggle('s2', as === 2); av.querySelector('.cq-cam').textContent = as ? 'jorge@email.com' : 'Seu e-mail'; const b = av.querySelector('.ui-bt'); b.textContent = ['Avise-me quando voltar', 'Aviso cadastrado', 'Comprar agora'][as]; b.classList.toggle('off', as === 1);
      const c = av.querySelector('.ui-chip'); c.textContent = as === 2 ? 'Disponível' : 'Esgotado'; c.classList.toggle('ok', as === 2); c.classList.toggle('al', as !== 2); av.querySelector('.ui-ms p').classList.toggle('on', as === 2); };
    lst(); so(fr, fi); kit(); so(tm, ti); can(); avi();
    const PASSOS = [() => { ln = ln >= 3 ? 0 : ln + 1; lst(); }, () => { fi = (fi + 1) % fr.length; so(fr, fi); }, () => { kn = kn >= 3 ? 1 : kn + 1; kit(); }, () => { ti = (ti + 1) % tm.length; so(tm, ti); }, () => { ci = (ci + 1) % cr.length; can(); }, () => { as = (as + 1) % 3; avi(); }];
    let pq = 0;
    if (!reduz) ciclo(dd, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1300; });
  }
})();

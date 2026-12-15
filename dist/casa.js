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
})();

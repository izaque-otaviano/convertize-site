/* Página de petshop: um movimento por quadro, só enquanto ele está na tela. */
(() => {
  const { ciclo, so } = window.Seg;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* abertura: um pet por vez e a vitrine filtrada para ele */
  const pa = document.querySelector('.pe-palco'), pets = [...pa.querySelectorAll('ol li')], vt = pa.querySelector('.pe-vt'), D = JSON.parse(vt.dataset.d);
  const ch = vt.querySelector('.pe-ch'), li = [...vt.querySelectorAll('ul li')], ct = vt.querySelector('.pe-ct'); let p = 0;
  const mostra = () => { const [c, prod] = D[p]; ch.innerHTML = c.map((x) => `<span>${x}</span>`).join('');
    li.forEach((e, k) => { e.children[1].textContent = prod[k][0]; e.children[2].textContent = prod[k][1]; }); ct.textContent = `Vitrine filtrada para ${pets[p].querySelector('span').textContent.toLowerCase()}`; };
  so(pets, p); mostra();
  if (!reduz) ciclo(pa, 2600, () => { p = (p + 1) % pets.length; so(pets, p); vt.classList.add('sai'); setTimeout(() => { mostra(); vt.classList.remove('sai'); }, 320); return 3400; });

  /* assinatura: o saco baixa, a próxima entrega sai antes do fim */
  const as = document.querySelector('.md-ass'), dia = [...as.querySelectorAll('.pe-as li')], av = as.querySelector('.pe-as p');
  const M = [[1, 'Saco novo, entrega a cada 30 dias'], [10, 'Faltam 20 dias'], [19, 'Faltam 11 dias'], [26, 'A próxima já saiu para entrega'], [30, 'Chegou antes de acabar']]; let m = 1;
  const mes = () => { const [d, t] = M[m]; dia.forEach((e, k) => { e.classList.toggle('on', k < d); e.classList.toggle('env', k === 25 && d > 25); }); as.style.setProperty('--nv', Math.min(d, 28) / 30 * 100 + 'px');
    if (av.textContent !== t) { av.classList.add('sai'); setTimeout(() => { av.textContent = t; av.classList.remove('sai'); }, 280); } };
  av.textContent = M[m][1]; mes();
  if (!reduz) ciclo(as, 1800, () => { m = (m + 1) % M.length; mes(); return m > 2 ? 2600 : 1900; });

  /* filtros: espécie, porte e idade, e a lista encolhe */
  const fi = document.querySelector('.md-filtro'), grp = [...fi.querySelectorAll('.pe-fl>div')], nn = fi.querySelector('.pe-n b');
  const ESC = [0, 1, 1], N = [248, 131, 46, 18]; let f = 0;
  const fst = () => { grp.forEach((g, k) => { [...g.querySelectorAll('span')].forEach((s, j) => s.classList.toggle('on', k < f && j === ESC[k])); }); nn.textContent = N[f]; for (let k = 0; k < 4; k++) fi.classList.toggle('f' + k, k === f); };
  if (reduz) { f = 3; fst(); } else { fst(); ciclo(fi, 1500, () => { f = (f + 1) % 4; fst(); return f === 3 ? 3400 : 1500; }); }

  /* entrega: o CEP é digitado, as lojas aparecem por distância e a mais perto atende */
  const en = document.querySelector('.md-entrega'), cep = en.querySelector('.pe-cep b'), CEP = '01310-100'; let e = 0, c = 0;
  const est = () => { for (let k = 0; k < 4; k++) en.classList.toggle('e' + k, k === e); };
  if (reduz) { e = 3; cep.textContent = CEP; est(); }
  else { est(); ciclo(en, 1200, () => {
    if (e === 0 && c < CEP.length) { cep.textContent = CEP.slice(0, ++c); return 90; }
    e = (e + 1) % 4; if (e === 0) { c = 0; cep.textContent = ''; } est(); return [900, 1500, 1500, 3600][e];
  }); }
})();

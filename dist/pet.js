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

  /* dia a dia: um cartão se mexe por vez, em sequência */
  const dd = document.querySelector('.dd');
  if (dd) {
    const ps = [...dd.querySelectorAll('.pq-ps li')], pdp = dd.querySelector('.pq-pdp'); let pi = 2;
    const peso = () => { const e = ps[pi]; so(ps, pi); pdp.querySelector('.pq-pr u').textContent = e.dataset.p; pdp.querySelector('.pq-kg u').textContent = e.dataset.k; pdp.querySelector('.pq-es span').textContent = e.dataset.q + ' em estoque'; pdp.querySelector('.pq-ph svg').style.transform = 'scale(' + [.62, .84, 1][pi] + ')'; };
    const kit = dd.querySelector('.pq-kit'), ki = [...kit.querySelectorAll('li')], kv = [219.9, 89.9, 24.9]; let kn = 3;
    const junto = () => { ki.forEach((e, k) => e.classList.toggle('on', k < kn)); const tudo = kn === 3; kit.classList.toggle('tudo', tudo); kit.querySelector('.pq-tt span').textContent = tudo ? 'Levando os 3' : kn === 1 ? '1 produto' : kn + ' produtos';
      kit.querySelector('.pq-tt b').textContent = 'R$ ' + (tudo ? 309.9 : kv.slice(0, kn).reduce((a, b) => a + b, 0)).toFixed(2).replace('.', ','); };
    const jn = [...dd.querySelectorAll('.pq-ent li')], ok = dd.querySelector('.pq-ok span'); let ji = 0;
    const ent = (conta) => { so(jn, ji); const em = jn[ji].querySelector('em'); if (conta) { let v = +em.dataset.v; v = v > 1 ? v - 1 : 6; em.dataset.v = v; em.textContent = v + (v === 1 ? ' vaga' : ' vagas'); } ok.textContent = 'Chega ' + jn[ji].dataset.t; };
    const av = dd.querySelector('.pq-avi'); let as = 2;
    const avi = () => { av.classList.toggle('s1', as === 1); av.classList.toggle('s2', as === 2); av.querySelector('.pq-cam').textContent = as ? 'ana@email.com' : 'Seu e-mail'; av.querySelector('.pq-bt').textContent = ['Avise-me quando voltar', 'Aviso cadastrado', 'Comprar agora'][as]; av.querySelector('.pq-it>em').textContent = as === 2 ? 'Disponível' : 'Esgotado'; };
    const at = dd.querySelector('.pq-ata'), sg = [...at.querySelectorAll('.pq-sg span')]; let rev = 0;
    const ata = () => { so(sg, rev); at.classList.toggle('rev', !!rev); at.querySelector('.pq-un').textContent = rev ? 'Caixa com 4 sacos' : '1 unidade'; at.querySelector('.pq-tb').textContent = rev ? 'Tabela do revendedor' : 'Preço de varejo'; at.querySelector('.pq-tt b').textContent = rev ? 'R$ 174,90' : 'R$ 219,90'; };
    const rx = dd.querySelector('.pq-rx'); let rs = 3;
    const rxp = () => { for (let k = 1; k < 4; k++) rx.classList.toggle('s' + k, k === rs); };
    const depois = (ms, n) => setTimeout(() => { rs = n; rxp(); }, ms);
    peso(); junto(); ent(false); avi(); ata(); rxp();
    const PASSOS = [() => { pi = (pi + 1) % ps.length; peso(); }, () => { kn = kn >= 3 ? 1 : kn + 1; junto(); }, () => { ji = (ji + 1) % jn.length; ent(true); },
      () => { as = (as + 1) % 3; avi(); }, () => { rev = 1 - rev; ata(); }, () => { rs = 0; rxp(); depois(400, 1); depois(1600, 2); depois(2500, 3); }];
    let pq = 0;
    if (!reduz) ciclo(dd, 1400, () => { PASSOS[pq](); pq = (pq + 1) % PASSOS.length; return 1300; });
  }
})();

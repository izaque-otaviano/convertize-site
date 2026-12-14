/* Filme do console: um roteiro que toca sozinho.
   Relógio próprio (pausa quando sai da tela), câmera que enquadra trechos do
   quadro, cursor e quatro capítulos. Cada capítulo sabe montar seu ponto de
   partida, então dá para entrar em qualquer um. */
(() => {
  const F = window.Filme;
  const raiz = document.querySelector('.fm');
  if (!F || !raiz || !F.mundo) return;
  const W = 1440, H = 900;
  const vis = raiz.querySelector('.fm-v');
  const m = raiz.querySelector('.fm-m');
  m.innerHTML = F.mundo;
  const q = (s) => m.querySelector(s);
  const qq = (s) => Array.from(m.querySelectorAll(s));
  const cur = q('.cur');
  const estreito = () => vis.clientWidth < 700;
  const SUAVE = 'cubic-bezier(.6,.05,.15,1)';

  /* ---------- geometria ---------- */
  const rect = (alvo) => {
    const els = (typeof alvo === 'string' ? qq(alvo) : [alvo]).filter(Boolean);
    const b = m.getBoundingClientRect();
    const k = b.width / W;
    const r = els.map((e) => e.getBoundingClientRect());
    const x = Math.min(...r.map((e) => e.left)), y = Math.min(...r.map((e) => e.top));
    return { x: (x - b.left) / k, y: (y - b.top) / k, w: (Math.max(...r.map((e) => e.right)) - x) / k, h: (Math.max(...r.map((e) => e.bottom)) - y) / k };
  };
  // enquadra um retângulo sem nunca mostrar fora do quadro
  let quadro = null;
  const lente = ({ x, y, w, h }) => {
    const vw = vis.clientWidth, vh = vis.clientHeight;
    const s = Math.max(vw / W, vh / H, Math.min(vw / w, vh / h));
    const tx = Math.min(0, Math.max(vw - W * s, vw / 2 - (x + w / 2) * s));
    const ty = Math.min(0, Math.max(vh - H * s, vh / 2 - (y + h / 2) * s));
    return `translate(${tx}px,${ty}px) scale(${s})`;
  };
  const TUDO = { x: 0, y: 0, w: W, h: H };
  const cam = (alvo, ms = 1100, { f = 28, c } = {}) => {
    let r = alvo;
    const fixo = estreito() && c && typeof c !== 'string';
    if (estreito() && c) r = c;
    if (typeof r === 'string') r = rect(r);
    if (r !== TUDO) {
      if (!fixo) r = { x: r.x - f, y: r.y - f, w: r.w + f * 2, h: r.h + f * 2 };
      // no celular, no máximo 520px de quadro na largura, a partir da esquerda do alvo
      if (estreito() && r.w > 520) r = { ...r, w: 520 };
    } else if (estreito()) r = { x: 245, y: 40, w: 640, h: 760 };
    quadro = r;
    const para = lente(r);
    const de = getComputedStyle(m).transform;
    m.getAnimations().forEach((a) => a.cancel());
    m.style.transform = para;
    if (ms) m.animate([{ transform: de }, { transform: para }], { duration: ms, easing: SUAVE });
  };

  // quadro inteiro; no celular, o trecho do menu em volta do item que será clicado
  const camMenu = (id, ms) => { const y = rect(`[data-m="${id}"] .m-i`).y; cam(TUDO, ms, { f: 0, c: { x: 0, y: y - 300, w: 500, h: 560 } }); };

  /* ---------- cursor ---------- */
  const ponto = (alvo, dx = .5, dy = .5) => { const r = rect(alvo); return [r.x + r.w * dx, r.y + r.h * dy]; };
  const vai = (alvo, ms = 800, dx, dy) => {
    const [x, y] = Array.isArray(alvo) ? alvo : ponto(alvo, dx, dy);
    const de = getComputedStyle(cur).transform;
    cur.getAnimations().forEach((a) => a.cancel());
    cur.style.transform = `translate(${x}px,${y}px)`;
    if (ms) cur.animate([{ transform: de }, { transform: cur.style.transform }], { duration: ms, easing: SUAVE });
  };
  const clica = (alvo) => {
    cur.classList.remove('cl'); void cur.offsetWidth; cur.classList.add('cl');
    const e = alvo && (typeof alvo === 'string' ? q(alvo) : alvo);
    if (e) e.classList.add('ap');
    em(150, () => { cur.classList.remove('cl'); if (e) e.classList.remove('ap'); });
  };

  /* ---------- relógio ---------- */
  let agora = 0, fila = [], contas = [], cap = 0, raf = 0, antes = 0;
  let tocando = false, querTocar = true, naTela = false;
  const em = (ms, fn) => { fila.push([agora + ms, fn]); fila.sort((a, b) => a[0] - b[0]); };
  const conta = (ms, fn) => contas.push({ t0: agora, ms, fn });
  const passo = (t) => {
    raf = requestAnimationFrame(passo);
    const d = antes ? Math.min(64, t - antes) : 0;
    antes = t;
    agora += d;
    contas = contas.filter((c) => { const p = Math.min(1, (agora - c.t0) / c.ms); c.fn(p); return p < 1; });
    while (fila.length && fila[0][0] <= agora) fila.shift()[1]();
    const c = CAP[cap];
    botoes[cap].style.setProperty('--p', Math.min(1, agora / c.dur));
    if (agora >= c.dur) entra((cap + 1) % CAP.length, true);
  };
  const anima = () => m.getAnimations({ subtree: true });
  const acerta = () => {
    const deve = querTocar && naTela && !document.hidden;
    raiz.classList.toggle('pausado', !querTocar);
    if (deve === tocando) return;
    tocando = deve;
    if (deve) { antes = 0; anima().forEach((a) => { if (a.playState === 'paused') a.play(); }); raf = requestAnimationFrame(passo); } else { cancelAnimationFrame(raf); anima().forEach((a) => { if (a.playState === 'running') a.pause(); }); }
  };

  /* ---------- peças de cena ---------- */
  const tela = (id) => qq('.s').forEach((s) => s.classList.toggle('on', s.dataset.tela === id));
  const menu = (id, sub) => {
    qq('.m-g').forEach((g) => g.classList.toggle('on', g.dataset.m === id));
    qq('.m-sub span').forEach((s) => s.classList.remove('on', 'hov'));
    if (sub !== undefined) q(`[data-m="${id}"] [data-s="${sub}"]`).classList.add('on');
  };
  const rola = (y) => { q('.m-lista').style.transform = `translateY(${-y}px)`; };
  const hov = (s, on = true) => { const e = q(s); if (e) e.classList.toggle('hov', on); };
  const liga = (s, on = true, c = 'on') => qq(s).forEach((e) => e.classList.toggle(c, on));
  const digita = (txt, ms) => { liga('.z-w', true, 'dig'); conta(ms, (p) => { q('.z-t .tx').textContent = txt.slice(0, Math.round(txt.length * p)); }); };
  const kpis = () => {
    const alvo = [[64, (v) => Math.round(v)], [11648, (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR')], [182, F.rs], [23, (v) => Math.round(v)]];
    const e = qq('.h-kpi strong');
    conta(1300, (p) => { const s = 1 - (1 - p) ** 3; alvo.forEach(([v, f], i) => { e[i].textContent = f(v * s); }); });
  };
  const dica = (h) => {
    const d = q('.dica'), b = q(`[data-h="${h}"]`);
    liga('.h-hora', h !== null, 'foco');
    qq('.h-hora .h').forEach((x) => x.classList.toggle('on', x === b));
    d.classList.toggle('on', h !== null);
    if (h === null) return;
    const r = rect(b), k = rect('.h-hora');
    d.innerHTML = `<b>${h}h</b><span>${F.horas.hoje[h]} pedidos</span><small>Ontem: ${F.horas.ontem[h]}</small>`;
    d.style.left = Math.min(k.w - 136, r.x - k.x - 58) + 'px';
    d.style.top = r.y - k.y - 76 + 'px';
  };
  const ordem = (ids, ms = 520) => {
    [['.e-s', 'sc'], ['.l-s', 'b']].forEach(([p, a]) => {
      const pai = q(p);
      const fs = ids.map((i) => pai.querySelector(`[data-${a}="${i}"]`));
      const y = new Map(fs.map((e) => [e, rect(e).y]));
      fs.slice().reverse().forEach((e) => pai.prepend(e));
      if (ms) fs.forEach((e) => { const d = y.get(e) - rect(e).y; if (d) e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.22,1,.36,1)' }); });
    });
  };
  const SECOES = ['banner', 'beneficios', 'categorias', 'prateleira'];

  // ponto de partida comum: tudo desligado
  const limpa = () => {
    m.classList.remove('zera', 'sobe');
    ['.novo-w', '.cv', '.z-mi [data-o]', '.fone', '.f-p', '.aviso', '.f-v .on'].forEach((s) => liga(s, false));
    liga('.z', false, 'ab'); liga('.z-w', false, 'dig'); liga('.f-cat', false, 'tem'); liga('.cur', false, 'dedo');
    liga('.hov', false, 'hov'); liga('.tr.novo', true, 'fora'); liga('.tr.novo', false, 'luz'); liga('.e-m', false, 'cel');
    qq('.d-p li').forEach((l) => l.classList.remove('ok', 'vai'));
    q('.z-t .tx').textContent = ''; q('.z-td').textContent = '2'; q('.z-sr').textContent = '0';
    q('.fone').dataset.p = 0; q('.f-c').style.transform = ''; q('.f-q').textContent = '1'; q('.f-s b').textContent = F.rs(189);
    q('.p-td').textContent = q('.p-v').textContent = q('.p-tt').textContent = '1.283'; q('.p-en').textContent = '95';
    q('.d-st').textContent = 'A enviar'; q('.d-cab .st').className = 'st az';
    liga('.dv [data-d="pc"]', true); liga('.dv [data-d="cel"]', false);
    ordem(SECOES, 0); dica(null); rola(0);
  };

  /* ---------- roteiro ---------- */
  const CAP = [
    { // 1. acompanhar as vendas
      dur: 12600,
      base() { tela('inicio'); menu('inicio'); m.classList.add('zera'); vai([1010, 640], 0); cam(TUDO, 0); },
      roda: [
        [250, () => { m.classList.remove('zera'); m.classList.add('sobe'); kpis(); }],
        [2000, () => cam('.h-kpi', 1300, { c: '.h-kpi>div:nth-child(-n+2)' })],
        [4500, () => { cam('.h-hora', 1300, { f: 60 }); vai('[data-h="8"]', 1300, .5, .2); }],
        [5800, () => dica(8)],
        [6500, () => vai('[data-h="10"]', 500, .5, .3)], [6800, () => dica(10)],
        [7600, () => vai('[data-h="12"]', 500, .5, .3)], [7900, () => dica(12)],
        [8800, () => { dica(null); cam('.h-fun', 1300, { c: '.h-fun li:nth-child(-n+2)' }); vai('.h-fun', 1300, .52, 1.05); }],
        [11000, () => camMenu('zap', 1400)],
        [11300, () => vai('[data-m="zap"] .m-i', 1100, .5, .6)],
        [12300, () => hov('[data-m="zap"]')],
      ],
    },
    { // 2. vender pela conversa
      dur: 23600,
      base() { tela('inicio'); menu('inicio'); vai('[data-m="zap"] .m-i', 0, .5, .6); hov('[data-m="zap"]'); camMenu('zap', 0); },
      roda: [
        [250, () => clica('[data-m="zap"] .m-i')],
        [420, () => { hov('[data-m="zap"]', false); menu('zap', 0); tela('zap'); }],
        [1500, () => { liga('.novo-w'); q('.z-td').textContent = '3'; q('.z-sr').textContent = '1'; }],
        [1700, () => { cam('.z-l', 1200, { f: 10 }); vai('[data-c="ana"]', 1300, .55, .5); }],
        [3200, () => clica()],
        [3350, () => { liga('[data-c="ana"]'); liga('.z', true, 'ab'); }],
        [3700, () => { cam('.z-ab', 1300, { f: 0, c: { x: 600, y: 330, w: 480, h: 540 } }); vai('.z-t', 1300, .3, .5); }],
        [5200, () => { clica(); digita('Oi, Ana! Temos sim. Escolha por aqui:', 1500); }],
        [6500, () => vai('.env', 600)],
        [7150, () => clica('.env')],
        [7300, () => { liga('.z-w', false, 'dig'); q('.z-t .tx').textContent = ''; liga('[data-o="1"]'); }],
        [7900, () => { cam('[data-o="1"]', 1300, { f: 70 }); vai('[data-o="1"]', 1300, 1.12, .9); }],
        [9700, () => { cam(TUDO, 0); cur.classList.add('dedo'); vai([1120, 640], 0); liga('.fone'); if (estreito()) cam('.f-a', 0, { f: 10 }); }],
        [10900, () => { cam('.f-a', 1300, { f: 24, c: '.f-v' }); vai('[data-fp="vaso"] em', 900); }],
        [12100, () => { clica('[data-fp="vaso"] em'); liga('[data-fp="vaso"]'); }],
        [12400, () => liga('.f-cat', true, 'tem')],
        [13000, () => { q('.f-c').style.transform = 'translateY(-150px)'; }],
        [13700, () => vai('[data-fp="presente"] em', 700)],
        [14600, () => { clica('[data-fp="presente"] em'); liga('[data-fp="presente"]'); q('.f-q').textContent = '2'; q('.f-s b').textContent = F.rs(288); }],
        [15400, () => vai('.f-cat .f-s', 700)],
        [16200, () => clica()],
        [16350, () => { q('.fone').dataset.p = 1; }],
        [17500, () => vai('.f-fim', 700)],
        [18500, () => clica('.f-fim')],
        [18700, () => { q('.fone').dataset.p = 2; }],
        [20700, () => { liga('.fone', false); cur.classList.remove('dedo'); vai([960, 560], 0); cam(TUDO, 0, { c: { x: 636, y: 400, w: 600, h: 480 } }); liga('[data-o="2"]'); }],
        [21000, () => liga('.aviso')],
        [21300, () => liga('[data-o="3"]')],
        [21900, () => { if (estreito()) camMenu('pedidos', 1200); }],
        [22000, () => vai('[data-m="pedidos"] .m-i', 1200, .5, .6)],
        [23300, () => hov('[data-m="pedidos"]')],
      ],
    },
    { // 3. cuidar do pedido
      dur: 13400,
      base() { tela('zap'); menu('zap', 0); liga('.novo-w'); liga('[data-c="ana"]'); liga('.z', true, 'ab'); liga('.z-mi [data-o]'); liga('.aviso'); q('.z-td').textContent = '3'; vai('[data-m="pedidos"] .m-i', 0, .5, .6); hov('[data-m="pedidos"]'); camMenu('pedidos', 0); },
      roda: [
        [250, () => clica('[data-m="pedidos"] .m-i')],
        [420, () => { hov('[data-m="pedidos"]', false); menu('pedidos', 0); tela('pedidos'); liga('.aviso', false); }],
        [1500, () => { liga('.tr.novo', false, 'fora'); liga('.tr.novo', true, 'luz'); q('.p-td').textContent = q('.p-v').textContent = q('.p-tt').textContent = '1.284'; q('.p-en').textContent = '96'; }],
        [2100, () => { cam({ x: 277, y: 340, w: 760, h: 330 }, 1300, { f: 10, c: { x: 290, y: 330, w: 420, h: 420 } }); vai('.tr.novo b', 1400, .7, .6); }],
        [4300, () => clica('.tr.novo .tri')],
        [4550, () => { tela('detalhe'); cam(TUDO, 900); vai([980, 700], 900); }],
        [5700, () => cam('.d-p', 1300, { f: 34, c: '.d-p li:nth-child(-n+3)' })],
        ...[0, 1, 2, 3, 4].map((i) => [6300 + i * 620, () => { const l = qq('.d-p li'); if (i) l[i - 1].classList.add('vai'); l[i].classList.add('ok'); if (estreito() && i === 2) cam('.d-p li:nth-child(n+3)', 900, { f: 20 }); }]),
        [8900, () => { q('.d-st').textContent = 'Enviado'; q('.d-cab .st').className = 'st ve'; }],
        [10000, () => cam(TUDO, 1400)],
        [11000, () => { rola(412); }],
        [11350, () => { if (estreito()) cam({ x: 0, y: 330, w: 500, h: 560 }, 1200); }],
        [11400, () => vai('[data-m="config"] .m-i', 1200, .5, .6)],
        [12900, () => hov('[data-m="config"]')],
      ],
    },
    { // 4. montar a vitrine
      dur: 14600,
      base() { tela('detalhe'); menu('pedidos', 0); qq('.d-p li').forEach((l) => l.classList.add('ok', 'vai')); q('.d-st').textContent = 'Enviado'; q('.d-cab .st').className = 'st ve'; const g = q('.m-lista'); g.style.transition = 'none'; rola(412); void g.offsetWidth; g.style.transition = ''; vai('[data-m="config"] .m-i', 0, .5, .6); hov('[data-m="config"]'); cam(TUDO, 0, { f: 0, c: { x: 0, y: 330, w: 500, h: 560 } }); },
      roda: [
        [250, () => clica('[data-m="config"] .m-i')],
        [420, () => { hov('[data-m="config"]', false); menu('config', 5); tela('tema'); }],
        [600, () => rola(440)],
        [1300, () => { if (estreito()) cam(TUDO, 1100); }],
        [2500, () => { cam('.e', 1400, { f: 8, c: '.e-l' }); vai('[data-sc="prateleira"] .gp', 1300); }],
        [3950, () => { cur.classList.add('cl'); liga('[data-sc="prateleira"]', true, 'leva'); }],
        [4300, () => { const y = rect('[data-sc="beneficios"] .gp'); vai([y.x + 8, y.y + 8], 1500); }],
        [4700, () => ordem(['banner', 'beneficios', 'prateleira', 'categorias'])],
        [5300, () => ordem(['banner', 'prateleira', 'beneficios', 'categorias'])],
        [6100, () => { cur.classList.remove('cl'); liga('[data-sc="prateleira"]', false, 'leva'); if (estreito()) cam('.e-m', 1200, { f: 0, c: { x: 285, y: 250, w: 520, h: 600 } }); }],
        [7600, () => { vai('[data-d="cel"]', 1000); if (estreito()) cam({ x: 360, y: 230, w: 480, h: 600 }, 1200); }],
        [8800, () => clica('[data-d="cel"]')],
        [8950, () => { liga('[data-d="pc"]', false); liga('[data-d="cel"]'); liga('.e-m', true, 'cel'); }],
        [9700, () => { cam('.e-m', 1300, { f: 0, c: '.l' }); vai([930, 700], 1300); }],
        [12200, () => cam(TUDO, 1500)],
        [13900, () => m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, fill: 'forwards' })],
      ],
    },
  ];

  /* ---------- capítulos e controles ---------- */
  const botoes = Array.from(raiz.querySelectorAll('[data-cap]'));
  // `segue`: veio do capítulo anterior, então só o que muda é ajustado
  const entra = (i, segue) => {
    anima().forEach((a) => a.cancel());
    cap = i; agora = 0; fila = []; contas = [];
    m.style.transform = quadro ? lente(quadro) : '';
    if (!segue || i === 0) limpa();
    CAP[i].base();
    if (i === 0) m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    CAP[i].roda.forEach(([t, fn]) => em(t, fn));
    botoes.forEach((b, k) => { b.style.setProperty('--p', k < i ? 1 : 0); if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (!tocando) requestAnimationFrame(() => { if (!tocando) anima().forEach((a) => { if (a.playState === 'running') a.finish(); }); });
  };
  const pausa = raiz.querySelector('.fm-p');
  const quer = (v) => { querTocar = v; pausa.setAttribute('aria-label', v ? 'Pausar o filme' : 'Tocar o filme'); acerta(); };
  botoes.forEach((b, i) => b.addEventListener('click', () => { entra(i); quer(true); }));
  pausa.addEventListener('click', () => quer(!querTocar));
  document.addEventListener('visibilitychange', acerta);
  new IntersectionObserver((es) => { naTela = es[0].isIntersecting; acerta(); }, { threshold: .25 }).observe(vis);
  new ResizeObserver(() => { if (quadro) { m.getAnimations().forEach((a) => a.cancel()); m.style.transform = lente(quadro === TUDO && estreito() ? { x: 245, y: 40, w: 640, h: 760 } : quadro); } }).observe(vis);

  entra(0);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { limpa(); tela('inicio'); menu('inicio'); fila = []; quer(false); }
  // usado nas conferências: pula para um instante do capítulo
  F.pula = (i, ms) => { entra(i); while (fila.length && fila[0][0] <= ms) { agora = fila[0][0]; fila.shift()[1](); contas.forEach((c) => c.fn(1)); contas = []; } agora = ms; contas.forEach((c) => c.fn(1)); anima().forEach((a) => { try { a.finish(); } catch (e) { /* infinita */ } }); };
  F.quer = quer;
})();

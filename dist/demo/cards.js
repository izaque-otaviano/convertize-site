/* Três filmes curtos da seção "A experiência da sua marca".
   Telas do console: Aparência da loja, Pedidos por canal e Expedição.
   Usam os ícones e a base visual do filme do topo; todos os dados são fictícios. */
(() => {
  const F = window.Filme;
  if (!F || !F.ic) return;
  const { ic, zap, rs } = F;
  const SUAVE = 'cubic-bezier(.6,.05,.15,1)', SAI = 'cubic-bezier(.22,1,.36,1)';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CUR = '<div class="cur"><svg viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.2z" fill="#1a1a1a" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><i></i></div>';
  const foto = (n) => `<img src="assets/demo/${n}.webp" alt="" loading="lazy">`;

  /* ---------- motor: relógio, câmera e cursor de um card ---------- */
  const filme = (id, { W, H, html, dur, limpa, roda, parado }) => {
    const raiz = document.querySelector(`[data-cf="${id}"]`);
    if (!raiz) return;
    const vis = raiz.querySelector('.cf-v'), bt = raiz.querySelector('button');
    const m = document.createElement('div');
    m.className = `fm-m cf-m cf-${id}`;
    m.style.width = W + 'px'; m.style.height = H + 'px';
    m.innerHTML = html + CUR;
    vis.append(m);
    const q = (s) => m.querySelector(s), qq = (s) => Array.from(m.querySelectorAll(s));
    const cur = q('.cur');
    const rect = (e) => {
      if (typeof e === 'string') e = q(e);
      const b = m.getBoundingClientRect(), k = b.width / W, r = e.getBoundingClientRect();
      return { x: (r.left - b.left) / k, y: (r.top - b.top) / k, w: r.width / k, h: r.height / k };
    };
    const TUDO = { x: 0, y: 0, w: W, h: H };
    let quadro = TUDO;
    const lente = ({ x, y, w, h }) => {
      const vw = vis.clientWidth, vh = vis.clientHeight;
      const s = Math.max(vw / W, vh / H, Math.min(vw / w, vh / h));
      return `translate(${Math.min(0, Math.max(vw - W * s, vw / 2 - (x + w / 2) * s))}px,${Math.min(0, Math.max(vh - H * s, vh / 2 - (y + h / 2) * s))}px) scale(${s})`;
    };
    const desliza = (e, para, ms) => {
      const de = getComputedStyle(e).transform;
      e.getAnimations().forEach((a) => a.cancel());
      e.style.transform = para;
      if (ms) e.animate([{ transform: de }, { transform: para }], { duration: ms, easing: SUAVE });
    };
    const c = {
      q, qq, rect, m, TUDO,
      cam(r, ms = 1100) { quadro = r; desliza(m, lente(r), ms); },
      vai(alvo, ms = 800, dx = .5, dy = .5) { const r = Array.isArray(alvo) ? { x: alvo[0], y: alvo[1], w: 0, h: 0 } : rect(alvo); desliza(cur, `translate(${r.x + r.w * dx}px,${r.y + r.h * dy}px)`, ms); },
      clica(s) { cur.classList.remove('cl'); void cur.offsetWidth; cur.classList.add('cl'); const e = s && q(s); if (e) e.classList.add('ap'); c.em(160, () => { cur.classList.remove('cl'); if (e) e.classList.remove('ap'); }); },
      em(ms, fn) { fila.push([agora + ms, fn]); fila.sort((a, b) => a[0] - b[0]); },
      liga(s, on = true, k = 'on') { qq(s).forEach((e) => e.classList.toggle(k, on)); },
      digita(s, txt, ms) { for (let i = 0; i <= txt.length; i++) c.em(ms * i / txt.length, () => { q(s).textContent = txt.slice(0, i); }); },
    };
    let agora = 0, antes = 0, raf = 0, fila = [], tocando = false, quer = !reduz, naTela = false;
    const anima = () => m.getAnimations({ subtree: true });
    const comeca = () => {
      anima().forEach((a) => a.cancel());
      agora = 0; fila = [];
      m.classList.add('seco'); limpa(c); void m.offsetWidth; m.classList.remove('seco');
      roda.forEach(([t, fn]) => c.em(t, () => fn(c)));
      c.em(dur - 450, () => m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }));
      m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    };
    const passo = (t) => {
      raf = requestAnimationFrame(passo);
      agora += antes ? Math.min(64, t - antes) : 0; antes = t;
      while (fila.length && fila[0][0] <= agora) fila.shift()[1]();
      if (agora >= dur) comeca();
    };
    const acerta = () => {
      const deve = quer && naTela && !document.hidden;
      raiz.classList.toggle('pausado', !quer);
      if (deve === tocando) return;
      tocando = deve;
      if (deve) { antes = 0; anima().forEach((a) => { if (a.playState === 'paused') a.play(); }); raf = requestAnimationFrame(passo); } else { cancelAnimationFrame(raf); anima().forEach((a) => { if (a.playState === 'running') a.pause(); }); }
    };
    const nome = bt.dataset.nome;
    const rotulo = () => bt.setAttribute('aria-label', `${quer ? 'Pausar' : 'Tocar'} a demonstração: ${nome}`);
    const troca = () => { quer = !quer; if (quer && reduz && !agora) comeca(); rotulo(); acerta(); };
    bt.addEventListener('click', troca); vis.addEventListener('click', troca);
    rotulo();
    document.addEventListener('visibilitychange', acerta);
    new IntersectionObserver((es) => { naTela = es[0].isIntersecting; acerta(); }, { threshold: .4 }).observe(vis);
    new ResizeObserver(() => { m.getAnimations().forEach((a) => { if (!a.effect.getKeyframes()[0].opacity) a.cancel(); }); m.style.transform = lente(quadro); }).observe(vis);
    // conferência: salta para um instante
    const pula = (ms) => { quer = false; acerta(); comeca(); while (fila.length && fila[0][0] <= ms) { agora = fila[0][0]; fila.shift()[1](); anima().forEach((a) => { try { a.finish(); } catch (e) { /* infinita */ } }); } agora = ms; anima().forEach((a) => { try { a.finish(); } catch (e) { /* infinita */ } }); };
    (F.cards = F.cards || {})[id] = { pula, estado: () => agora };
    comeca();
    if (reduz) { pula(parado); agora = 0; }
    acerta();
  };

  /* ---------- 1. Aparência da loja ---------- */
  const campo = (n, cor, id = '') => `<div class="a-c"${id ? ` data-k="${id}"` : ''}><label>${n}</label><span><i style="background:${cor}"></i></span><b>${cor}</b></div>`;
  const prod = (f, n, v) => `<div>${foto(f)}<span>${n}</span><b>${rs(v)}</b><em>Comprar</em></div>`;
  const FONTES = ['Do sistema (padrão)', 'Humanista', 'Arredondada', 'Serifada'];
  const L = { x: 0, y: 44, w: 470, h: 400 }; // a loja dentro do editor
  filme('marca', {
    W: 740, H: 600, dur: 14600, parado: 9400,
    html: `<header class="a-t"><span>${ic('layout-template')}Cabeçalho e rodapé</span><span>${ic('shapes')}Outras áreas</span><b>${ic('palette')}Aparência da loja</b></header>
      <div class="a-l"><div class="a-f">Frete grátis acima de R$ 299</div><div class="a-h"><strong>Sua Loja</strong><span>Novidades</span><span>Casa</span><span>Presentes</span>${ic('search')}${ic('shopping-bag')}</div>
        <div class="a-b">${foto('banner')}<div><strong>Coleção<br>Terra</strong><span>Peças feitas à mão.</span><em>Ver coleção</em></div></div>
        <div class="a-p"><strong>Mais pedidos</strong><div>${prod('vaso', 'Vaso terracota', 189)}${prod('luminaria', 'Luminária', 249)}${prod('presente', 'Kit presente', 99)}</div></div></div>
      <aside class="a-e"><h2><i>${ic('palette')}</i>Aparência da loja</h2><div class="a-g"><label>Logo</label><div class="a-lo"><i>${ic('image')}</i><em>Selecionar</em></div>
        <div class="a-2">${campo('Cor principal', '#3b4454', 'cor')}${campo('Cor das ofertas', '#d9822b')}${campo('Fundo do topo', '#ffffff')}${campo('Cor do texto', '#1f1f1f')}</div>
        <label>Fonte</label><div class="a-s"><span class="a-sv">${FONTES[0]}</span>${ic('chevron-down')}<ul>${FONTES.map((f, i) => `<li data-f="${i}">${f}</li>`).join('')}</ul></div></div>
        <footer><span>Descartar</span><b><i>Salvar</i><i>${ic('check')}Salvo</i></b></footer></aside>`,
    limpa(c) {
      c.m.style.setProperty('--mc', '#3b4454'); c.m.style.setProperty('--ff', 'Inter,sans-serif');
      c.q('[data-k="cor"] b').textContent = '#3b4454'; c.q('.a-sv').textContent = FONTES[0];
      c.liga('.on', false); c.vai([600, 470], 0); c.cam(c.TUDO, 0);
    },
    roda: [
      [1100, (c) => { c.cam({ x: 484, y: 150, w: 256, h: 190 }, 1200); c.vai('[data-k="cor"] span', 1300, .6, .6); }],
      [2500, (c) => { c.clica(); c.liga('[data-k="cor"]'); }],
      [2800, (c) => c.digita('[data-k="cor"] b', '#a3421c', 700)],
      [3600, (c) => c.m.style.setProperty('--mc', '#a3421c')],
      [4000, (c) => { c.liga('[data-k="cor"]', false); c.cam(L, 1200); }],
      [6100, (c) => { c.cam({ x: 484, y: 290, w: 256, h: 210 }, 1200); c.vai('.a-s', 1200, .7, .6); }],
      [7400, (c) => { c.clica(); c.liga('.a-s'); }],
      [7900, (c) => { c.vai('[data-f="1"]', 500, .5, .6); c.em(350, () => c.liga('[data-f="1"]')); }],
      [8700, (c) => { c.clica(); c.em(150, () => { c.liga('.a-s', false); c.q('.a-sv').textContent = FONTES[1]; c.m.style.setProperty('--ff', 'var(--font-accent)'); }); }],
      [9200, (c) => c.cam({ x: 0, y: 70, w: 400, h: 300 }, 1200)],
      [11000, (c) => { c.cam(c.TUDO, 1200); c.vai('.a-e footer b', 1200, .5, .6); }],
      [12300, (c) => { c.clica('.a-e footer b'); c.em(200, () => c.liga('.a-e footer b')); }],
    ],
  });

  /* ---------- 2. Canais de venda ---------- */
  const CANAL = [['Loja online', 'store'], ['Aplicativo', 'smartphone'], ['WhatsApp', 'zap'], ['Televendas', 'headphones']];
  const icC = (i) => (i === 'zap' ? zap() : ic(i));
  const feito = (a) => `<em data-ok><i>${a}</i><i>${ic('check')}Pedido feito</i></em>`;
  const ped = (n, quem, k, v, x = '') => `<div class="v-r${x}"><div><b>#${n}</b><span>${quem}</span><u class="k${k}">${icC(CANAL[k][1])}${CANAL[k][0]}</u><strong>${rs(v)}</strong></div></div>`;
  const VENDAS = [[66231, 'Lívia Sampaio', 0, 189], [66232, 'Caio Brandão', 1, 249], [66233, 'Ana Ribeiro', 2, 99], [66234, 'Renan Couto', 3, 139]];
  const venda = (i) => {
    const t = 600 + i * 3100;
    return [
      [t - 500, (c) => { c.m.dataset.ch = i; c.qq('.v-t span').forEach((e, k) => e.classList.toggle('on', k === i)); }],
      [t + 350, (c) => c.vai(`[data-v="${i}"] [data-ok]`, 900, .62, .6)],
      [t + 1350, (c) => { c.clica(`[data-v="${i}"] [data-ok]`); c.em(150, () => c.liga(`[data-v="${i}"] [data-ok]`)); }],
      [t + 1750, (c) => { c.liga(`[data-r="${i}"] .v-r`); c.q('.v-n').textContent = 65 + i; }],
    ];
  };
  filme('canais', {
    W: 400, H: 324, dur: 16400, parado: 14800,
    html: `<div class="v-t">${CANAL.map(([n, i]) => `<span>${icC(i)}${n}</span>`).join('')}</div>
      <div class="v-p"><div class="v-f">
        <section data-v="0"><div class="v-nav"><i></i><i></i><i></i><span>${ic('lock')}sualoja.com.br</span></div><div class="v-c">${foto('vaso')}<div><b>Vaso terracota</b><small>Cerâmica feita à mão</small><strong>${rs(189)}</strong>${feito('Comprar')}</div></div></section>
        <section data-v="1"><div class="v-fo"><u></u><div class="v-c">${foto('luminaria')}<div><b>Luminária de mesa</b><strong>${rs(249)}</strong>${feito('Comprar no app')}</div></div></div></section>
        <section data-v="2"><p class="in">Tem opção de presente?</p><div class="out"><span>Temos! Escolha pelo catálogo:</span><div class="v-ca">${foto('presente')}<div><b>Kit presente</b><small>${rs(99)}</small></div>${feito('Pedir')}</div></div></section>
        <section data-v="3"><div class="v-at"><i>RC</i><span><b>Renan Couto</b><small>Atendido por Marina, do televendas</small></span></div><div class="v-it">${foto('tacas')}<span><b>Jogo de taças</b><small>1 × ${rs(139)}</small></span><strong>${rs(139)}</strong></div>${feito('Finalizar pedido')}</section>
      </div></div>
      <div class="v-l"><header><b>Pedidos</b><small><span class="v-n">64</span> hoje</small></header><div>${VENDAS.map((v, i) => `<div data-r="${i}">${ped(...v)}</div>`).reverse().join('')}${ped(66230, 'Ana Ribeiro', 2, 306, ' on')}${ped(66229, 'Marina Duarte', 0, 306, ' on')}${ped(66228, 'Otávio Reis', 1, 378, ' on')}</div></div>`,
    limpa(c) { c.m.dataset.ch = 0; c.liga('[data-r] .v-r', false); c.liga('[data-ok]', false); c.liga('.v-t .on', false); c.liga('.v-t span:first-child'); c.q('.v-n').textContent = 64; c.m.classList.remove('fim'); c.vai([330, 190], 0); c.cam(c.TUDO, 0); },
    roda: [...[0, 1, 2, 3].flatMap(venda),
      [12700, (c) => { c.m.classList.add('fim'); c.vai([330, 360], 900); }]],
  });

  /* ---------- 3. Expedição ---------- */
  const card = (n, quem, desc, v, tag, tom, prox, x = '') => `<div class="x-c${x}"><div><b>#${n}</b><em>${ic('clock')}${x ? 'agora' : 'há ' + v}</em></div><b class="x-q">${quem}</b><span>${desc}</span><span>${ic('truck')}Transportadora</span><span>${ic('flag')}<i>Entregar até <b>qua 16/12 às 18h</b></i></span><u class="${tom}">${tag}</u>${prox ? `<footer>Próximo passo: <b class="x-n">${prox}</b></footer>` : ''}</div>`;
  const ETAPA = [['Novos', 'Pagamento confirmado · separar', '#f0623f', 5], ['Em separação', 'Separando e embalando', '#7db3cc', 3], ['Faturado', 'Nota fiscal e etiqueta', '#b79bc6', 2], ['Enviado', 'Transportadora ou entregador', '#6f9d78', 14]];
  const FILA = [
    card(66229, 'Marina Duarte', '1 item · R$ 306,00', '12 min', 'Pago', 'v', 'Iniciar separação') + card(66227, 'Lívia Sampaio', '2 itens · R$ 278,00', '53 min', 'Pago', 'v', 'Iniciar separação'),
    card(66221, 'Otávio Reis', '3 itens · R$ 378,00', '1 h', 'Sem etiqueta', 'a', 'Imprimir a etiqueta'),
    card(66218, 'Helena Prado', '2 itens · R$ 406,00', '2 h', 'Etiqueta impressa', 'v'),
    card(66210, 'Renan Couto', '1 item · R$ 216,00', '3 h', 'Enviado', 'v'),
  ];
  const LC = 250; // largura de uma coluna com o espaço
  const coluna = (i) => ({ x: i * LC + 2, y: 46, w: LC + 8, h: 240 });
  const muda = (c, i, tag, tom, prox) => {
    const e = c.q('.x-novo'), para = c.q(`[data-e="${i}"] .x-l`);
    const todos = c.qq('.x-c'), antes = new Map(todos.map((x) => [x, c.rect(x)]));
    para.prepend(e);
    c.q('.x-novo u').textContent = tag; c.q('.x-novo u').className = tom;
    c.q('.x-novo .x-n').textContent = prox || ''; e.classList.toggle('sem', !prox);
    todos.forEach((x) => { const a = antes.get(x), b = c.rect(x), dx = a.x - b.x, dy = a.y - b.y; if (dx || dy) x.animate([{ transform: `translate(${dx}px,${dy}px)${x === e ? ' rotate(0)' : ''}` }, ...(x === e ? [{ transform: `translate(${dx / 2}px,${dy / 2 - 8}px) rotate(2.5deg)`, offset: .45 }] : []), { transform: 'none' }], { duration: x === e ? 900 : 500, easing: x === e ? SUAVE : SAI }); });
    c.q(`[data-e="${i - 1}"] header i`).textContent = ETAPA[i - 1][3];
    c.q(`[data-e="${i}"] header i`).textContent = ETAPA[i][3] + 1;
  };
  filme('operacao', {
    W: LC * 4 + 10, H: 470, dur: 13600, parado: 10800,
    html: `<header class="x-t"><h1>Expedição</h1><span>Ao vivo · atualizado agora</span></header><div class="x-g">${ETAPA.map(([n, d, cor], i) => `<section data-e="${i}"><header><u style="background:${cor}"></u><b>${n}</b><i></i><small>${d}</small></header><div class="x-l">${FILA[i]}</div></section>`).join('')}</div>`,
    limpa(c) {
      const v = c.q('.x-novo'); if (v) v.remove();
      ETAPA.forEach((e, i) => { c.q(`[data-e="${i}"] header i`).textContent = e[3]; });
      c.vai([330, 330], 0); c.cam({ x: 0, y: 0, w: 560, h: 470 }, 0);
    },
    roda: [
      [900, (c) => {
        const l = c.q('[data-e="0"] .x-l'), outros = c.qq('[data-e="0"] .x-c');
        l.insertAdjacentHTML('afterbegin', card(66230, 'Ana Ribeiro', '2 itens · R$ 306,00', '', 'Pago', 'v', 'Iniciar separação', ' x-novo'));
        const n = c.q('.x-novo'), h = c.rect(n).h + 8;
        n.animate([{ opacity: 0, transform: 'translateY(-24px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: SAI });
        outros.forEach((x) => x.animate([{ transform: `translateY(${-h}px)` }, { transform: 'none' }], { duration: 600, easing: SAI }));
        c.q('[data-e="0"] header i').textContent = 6;
      }],
      [1700, (c) => { c.cam(coluna(0), 1200); c.vai('.x-novo .x-n', 1300, .6, .7); }],
      [3300, (c) => c.clica('.x-novo .x-n')],
      [3550, (c) => { muda(c, 1, 'Sem etiqueta', 'a', 'Imprimir a etiqueta'); c.cam(coluna(1), 1100); }],
      [4800, (c) => c.vai('.x-novo .x-n', 800, .6, .7)],
      [5900, (c) => c.clica('.x-novo .x-n')],
      [6150, (c) => { muda(c, 2, 'Etiqueta impressa', 'v'); c.cam(coluna(2), 1100); c.vai([LC * 2 + 226, 250], 1100); }],
      [8300, (c) => { muda(c, 3, 'Enviado', 'v'); c.cam(coluna(3), 1100); c.vai([LC * 3 + 226, 262], 1100); }],
      [10600, (c) => { c.cam({ x: 450, y: 0, w: 560, h: 470 }, 1300); c.vai([LC * 3 + 130, 420], 1300); }],
    ],
  });
})();

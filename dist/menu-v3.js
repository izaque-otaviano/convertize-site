'use strict';
/* Menu principal: primeiro nível (esquerda), grupos e destinos (centro) e destaque editorial (direita).
   Todos os destinos existem: páginas publicadas em convertize.com.br ou âncoras desta página.
   Sem página própria, o item fica de fora (ver pendências na entrega). */
(() => {
  const C = 'https://convertize.com.br/';

  /* item: [título, descrição de uma linha (ou ''), destino]
     destaque: { t, d, h, img, pos, cta } */
  const MENU = [
    {
      t: 'Plataforma',
      layout: 'platform',
      feature: ['Conheça a plataforma', 'Da vitrine à expedição.', '#plataforma'],
      groups: [
        { t: 'Experiência de compra', i: [
          ['Loja virtual', '', 'loja.html'],
          ['Aplicativo próprio', '', 'aplicativo.html'],
          ['Personalização da loja', '', 'personalizacao.html'],
          ['Busca e navegação', '', 'busca.html'],
          ['Assistente de compra com IA', 'O cliente conversa e a IA sugere', 'assistente.html'],
        ] },
        { t: 'Canais e operação', i: [
          ['Loja WhatsApp', 'Sua loja no navegador do WhatsApp', 'whatsapp.html'],
          ['Omnichannel', '', 'b2c.html'],
          ['Gestão de pedidos e expedição', '', 'pedidos.html'],
        ] },
        { t: 'Extensibilidade', i: [
          ['Integrações e APIs', '', 'desenvolvedores.html'],
          ['Datastore', 'Dados, gatilhos e execuções', '#novidades'],
          ['Store Framework', 'A base de front-end da loja', 'store-framework.html'],
          ['Convertize Log', 'Auditoria de preço, estoque e pedidos', 'log.html'],
          ['Segurança e IA', 'PCI DSS, LGPD e a sua IA conectada à loja', 'seguranca.html'],
        ] },
      ],
      ed: [
        { t: 'Aplicativo próprio', d: 'A loja da sua marca na App Store e no Google Play, publicada em seu nome.', h: 'aplicativo.html', img: 'lojinha-editorial-v2.webp', cta: 'Conhecer o aplicativo' },
        { t: 'Sua loja dentro do WhatsApp.', d: '', h: 'whatsapp.html', img: 'amaara.webp', pos: 'top', cta: 'Conhecer a Loja WhatsApp' },
      ],
    },
    {
      t: 'Soluções',
      preview: true, /* o destaque à direita acompanha o item sob o cursor ou com foco */
      groups: [
        { t: 'Por modelo de negócio', i: [
          ['E-commerce B2C', 'Loja personalizada que converte mais.', 'b2c.html', 'shopping--cart', 'lojinha-editorial-v2.webp'],
          ['E-commerce B2B', 'Tabela de preço, catálogo exclusivo e pedido mínimo.', 'b2b.html', 'enterprise', '../expedicao.webp'],
          ['Redes e multilojas', 'Loja física e digital operando como um negócio só.', 'b2c.html', 'store', 'filiais-editorial-v1.webp'],
          ['Marketplace próprio', 'Gestão de sellers, comissão e catálogo em um só painel.', 'marketplace.html', 'shopping--catalog', 'casa.jpg'],
        ] },
        { t: 'Por segmento', i: [
          ['Farmácias', 'Busca por princípio ativo, receita digital e retirada em loja.', 'farmacia.html', 'pills', 'pharmacy-editorial.jpg'],
          ['Petshops', 'Recompra facilitada e recomendação por porte e espécie.', 'pet.html', 'dog-walker', 'pet.jpg'],
          ['Moda e vestuário', 'Grade de tamanho, cor e coleção sem complicação.', 'moda.html', 'shopping--bag', 'moda.jpg'],
          ['Cosméticos e beleza', 'Vitrine visual e conteúdo que vende tanto quanto o produto.', 'beleza.html', 'color-palette', 'beleza.jpg'],
          ['Supermercados', 'Click & Retire e recompra da lista de sempre.', 'mercado.html', 'fruit-bowl', 'mercado.jpg'],
          ['Casa e eletro', 'Crediário e seguro direto no checkout.', 'casa.html', 'store', 'casa.jpg'],
          ['Distribuidores', 'Tabela por cliente, pedido mínimo e orçamento.', 'distribuidores.html', 'enterprise', 'distribuidores-editorial-m.webp'],
        ] },
      ],
      ed: [],
    },
    {
      t: 'Do layout ao go-live',
      groups: [{ i: [
        ['Como funciona', '', '#implantacao'],
        ['Layout personalizado', '', '#etapa-layout'],
        ['Do zero ou migrando', 'O caminho até o go-live, em 90 dias', 'evolucao.html'],
        ['Integrações e implantação', '', '#etapa-operacao'],
        ['Go-live e acompanhamento', '', '#etapa-golive'],
        ['Perguntas frequentes', '', '#perguntas'],
      ] }],
      ed: [{ t: 'Sua loja, do projeto à operação.', d: 'Conheça a entrega da Convertize, do layout ao go-live.', h: '#contato', img: 'casa-affonso.webp', pos: 'top', cta: 'Conversar sobre meu projeto' }],
    },
    {
      t: 'Clientes',
      groups: [{ i: [
        ['Conheça nossos clientes', '', 'clientes.html'],
        ['Depoimentos', '', '#depoimento'],
      ] }],
      ed: [{ t: 'Farma Ponte', d: 'Loja publicada com a Convertize.', h: 'clientes.html', img: 'farmaponte.webp', pos: 'top', cta: 'Conhecer os clientes' }],
    },
    {
      t: 'Parceiros',
      groups: [{ i: [
        ['Parceiros da Convertize', '', 'parceiros.html'],
        ['Etrio', 'Agência de marketing de performance', 'etrio.html'],
        ['Seja um parceiro', '', 'seja-parceiro.html'],
        ['Desenvolvedores e documentação', '', 'desenvolvedores.html'],
      ] }],
      ed: [{ t: 'Seja um parceiro', d: 'Entre para o ecossistema e escale suas soluções.', h: 'parceiros.html', img: 'ia-operacao-editorial-v1.webp', cta: 'Quero ser parceiro' }],
    },
    {
      t: 'Empresa',
      groups: [{ i: [
        ['Sobre a Convertize', '', 'sobre.html'],
        ['Segurança e IA', '', 'seguranca.html'],
        ['Planos', 'Gold, Platinum e Black', 'planos.html'],
        ['Central de ajuda', '', 'ajuda.html'],
        ['Novidades da plataforma', '', '#novidades'],
        ['Fale conosco', '', '#contato'],
      ] }],
      ed: [{ t: 'Prontos para o futuro do comércio.', d: 'Conheça a Convertize.', h: 'sobre.html', img: 'sobre-editorial-m.webp', cta: 'Sobre a Convertize' }],
    },
  ];

  const xm = document.getElementById('xm');
  const elIn = xm && xm.querySelector('.xm-in');
  const l1 = document.getElementById('xm-l1');
  const l2 = document.getElementById('xm-l2');
  const cEl = document.getElementById('xm-c');
  const l3 = document.getElementById('xm-l3');
  if (!xm || !l1 || !l2 || !cEl || !l3) return;

  const DESKTOP = matchMedia('(min-width:1240px)');
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const chev = '<span class="cv-ic" style="--i:var(--ic-chevron--right);--s:16px" aria-hidden="true"></span>';
  const state = { c: -1, tab: 0, ed: 0, p: [0, 0] };
  const corpo = () => { const m = MENU[state.c]; return m.tabs ? m.tabs[state.tab] : m; };

  const itemPrevia = () => { const g = MENU[state.c].groups[state.p[0]]; return g.i[state.p[1]]; };
  const destaques = () => {
    const m = MENU[state.c];
    if (!m.preview) return corpo().ed;
    const it = itemPrevia();
    return [{ t: it[0], d: it[1], h: it[2], img: it[4], pos: it[5], cta: 'Explorar a solução' }];
  };

  /* ---------- destaque editorial ----------
     Um card: imagem livre, título e link embaixo. Mais de um: o card da frente com os outros
     aparecendo atrás, setas manuais e contador ao lado do rótulo. Sem rotação automática. */
  const textoDestaque = () => {
    const e = destaques()[state.ed];
    const t = l3.querySelector('.xm-ed-t'), l = l3.querySelector('.xm-ed-l');
    t.textContent = e.t;
    l.firstChild.textContent = e.cta;
    t.href = l.href = e.h;
  };

  const pintar = (trocou) => {
    const cards = [...l3.querySelectorAll('.xm-fc')];
    const n = cards.length;
    cards.forEach((el, i) => {
      let d = (i - state.ed + n) % n;
      if (d > n / 2) d -= n;
      const a = Math.abs(d);
      el.style.setProperty('--d', d);
      el.style.setProperty('--a', a);
      el.style.zIndex = String(20 - a);
      el.classList.toggle('is-active', d === 0);
      el.classList.toggle('is-far', a > 2);
      el.tabIndex = d === 0 ? 0 : -1;
      el.setAttribute('aria-hidden', String(d !== 0));
    });
    const conta = l3.querySelector('.xm-conta');
    if (conta) conta.textContent = `${state.ed + 1} / ${n}`;
    textoDestaque();
    if (trocou) { const t = l3.querySelector('.xm-ed-txt'); t.classList.remove('is-new'); void t.offsetWidth; t.classList.add('is-new'); }
  };

  const montarDestaque = () => {
    const lista = destaques();
    const varios = lista.length > 1;
    state.ed = 0;
    const img = (e) => `<img src="assets/${e.img}" alt=""${e.pos ? ` style="object-position:${e.pos}"` : ''} loading="lazy">`;
    const e0 = lista[0];
    l3.classList.toggle('is-preview', !!MENU[state.c].preview);
    l3.innerHTML = `<div class="xm-l3-head"><span>Em destaque</span>${varios ? '<span class="xm-conta" aria-live="polite"></span>' : ''}</div>` + (varios
      ? `<div class="xm-ed is-multi">
          <div class="xm-fan" role="group" aria-label="Em destaque">
            ${lista.map((e, i) => `<a class="xm-fc" href="${e.h}" data-i="${i}" aria-label="${esc(e.t)}" style="--d:0;--a:0">${img(e)}</a>`).join('')}
            <button class="xm-arr l" type="button" data-passo="-1" aria-label="Destaque anterior"><span class="cv-ic" style="--i:var(--ic-chevron--left);--s:16px" aria-hidden="true"></span></button>
            <button class="xm-arr r" type="button" data-passo="1" aria-label="Próximo destaque"><span class="cv-ic" style="--i:var(--ic-chevron--right);--s:16px" aria-hidden="true"></span></button>
          </div>
          <div class="xm-ed-txt"><a class="xm-ed-t" href="${e0.h}">${esc(e0.t)}</a><a class="xm-ed-l" href="${e0.h}">${esc(e0.cta)}<span class="cv-ic" style="--i:var(--ic-arrow--right);--s:16px" aria-hidden="true"></span></a></div>
        </div>`
      : `<a class="xm-ed" href="${e0.h}">
          <span class="xm-ed-img">${img(e0)}</span>
          <strong class="xm-ed-t">${esc(e0.t)}</strong>
          <span class="xm-ed-d">${MENU[state.c].preview ? esc(e0.d) : ''}</span>
          <span class="xm-ed-l">${esc(e0.cta)}<span class="cv-ic" style="--i:var(--ic-arrow--right);--s:16px" aria-hidden="true"></span></span>
        </a>`);
    const ed = l3.querySelector('.xm-ed');
    ed.classList.remove('is-new'); void ed.offsetWidth; ed.classList.add('is-new');
    if (varios) {
      pintar(false);
      const fan = l3.querySelector('.xm-fan');
      requestAnimationFrame(() => requestAnimationFrame(() => fan.classList.add('is-in')));
    }
  };

  l3.addEventListener('click', (e) => {
    const n = destaques().length;
    const seta = e.target.closest('.xm-arr');
    if (seta) { state.ed = (state.ed + Number(seta.dataset.passo) + n) % n; return pintar(true); }
    const card = e.target.closest('.xm-fc');
    if (card && !card.classList.contains('is-active')) {
      e.preventDefault();
      e.stopPropagation();
      state.ed = Number(card.dataset.i);
      pintar(true);
    }
  }, true);
  l3.addEventListener('keydown', (e) => {
    const n = destaques().length;
    if (n < 2 || !e.target.closest('.xm-fan')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      state.ed = (state.ed + (e.key === 'ArrowRight' ? 1 : -1) + n) % n;
      pintar(true);
      l3.querySelector('.xm-fc.is-active')?.focus();
    }
  });

  /* ---------- área central: grupos e destinos ---------- */
  const linkItem = (it, p) => p
    ? `<a class="xm-i is-tile${p === state.p.join('-') ? ' is-on' : ''}" href="${it[2]}" data-p="${p}"><span class="xm-tile"><span class="cv-ic" style="--i:var(--ic-${it[3]});--s:20px" aria-hidden="true"></span></span><span class="xm-i-tx"><b>${esc(it[0])}</b></span></a>`
    : `<a class="xm-i" href="${it[2]}"><span class="xm-i-tx"><b>${esc(it[0])}</b>${it[1] ? `<span>${esc(it[1])}</span>` : ''}</span></a>`;

  const montarCentro = () => {
    const m = MENU[state.c];
    const b = corpo();
    cEl.classList.toggle('is-platform', m.layout === 'platform');
    const abas = m.tabs ? `<div class="xm-tabs" role="tablist" aria-label="${esc(m.t)}">${m.tabs.map((t, i) =>
      `<button type="button" role="tab" id="xm-st-${i}" aria-selected="${i === state.tab}" tabindex="${i === state.tab ? 0 : -1}">${esc(t.t)}</button>`).join('')}</div>` : '';
    const dest = b.feature ? `<a class="xm-feat" href="${b.feature[2]}"><span><b>${esc(b.feature[0])}</b><span>${esc(b.feature[1])}</span></span><span class="cv-ic" style="--i:var(--ic-arrow--right);--s:18px" aria-hidden="true"></span></a>` : '';
    const grupos = b.groups.map((g, gi) => `<section class="xm-g"${g.t ? ` aria-label="${esc(g.t)}"` : ''}>${g.t ? `<h3 class="xm-g-t">${esc(g.t)}</h3>` : ''}${g.i.map((it, ii) => linkItem(it, m.preview ? `${gi}-${ii}` : '')).join('')}</section>`).join('');
    cEl.innerHTML = `<h2 class="xm-c-t">${esc(m.t)}</h2>${abas}${dest}<div class="xm-gs${b.groups.length > 1 ? ' is-multi' : ''}${m.preview ? ' is-tiles' : ''}">${grupos}</div>`;
    cEl.classList.remove('is-new'); void cEl.offsetWidth; cEl.classList.add('is-new');
  };

  let esperaPrevia = null;
  const previa = (a) => {
    const p = a.dataset.p.split('-').map(Number);
    if (p[0] === state.p[0] && p[1] === state.p[1]) return;
    state.p = p;
    cEl.querySelectorAll('.xm-i.is-on').forEach((x) => x.classList.remove('is-on'));
    a.classList.add('is-on');
    const e = destaques()[0];
    const ed = l3.querySelector('.xm-ed');
    if (!ed) return;
    ed.href = e.h;
    const im = ed.querySelector('img');
    im.src = `assets/${e.img}`;
    im.style.objectPosition = e.pos || '';
    ed.querySelector('.xm-ed-t').textContent = e.t;
    ed.querySelector('.xm-ed-d').textContent = e.d;
    ed.classList.remove('is-new'); void ed.offsetWidth; ed.classList.add('is-new');
  };
  cEl.addEventListener('mouseover', (e) => {
    const a = e.target.closest('.xm-i[data-p]');
    if (!a) return;
    clearTimeout(esperaPrevia);
    esperaPrevia = setTimeout(() => previa(a), 70);
  });
  cEl.addEventListener('mouseleave', () => clearTimeout(esperaPrevia));
  cEl.addEventListener('focusin', (e) => { const a = e.target.closest('.xm-i[data-p]'); if (a) previa(a); });

  cEl.addEventListener('click', (e) => {
    const t = e.target.closest('.xm-tabs [role="tab"]');
    if (!t) return;
    const i = [...t.parentElement.children].indexOf(t);
    if (i === state.tab) return;
    state.tab = i;
    montarCentro();
    montarDestaque();
    cEl.querySelector('.xm-tabs [aria-selected="true"]')?.focus();
  });
  cEl.addEventListener('keydown', (e) => {
    const t = e.target.closest('.xm-tabs [role="tab"]');
    if (!t || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    const abas = [...t.parentElement.children];
    let i = abas.indexOf(t);
    i = e.key === 'Home' ? 0 : e.key === 'End' ? abas.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + abas.length) % abas.length;
    e.preventDefault();
    abas[i].click();
  });

  /* ---------- primeiro nível ---------- */
  const marcar = () => {
    [...l1.children].forEach((b, k) => {
      const on = k === state.c;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    l2.setAttribute('aria-labelledby', `xm-t-${state.c}`);
  };

  l1.innerHTML = MENU.map((m, i) => `<button type="button" role="tab" id="xm-t-${i}" aria-controls="xm-l2" aria-selected="false" tabindex="-1"><span>${esc(m.t)}</span>${chev}</button>`).join('');

  const escolher = (i, { abrir = false } = {}) => {
    if (i !== state.c) {
      state.c = i;
      state.tab = 0;
      state.p = [0, 0];
      marcar();
      montarCentro();
      montarDestaque();
    }
    if (abrir && !DESKTOP.matches) {
      elIn.dataset.view = '2';
      l2.querySelector('.xm-back').focus();
    }
  };

  /* Passar o cursor na diagonal rumo à coluna seguinte não troca o item (safe triangle);
     fora desse caminho a troca é imediata. Clique, foco e teclado trocam sempre. */
  (() => {
    const pontos = [];
    let espera = null;
    const rumoAoLado = () => {
      const p = pontos[pontos.length - 1], q = pontos[0];
      if (!p || !q || p === q) return false;
      const r = l1.getBoundingClientRect();
      const cima = { x: r.right + 40, y: r.top - 80 }, baixo = { x: r.right + 40, y: r.bottom + 80 };
      const incl = (a, b) => (b.y - a.y) / (b.x - a.x);
      return incl(p, cima) < incl(q, cima) && incl(p, baixo) > incl(q, baixo);
    };
    l1.addEventListener('mousemove', (e) => { pontos.push({ x: e.clientX, y: e.clientY }); if (pontos.length > 3) pontos.shift(); });
    l1.addEventListener('mouseover', (e) => {
      if (!DESKTOP.matches || !matchMedia('(hover:hover)').matches) return;
      const b = e.target.closest('[role="tab"]');
      if (!b) return;
      const i = [...l1.children].indexOf(b);
      clearTimeout(espera);
      if (rumoAoLado()) espera = setTimeout(() => escolher(i), 300);
      else escolher(i);
    });
    l1.addEventListener('mouseleave', () => clearTimeout(espera));
  })();

  l1.addEventListener('click', (e) => {
    const b = e.target.closest('[role="tab"]');
    if (b) escolher([...l1.children].indexOf(b), { abrir: true });
  });
  l1.addEventListener('keydown', (e) => {
    const itens = [...l1.children];
    const i = itens.indexOf(document.activeElement);
    if (i < 0) return;
    let j = null;
    if (e.key === 'ArrowDown') j = (i + 1) % itens.length;
    if (e.key === 'ArrowUp') j = (i - 1 + itens.length) % itens.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = itens.length - 1;
    if (j !== null) { e.preventDefault(); itens[j].focus(); escolher(j); }
    if (e.key === 'ArrowRight' && DESKTOP.matches) { e.preventDefault(); l2.querySelector('a, [role="tab"][tabindex="0"]')?.focus(); }
  });

  document.getElementById('xm-back').addEventListener('click', () => {
    elIn.dataset.view = '1';
    l1.querySelector('[aria-selected="true"]')?.focus();
  });
  /* Ao abrir, volta para Plataforma e para a lista de categorias. */
  const reiniciar = () => {
    elIn.dataset.view = '1';
    state.c = -1;
    escolher(0);
  };
  xm.addEventListener('xm:open', reiniciar);

  /* ---------- busca nos destinos do menu ---------- */
  const campo = document.getElementById('xm-q');
  const res = document.getElementById('xm-res');
  const info = document.getElementById('xm-res-info');
  const toggle = document.getElementById('xm-toggle');
  const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const INDICE = [];
  const indexar = (it, onde) => { if (!INDICE.some((x) => x.t === it[0] && x.h === it[2])) INDICE.push({ t: it[0], d: it[1], h: it[2], onde, chave: semAcento(`${it[0]} ${it[1]} ${onde}`) }); };
  MENU.forEach((m) => {
    const blocos = m.tabs ? m.tabs : [m];
    blocos.forEach((b) => {
      if (b.feature) indexar(b.feature, m.t);
      b.groups.forEach((g) => g.i.forEach((it) => indexar(it, m.t)));
    });
  });
  indexar(['Planos', 'Gold, Platinum e Black.', 'planos.html'], 'Planos');

  /* Busca: campo amplo com o cursor ativo, sugestões discretas e, abaixo,
     duas colunas menores: acessos rápidos e um único destaque. Digitar troca tudo pelos resultados. */
  const sug = document.getElementById('xm-sug');
  const vit = document.getElementById('xm-vit');
  const corpoBusca = document.getElementById('xm-find-body');
  const achar = (t) => INDICE.find((x) => x.t === t);
  const elo = (x, rotulo) => `<a href="${x.h}">${esc(rotulo || x.t)}</a>`;

  document.getElementById('xm-trend').innerHTML = '<span>Sugestões</span>' +
    [['Planos'], ['Loja WhatsApp'], ['Aplicativo próprio', 'Aplicativo'], ['E-commerce B2B', 'B2B']]
      .map(([t, r]) => [achar(t), r]).filter(([x]) => x).map(([x, r]) => elo(x, r)).join('');

  sug.innerHTML = '<h3>Acessos rápidos</h3>' +
    [['Conheça a plataforma', 'Plataforma'], ['Conheça nossos clientes', 'Clientes'], ['Migração de plataforma', 'Migração'], ['Fale conosco']]
      .map(([t, r]) => [achar(t), r]).filter(([x]) => x).map(([x, r]) => elo(x, r)).join('');

  /* Destaque único: troque aqui para divulgar uma ferramenta nova. */
  const NOVA = { t: 'Loja WhatsApp', d: 'Sua loja dentro do WhatsApp.', h: 'whatsapp.html', img: 'amaara.webp', pos: 'top' };
  vit.innerHTML = `<h3>Novidade</h3><a class="xm-vt" href="${NOVA.h}">
      <span class="xm-vt-img"><img src="assets/${NOVA.img}" alt=""${NOVA.pos ? ` style="object-position:${NOVA.pos}"` : ''} loading="lazy"></span>
      <b>${esc(NOVA.t)}</b><span>${esc(NOVA.d)}</span></a>`;

  const buscar = () => {
    const q = semAcento(campo.value.trim());
    corpoBusca.hidden = !!q;
    if (!q) { res.innerHTML = ''; info.textContent = ''; return; }
    const achados = INDICE.filter((x) => q.split(/\s+/).every((p) => x.chave.includes(p)));
    info.textContent = achados.length
      ? `${achados.length} ${achados.length === 1 ? 'resultado' : 'resultados'} para “${campo.value.trim()}”`
      : `Nada encontrado para “${campo.value.trim()}”. Tente outro termo ou fale com um especialista.`;
    res.innerHTML = achados.map((x) => `<a href="${x.h}"><b>${esc(x.t)}</b><span>${esc(x.onde)}${x.d ? ' · ' + esc(x.d) : ''}</span></a>`).join('');
  };

  const sairDaBusca = () => {
    if (xm.classList.contains('is-search')) xm.classList.remove('is-search');
    if (campo.value) campo.value = '';
    if (res.innerHTML) res.innerHTML = '';
    if (info.textContent) info.textContent = '';
    if (corpoBusca.hidden) corpoBusca.hidden = false;
    document.getElementById('xm-search').tabIndex = 0;
  };

  document.getElementById('xm-search').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!xm.classList.contains('is-open')) toggle.click();
    xm.classList.add('is-search');
    e.currentTarget.tabIndex = -1; /* a lupa some nesta tela: a função passa ao campo */
    buscar();
    setTimeout(() => campo.focus(), 60);
  });
  campo.addEventListener('input', buscar);
  document.getElementById('xm-form').addEventListener('submit', (e) => { e.preventDefault(); res.querySelector('a')?.focus(); });
  toggle.addEventListener('click', sairDaBusca);
  new MutationObserver(() => { if (!xm.classList.contains('is-open') && xm.classList.contains('is-search')) sairDaBusca(); }).observe(xm, { attributes: true, attributeFilter: ['class'] });

  MENU.filter((x) => x.preview).forEach((x) => x.groups.forEach((g) => g.i.forEach((it) => { new Image().src = `assets/${it[4]}`; })));

  escolher(0);
})();

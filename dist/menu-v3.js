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
      feature: ['Conheça a plataforma', 'Da vitrine à expedição, em um só lugar.', '#plataforma'],
      groups: [
        { t: 'Experiência de compra', i: [
          ['Loja virtual', 'Vitrine rápida com o layout da marca', C + 'store-framework/'],
          ['Aplicativo próprio', 'Seu app nas lojas de aplicativos', C + 'aplicativo/'],
          ['Personalização da loja', '', '#plataforma'],
          ['Busca e navegação', 'Resultados relevantes na busca', C + 'intelligent-search/'],
        ] },
        { t: 'Canais e operação', i: [
          ['Loja WhatsApp', 'Sua loja no navegador do WhatsApp', '#novidades'],
          ['Omnichannel', 'Loja física, online e app juntos', C + 'omnichannel/'],
          ['Gestão de pedidos e expedição', '', '#plataforma'],
        ] },
        { t: 'Extensibilidade', i: [
          ['Integrações e APIs', 'Conecte a plataforma à operação', C + 'developer-portal/'],
          ['Datastore', 'Dados, gatilhos e execuções', '#novidades'],
          ['Personalização com IA — MCP', 'Conecte uma IA ao front da loja', '#novidades'],
        ] },
      ],
      ed: [
        { t: 'Aplicativo próprio', d: 'A loja da sua marca na App Store e no Google Play, publicada em seu nome.', h: C + 'aplicativo/', img: 'lojinha-editorial-v2.webp', cta: 'Conhecer o aplicativo' },
        { t: 'Sua loja dentro do WhatsApp.', d: 'Uma versão simplificada do e-commerce, aberta no navegador interno do aplicativo.', h: '#novidades', img: 'amaara.webp', pos: 'top', cta: 'Conhecer a Loja WhatsApp' },
      ],
    },
    {
      t: 'Soluções',
      tabs: [
        {
          t: 'Por modelo de negócio',
          groups: [{ i: [
            ['E-commerce B2C', 'Loja personalizada que converte mais.', C + 'b2c/'],
            ['E-commerce B2B', 'Tabela de preço, catálogo exclusivo e pedido mínimo.', C + 'b2b/'],
            ['Redes e multilojas', 'Loja física e digital operando como um negócio só.', C + 'omnichannel/'],
            ['Marketplace próprio', 'Gestão de sellers, comissão e catálogo em um só painel.', C + 'marketplace/'],
          ] }],
          ed: [{ t: 'Redes e multilojas', d: 'Loja física, e-commerce e app operando como um negócio só.', h: C + 'omnichannel/', img: 'filiais-editorial-v1.webp', cta: 'Conhecer o omnichannel' }],
        },
        {
          t: 'Por segmento',
          groups: [{ i: [
            ['Farmácias', 'Busca por princípio ativo, receita digital e retirada em loja.', C + 'farmacia/'],
            ['Petshops', 'Recompra facilitada e recomendação por porte e espécie.', C + 'petshop/'],
            ['Moda e vestuário', 'Grade de tamanho, cor e coleção sem complicação.', C + 'moda/'],
            ['Cosméticos e beleza', 'Vitrine visual e conteúdo que vende tanto quanto o produto.', C + 'cosmeticos/'],
            ['Supermercados', '', C + 'supermercados/'],
          ] }],
          ed: [{ t: 'Farmácias', d: 'Busca por princípio ativo, receita digital e retirada em loja.', h: C + 'farmacia/', img: 'pharmacy-editorial.jpg', cta: 'Ver a solução para farmácias' }],
        },
      ],
    },
    {
      t: 'Do layout ao go-live',
      groups: [{ i: [
        ['Como funciona', 'A entrega do projeto, do primeiro layout à loja no ar.', '#implantacao'],
        ['Layout personalizado', 'Criação da experiência da marca.', '#etapa-layout'],
        ['Migração de plataforma', 'Planejamento da mudança.', C + '#migracao'],
        ['Integrações e implantação', 'Preparação da operação.', '#etapa-operacao'],
        ['Go-live e acompanhamento', 'Lançamento e próximos passos.', '#etapa-golive'],
      ] }],
      ed: [{ t: 'Sua loja, do projeto à operação.', d: 'Conheça a entrega da Convertize, do layout ao go-live.', h: '#contato', img: 'casa-affonso.webp', pos: 'top', cta: 'Conversar sobre meu projeto' }],
    },
    {
      t: 'Clientes',
      groups: [{ i: [
        ['Conheça nossos clientes', 'As marcas que já estão no ar, por departamento.', C + 'clientes/'],
        ['Projeto publicado', 'Uma loja no ar, do layout às integrações.', '#caso'],
      ] }],
      ed: [{ t: 'Farma Ponte', d: 'Loja publicada com a Convertize.', h: C + 'clientes/', img: 'farmaponte.webp', pos: 'top', cta: 'Conhecer os clientes' }],
    },
    {
      t: 'Parceiros',
      groups: [{ i: [
        ['Encontre um parceiro', 'Descubra o parceiro ideal para sua operação.', C + 'encontre-parceiro/'],
        ['Seja um parceiro', 'Entre para o ecossistema e escale suas soluções.', C + 'seja-parceiro/'],
        ['Desenvolvedores e documentação', 'Portal para integrar com a plataforma.', C + 'developer-portal/'],
      ] }],
      ed: [{ t: 'Seja um parceiro', d: 'Entre para o ecossistema e escale suas soluções.', h: C + 'seja-parceiro/', img: 'ia-operacao-editorial-v1.webp', cta: 'Quero ser parceiro' }],
    },
    {
      t: 'Empresa',
      groups: [{ i: [
        ['Sobre a Convertize', 'Prontos para o futuro do comércio.', C + 'empresa/'],
        ['Novidades da plataforma', 'O que chegou de novo para a sua loja.', '#novidades'],
        ['Fale conosco', 'Conte sobre a sua operação.', '#contato'],
      ] }],
      ed: [{ t: 'Prontos para o futuro do comércio.', d: 'Conheça a Convertize.', h: C + 'empresa/', img: 'footer-landscape.webp', cta: 'Sobre a Convertize' }],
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
  const state = { c: -1, tab: 0, ed: 0 };
  const corpo = () => { const m = MENU[state.c]; return m.tabs ? m.tabs[state.tab] : m; };

  /* ---------- destaque editorial ---------- */
  const pintar = (trocou) => {
    const lista = corpo().ed;
    const cards = [...l3.querySelectorAll('.xm-card')];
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
    const e = lista[state.ed];
    const copy = l3.querySelector('.xm-copy');
    copy.innerHTML = `<h2>${esc(e.t)}</h2><p>${esc(e.d)}</p><a class="cv-btn white sm" href="${e.h}">${esc(e.cta)}</a>`;
    if (trocou) { copy.classList.remove('is-new'); void copy.offsetWidth; copy.classList.add('is-new'); }
    const conta = l3.querySelector('.xm-conta');
    if (conta) conta.textContent = `${state.ed + 1} / ${n}`;
  };

  const montarDestaque = () => {
    const lista = corpo().ed;
    const varios = lista.length > 1;
    state.ed = 0;
    l3.innerHTML = `<div class="xm-l3-head"><span>Em destaque</span>${varios ? '<span class="xm-conta" aria-live="polite"></span>' : ''}</div>
      <div class="xm-art">
        <div class="xm-stage${varios ? '' : ' is-solo'}" role="group" aria-label="Em destaque">
          ${lista.map((e, i) => `<a class="xm-card" href="${e.h}" data-i="${i}" tabindex="${i ? -1 : 0}" aria-label="${esc(e.t)}" style="--d:0;--a:0${e.pos ? ';--pos:' + e.pos : ''}"><img src="assets/${e.img}" alt="" loading="lazy"></a>`).join('')}
        </div>
        ${varios ? `<button class="xm-arr l" type="button" data-passo="-1" aria-label="Destaque anterior"><span class="cv-ic" style="--i:var(--ic-chevron--left);--s:16px" aria-hidden="true"></span></button>
        <button class="xm-arr r" type="button" data-passo="1" aria-label="Próximo destaque"><span class="cv-ic" style="--i:var(--ic-chevron--right);--s:16px" aria-hidden="true"></span></button>` : ''}
      </div>
      <div class="xm-copy"></div>`;
    pintar(false);
    const stage = l3.querySelector('.xm-stage');
    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('is-in')));
  };

  l3.addEventListener('click', (e) => {
    const seta = e.target.closest('.xm-arr');
    if (seta) {
      const n = corpo().ed.length;
      state.ed = (state.ed + Number(seta.dataset.passo) + n) % n;
      return pintar(true);
    }
    const card = e.target.closest('.xm-card');
    if (card && !card.classList.contains('is-active')) {
      e.preventDefault();
      e.stopPropagation();
      state.ed = Number(card.dataset.i);
      pintar(true);
    }
  }, true);
  l3.addEventListener('keydown', (e) => {
    const n = corpo().ed.length;
    if (n < 2 || !e.target.closest('.xm-art')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      state.ed = (state.ed + (e.key === 'ArrowRight' ? 1 : -1) + n) % n;
      pintar(true);
      l3.querySelector('.xm-card.is-active')?.focus();
    }
  });

  /* ---------- área central: grupos e destinos ---------- */
  const linkItem = (it) => `<a class="xm-i" href="${it[2]}"><b>${esc(it[0])}</b>${it[1] ? `<span>${esc(it[1])}</span>` : ''}</a>`;

  const montarCentro = () => {
    const m = MENU[state.c];
    const b = corpo();
    const abas = m.tabs ? `<div class="xm-tabs" role="tablist" aria-label="${esc(m.t)}">${m.tabs.map((t, i) =>
      `<button type="button" role="tab" id="xm-st-${i}" aria-selected="${i === state.tab}" tabindex="${i === state.tab ? 0 : -1}">${esc(t.t)}</button>`).join('')}</div>` : '';
    const dest = b.feature ? `<a class="xm-feat" href="${b.feature[2]}"><span><b>${esc(b.feature[0])}</b><span>${esc(b.feature[1])}</span></span><span class="cv-ic" style="--i:var(--ic-arrow--right);--s:18px" aria-hidden="true"></span></a>` : '';
    const grupos = b.groups.map((g) => `<section class="xm-g"${g.t ? ` aria-label="${esc(g.t)}"` : ''}>${g.t ? `<h3 class="xm-g-t">${esc(g.t)}</h3>` : ''}${g.i.map(linkItem).join('')}</section>`).join('');
    cEl.innerHTML = `<h2 class="xm-c-t">${esc(m.t)}</h2>${abas}${dest}<div class="xm-gs${b.groups.length > 1 ? ' is-multi' : ''}">${grupos}</div>`;
    cEl.classList.remove('is-new'); void cEl.offsetWidth; cEl.classList.add('is-new');
  };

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
  indexar(['Planos', 'Gold, Platinum e Black.', C + 'planos/'], 'Planos');

  const buscar = () => {
    const q = semAcento(campo.value.trim());
    if (!q) { res.innerHTML = ''; info.textContent = 'Digite para buscar em soluções, segmentos e planos.'; return; }
    const achados = INDICE.filter((x) => q.split(/\s+/).every((p) => x.chave.includes(p)));
    info.textContent = achados.length
      ? `${achados.length} ${achados.length === 1 ? 'resultado' : 'resultados'}`
      : `Nada encontrado para “${campo.value.trim()}”. Tente outro termo ou fale com um especialista.`;
    res.innerHTML = achados.map((x) => `<a href="${x.h}"><small>${esc(x.onde)}</small><b>${esc(x.t)}</b>${x.d ? `<span>${esc(x.d)}</span>` : ''}</a>`).join('');
  };
  const sairDaBusca = () => {
    if (xm.classList.contains('is-search')) xm.classList.remove('is-search');
    if (campo.value) campo.value = '';
    if (res.innerHTML) res.innerHTML = '';
  };

  document.getElementById('xm-search').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!xm.classList.contains('is-open')) toggle.click();
    xm.classList.add('is-search');
    buscar();
    setTimeout(() => campo.focus(), 60);
  });
  campo.addEventListener('input', buscar);
  document.getElementById('xm-form').addEventListener('submit', (e) => { e.preventDefault(); res.querySelector('a')?.focus(); });
  toggle.addEventListener('click', sairDaBusca);
  new MutationObserver(() => { if (!xm.classList.contains('is-open') && xm.classList.contains('is-search')) sairDaBusca(); }).observe(xm, { attributes: true, attributeFilter: ['class'] });

  escolher(0);
})();

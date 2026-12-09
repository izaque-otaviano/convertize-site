'use strict';
/* Menu em três níveis: seção → subseção → leque de cards.
   Os itens e os destinos são os do menu do site da Convertize; entradas sem página publicada ficaram de fora. */
(() => {
  const C = 'https://convertize.com.br/';
  const IMG = 'assets/';
  const MENU = [
    { t: 'Produto', s: 'Segmento, necessidade e resultado.', g: [
      { t: 'Por Segmento', s: 'Farmácia, moda, petshop e beleza.', h: 'Soluções de e-commerce específicas por setor', d: 'Capacidades desenvolvidas para os desafios únicos do seu segmento.', tag: 'Segmento', c: [
        ['Farmácia', 'Busca por princípio ativo, receita digital e retirada em loja.', C + 'farmacia/', 'pharmacy-editorial.jpg'],
        ['Moda e Vestuário', 'Grade de tamanho, cor e coleção sem complicação.', C + 'moda/', 'moda.jpg'],
        ['Petshop', 'Recompra facilitada e recomendação por porte e espécie.', C + 'petshop/', 'pet.jpg'],
        ['Cosméticos e Beleza', 'Vitrine visual e conteúdo que vende tanto quanto o produto.', C + 'cosmeticos/', 'beleza.jpg'],
      ] },
      { t: 'Por Necessidade de Negócio', s: 'B2C, B2B, omnichannel e busca.', h: 'Soluções por necessidade de negócio', d: 'Encontre a capacidade certa pro desafio que você está resolvendo agora.', tag: 'Solução', c: [
        ['Comércio B2C', 'Loja personalizada que converte mais.', C + 'b2c/', 'lojinha-editorial-v2.webp'],
        ['Comércio B2B', 'Tabela de preço, catálogo exclusivo, pedido mínimo.', C + 'b2b/', '../expedicao.webp'],
        ['Omnichannel', 'Loja física, e-commerce e app como um negócio só.', C + 'omnichannel/', 'filiais-editorial-v1.webp'],
        ['Busca Inteligente', 'Resultados relevantes que reduzem a busca por zero resultado.', C + 'intelligent-search/', 'busca-editorial-v2.webp'],
        ['Performance de Loja', 'Storefront rápido, flexível e pronto pra escalar.', C + 'store-framework/', 'ia-operacao-editorial-v1.webp'],
      ] },
      { t: 'Por Resultado', s: 'Comece pelo problema a resolver.', h: 'Soluções por resultado', d: 'Parta do problema que você quer resolver, não da funcionalidade.', tag: 'Resultado', c: [
        ['Aumentar conversão', 'Busca e recomendação que transformam navegação em venda.', C + 'intelligent-search/', 'busca-campanha-v3.webp'],
        ['Unificar canais de venda', 'Estoque, preço e pedido sincronizados entre loja física e digital.', C + 'omnichannel/', 'filiais-editorial-v1.webp'],
        ['Expandir catálogo sem estoque', 'Sellers parceiros ampliam seu mix sem capital imobilizado.', C + 'marketplace/', 'mercado.jpg'],
        ['Acelerar performance da loja', 'Páginas mais rápidas, menos abandono por lentidão.', C + 'store-framework/', 'img/09-gelo-profundo-768.jpg'],
        ['Reduzir erros operacionais', 'Auditoria completa de cada transação e mudança no catálogo.', C + 'convertize-log/', 'ia-operacao-editorial-v1.webp'],
        ['Escalar vendas B2B', 'Tabela de preço e crédito por cliente, sem planilha.', C + 'b2b/', '../expedicao.webp'],
      ] },
      { t: 'Tipo de Organização', s: 'Do varejo em crescimento à grande rede.', h: 'Soluções por tipo de organização', d: 'O mesmo motor de commerce, moldado pro seu porte e modelo de negócio.', tag: 'Organização', c: [
        ['Pequenas e Médias Empresas', 'Plano sob medida pra crescer sem complexidade desnecessária.', C + 'planos/', 'lojinha-editorial-v2.webp'],
        ['Grandes Redes de Varejo', 'Loja física e digital operando como um negócio só.', C + 'omnichannel/', 'mercado.jpg'],
        ['Marketplaces e Multimarcas', 'Gestão de sellers, comissão e catálogo em um só painel.', C + 'marketplace/', 'casa.jpg'],
        ['Distribuidoras e Atacado', 'Pedido mínimo, tabela exclusiva e crédito por cliente.', C + 'b2b/', '../expedicao.webp'],
        ['Farmácias e Saúde', 'Conformidade regulatória e retirada em loja nativas.', C + 'farmacia/', 'pharmacy-editorial.jpg'],
        ['Marcas que vendem direto ao consumidor', 'Loja personalizada pra construir relação direta com o cliente.', C + 'b2c/', 'beleza.jpg'],
      ] },
    ] },
    { t: 'Aplicativo', s: 'A loja da sua marca na App Store.', g: [
      { t: 'App da sua loja', s: 'Publicado em seu nome, sem programar.', h: 'O aplicativo da sua loja', d: 'Sua marca na App Store e no Google Play, publicada em seu nome.', tag: 'Aplicativo', c: [
        ['App próprio para sua loja', 'A gente desenvolve o app da sua loja, com a sua marca, publicado em seu nome.', C + 'aplicativo/', 'lojinha-editorial-v2.webp'],
        ['Diferenciais do app', 'Ofertas exclusivas de app, notificação de promoção e checkout em 1 toque.', C + 'aplicativo/#recursos', 'busca-editorial-v2.webp'],
        ['Como funciona', 'Sua marca vira app e vai pra App Store e Google Play sem você programar nada.', C + 'aplicativo/#como-funciona', 'img/03-europa-gelo-768.jpg'],
      ] },
    ] },
    { t: 'Clientes', s: 'Marcas que já estão no ar.', g: [
      { t: 'Lojas no ar', s: 'Vitrines publicadas na plataforma.', h: 'Conheça nossos clientes', d: 'As marcas que já estão no ar com a Convertize, por departamento.', tag: 'Cliente', c: [
        ['Farma Ponte', 'Farmácia com a loja publicada na Convertize.', C + 'clientes/', 'farmaponte.webp', 'top'],
        ['Casa Affonso', 'Casa e decoração com a loja publicada na Convertize.', C + 'clientes/', 'casa-affonso.webp', 'top'],
        ['Amaara', 'Beleza com a loja publicada na Convertize.', C + 'clientes/', 'amaara.webp', 'top'],
      ] },
    ] },
    { t: 'Parceiros', s: 'Quem implanta, integra e faz crescer.', g: [
      { t: 'Programa de parceiros', s: 'Entre ou encontre um parceiro.', h: 'Parceiros da Convertize', d: 'Um ecossistema para implantar, integrar e fazer a operação crescer.', tag: 'Parceria', c: [
        ['Seja um parceiro', 'Entre para o ecossistema e escale suas soluções.', C + 'seja-parceiro/', 'img/05-saturno-atmosfera-768.jpg'],
        ['Encontre um parceiro', 'Descubra o parceiro ideal para sua operação.', C + 'encontre-parceiro/', 'img/06-mercurio-horizonte-768.jpg'],
      ] },
      { t: 'Aplicativo', s: 'App mobile com CRM inteligente.', h: 'Parceiro de aplicativo', d: 'App mobile nativo com CRM inteligente pra aumentar venda e retenção da sua loja.', tag: 'Parceiro', c: [
        ['Ecommerce App', 'Push notification, checkout em 2 toques e assinatura recorrente.', C + 'aplicativo/', 'lojinha-editorial-v2.webp'],
      ] },
      { t: 'Agência de Marketing', s: 'Mídia paga, SEO, CRM e tracking.', h: 'Parceiro de agência de marketing', d: 'Mídia paga, SEO, CRM e tracking pra quem já vende e quer vender mais.', tag: 'Parceiro', c: [
        ['Etrio', 'Agência de performance especializada em e-commerce e farmácias.', C + 'parceiro-etrio/', 'img/02-marte-dunas-768.jpg'],
      ] },
    ] },
    { t: 'Empresa', s: 'Quem somos e para onde vamos.', g: [
      { t: 'Quem somos', s: 'Prontos para o futuro do comércio.', h: 'A Convertize', d: 'Prontos para o futuro do comércio.', tag: 'Empresa', c: [
        ['Quem somos', 'Plataforma de e-commerce e parceira de implantação, do layout à loja no ar.', C + 'empresa/', 'footer-landscape.webp'],
      ] },
    ] },
    { t: 'Planos', s: 'Gold, Platinum e Black.', g: [
      { t: 'Nossos planos', s: 'Três planos para o seu momento.', h: 'Nossos planos', d: 'Três planos para o momento da sua operação.', tag: 'Plano', c: [
        ['Gold', 'Para quem está começando no e-commerce.', C + 'planos/', 'img/04-venus-relevo-768.jpg'],
        ['Platinum', 'Para lojas em crescimento que precisam de mais.', C + 'planos/', 'img/01-lua-cratera-768.jpg'],
        ['Black', 'Para operações robustas e alta performance.', C + 'planos/', 'img/10-basalto-noturno-768.jpg'],
      ] },
    ] },
    { t: 'Desenvolvedor', s: 'Documentação, MCP e Datastore.', g: [
      { t: 'Para desenvolver', s: 'Documentação, MCP e Datastore.', h: 'Recursos para desenvolvedores', d: 'Documentação e ferramentas para construir sobre a Convertize.', tag: 'Desenvolvedor', c: [
        ['Portal do desenvolvedor', 'Documentação e referência para integrar com a plataforma.', C + 'developer-portal/', 'img/07-marte-canhao-768.jpg'],
        ['MCP da Convertize', 'Conecte uma IA de sua escolha e altere o front da loja.', '#novidades', 'ia-operacao-editorial-v1.webp'],
        ['Datastore', 'Dados e gatilhos para a sua operação.', '#novidades', 'img/09-gelo-profundo-768.jpg'],
      ] },
    ] },
  ];

  const xm = document.getElementById('xm');
  const elIn = xm && xm.querySelector('.xm-in');
  const l1 = document.getElementById('xm-l1');
  const l2 = document.getElementById('xm-l2');
  const l3 = document.getElementById('xm-l3');
  if (!xm || !l1 || !l2 || !l3) return;

  const chev = '<span class="cv-ic" style="--i:var(--ic-chevron--right);--s:16px" aria-hidden="true"></span>';
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  let s1 = 0, s2 = 0, atual = 0;

  /* ---- terceiro nível: leque de cards no lugar da imagem ---- */
  const pintar = (trocou) => {
    const g = MENU[s1].g[s2];
    const cards = [...l3.querySelectorAll('.xm-card')];
    const n = cards.length;
    cards.forEach((el, i) => {
      let d = (i - atual + n) % n;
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
    const c = g.c[atual];
    const copy = l3.querySelector('.xm-copy');
    copy.innerHTML = `<h2>${esc(c[0])}</h2><p>${esc(c[1])}</p>
      <a class="cv-btn white sm" href="${c[2]}" aria-label="Conhecer ${esc(c[0])}">Conhecer</a>`;
    if (trocou) { copy.classList.remove('is-new'); void copy.offsetWidth; copy.classList.add('is-new'); }
    l3.querySelector('.xm-conta').textContent = `${atual + 1} / ${n}`;
  };

  const girar = (passo) => {
    const n = MENU[s1].g[s2].c.length;
    atual = (atual + passo + n) % n;
    pintar(true);
  };

  const montarCards = () => {
    const g = MENU[s1].g[s2];
    atual = 0;
    const varios = g.c.length > 1;
    l3.innerHTML = `<div class="xm-l3-head"><span>${esc(g.t)}</span><span class="xm-conta" aria-live="polite"></span></div>
      <div class="xm-art">
        <div class="xm-stage" role="group" aria-roledescription="carrossel" aria-label="${esc(g.h)}">
          ${g.c.map((c, i) => `<a class="xm-card" href="${c[2]}" data-i="${i}" aria-label="${esc(c[0])}" style="--d:0;--a:0${c[4] ? ';--pos:' + c[4] : ''}"><img src="${IMG + c[3]}" alt="" loading="lazy"></a>`).join('')}
        </div>
        <button class="xm-arr l" type="button" data-passo="-1" aria-label="Anterior"${varios ? '' : ' hidden'}><span class="cv-ic" style="--i:var(--ic-chevron--left);--s:16px" aria-hidden="true"></span></button>
        <button class="xm-arr r" type="button" data-passo="1" aria-label="Próximo"${varios ? '' : ' hidden'}><span class="cv-ic" style="--i:var(--ic-chevron--right);--s:16px" aria-hidden="true"></span></button>
      </div>
      <div class="xm-copy"></div>`;
    pintar(false);
    const stage = l3.querySelector('.xm-stage');
    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('is-in')));
  };

  l3.addEventListener('click', (e) => {
    const seta = e.target.closest('.xm-arr');
    if (seta) return girar(Number(seta.dataset.passo));
    const card = e.target.closest('.xm-card');
    if (card && !card.classList.contains('is-active')) {
      e.preventDefault();
      e.stopPropagation();
      atual = Number(card.dataset.i);
      pintar(true);
    }
  }, true);
  l3.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { girar(1); l3.querySelector('.xm-card.is-active')?.focus(); }
    if (e.key === 'ArrowLeft') { girar(-1); l3.querySelector('.xm-card.is-active')?.focus(); }
  });

  /* ---- primeiro e segundo níveis ---- */
  const marcar = (lista, i) => [...lista.children].forEach((b, k) => {
    if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });

  const item = (t, d) => `<button type="button"><span class="xm-txt"><span class="xm-t">${esc(t)}</span></span>${chev}</button>`;

  const montarL2 = () => {
    l2.innerHTML = MENU[s1].g.map((g) => item(g.t, g.s)).join('');
    document.getElementById('xm-l2-label').textContent = MENU[s1].t;
    document.getElementById('xm-back-t').textContent = MENU[s1].t;
    marcar(l2, s2);
    montarCards();
  };

  const escolher1 = (i) => { if (i === s1 && l2.children.length) return; s1 = i; s2 = 0; marcar(l1, s1); montarL2(); };
  const escolher2 = (i) => { if (i === s2) return; s2 = i; marcar(l2, s2); montarCards(); };

  l1.innerHTML = MENU.map((m) => item(m.t, m.s)).join('');

  /* Passar o cursor na diagonal rumo à coluna seguinte não troca o item (safe triangle);
     fora desse caminho a troca é imediata. */
  const mira = (lista, escolher) => {
    const pontos = [];
    let espera = null;
    const rumoAoLado = () => {
      const p = pontos[pontos.length - 1], q = pontos[0];
      if (!p || !q || p === q) return false;
      const r = lista.getBoundingClientRect();
      const cima = { x: r.right + 40, y: r.top - 80 }, baixo = { x: r.right + 40, y: r.bottom + 80 };
      const incl = (a, b) => (b.y - a.y) / (b.x - a.x);
      return incl(p, cima) < incl(q, cima) && incl(p, baixo) > incl(q, baixo);
    };
    lista.addEventListener('mousemove', (e) => { pontos.push({ x: e.clientX, y: e.clientY }); if (pontos.length > 3) pontos.shift(); });
    lista.addEventListener('mouseover', (e) => {
      if (!matchMedia('(min-width:992px) and (hover:hover)').matches) return;
      const b = e.target.closest('button');
      if (!b) return;
      const i = [...lista.children].indexOf(b);
      clearTimeout(espera);
      if (rumoAoLado()) espera = setTimeout(() => escolher(i), 300);
      else escolher(i);
    });
    lista.addEventListener('mouseleave', () => clearTimeout(espera));
    lista.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      clearTimeout(espera);
      escolher([...lista.children].indexOf(b));
      if (lista === l1) elIn.dataset.view = '2';
    });
    lista.addEventListener('focusin', (e) => {
      const b = e.target.closest('button');
      if (b && matchMedia('(min-width:992px)').matches) escolher([...lista.children].indexOf(b));
    });
    lista.addEventListener('keydown', (e) => {
      const itens = [...lista.children], i = itens.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowDown') { itens[(i + 1) % itens.length].focus(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { itens[(i - 1 + itens.length) % itens.length].focus(); e.preventDefault(); }
      if (e.key === 'ArrowRight') { (lista === l1 ? l2.querySelector('[aria-current]') : l3.querySelector('.xm-card.is-active'))?.focus(); e.preventDefault(); }
      if (e.key === 'ArrowLeft' && lista === l2) { l1.querySelector('[aria-current]')?.focus(); e.preventDefault(); }
    });
  };
  mira(l1, escolher1);
  mira(l2, escolher2);

  document.getElementById('xm-back').addEventListener('click', () => { elIn.dataset.view = '1'; l1.querySelector('[aria-current]')?.focus(); });
  document.getElementById('xm-toggle').addEventListener('click', () => { elIn.dataset.view = '1'; });

  /* ---- busca nos itens do menu ---- */
  const campo = document.getElementById('xm-q');
  const res = document.getElementById('xm-res');
  const info = document.getElementById('xm-res-info');
  const toggle = document.getElementById('xm-toggle');
  const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const INDICE = [];
  MENU.forEach((m) => m.g.forEach((g) => g.c.forEach((c) => {
    if (!INDICE.some((x) => x.t === c[0] && x.h === c[2])) INDICE.push({ t: c[0], d: c[1], h: c[2], onde: m.t, chave: semAcento(c[0] + ' ' + c[1] + ' ' + g.t + ' ' + m.t) });
  })));

  const buscar = () => {
    const q = semAcento(campo.value.trim());
    if (!q) { res.innerHTML = ''; info.textContent = 'Digite para buscar em soluções, segmentos e planos.'; return; }
    const achados = INDICE.filter((x) => q.split(/\s+/).every((p) => x.chave.includes(p)));
    info.textContent = achados.length
      ? `${achados.length} ${achados.length === 1 ? 'resultado' : 'resultados'}`
      : `Nada encontrado para “${campo.value.trim()}”. Tente outro termo ou fale com um especialista.`;
    res.innerHTML = achados.map((x) => `<a href="${x.h}"><small>${esc(x.onde)}</small><b>${esc(x.t)}</b><span>${esc(x.d)}</span></a>`).join('');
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

  marcar(l1, 0);
  montarL2();
})();

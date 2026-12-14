/* Demonstração do console: estado compartilhado, moldura e navegação.
   Cada tela se registra em ConsoleDemo.telas com { titulo, pinta(el), acao }.
   Só a Visão geral vem com a página; as outras carregam quando o visitante
   se aproxima ou toca na aba. */
(() => {
  const C = window.ConsoleDemo;
  const raiz = document.querySelector('.cd');
  if (!C || !raiz) return;
  const { D } = C;
  const V = new URL(document.currentScript.src).search;
  const base = document.currentScript.src.replace(/[^/]*$/, '');

  /* ---------- utilitários ---------- */
  C.reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nf = new Intl.NumberFormat('pt-BR');
  C.num = (v) => nf.format(v);
  C.rs = (v) => 'R$ ' + nf.format(v);
  C.rs2 = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  C.soma = (l) => l.reduce((a, b) => a + b, 0);
  C.produto = (id) => D.produtos.find((p) => p.id === id);
  C.linhas = (itens) => Object.entries(itens).filter(([, q]) => q > 0).map(([id, q]) => ({ ...C.produto(id), q, sub: C.produto(id).preco * q }));
  C.subtotal = (itens) => C.soma(C.linhas(itens).map((l) => l.sub));
  C.total = (itens) => C.subtotal(itens) + D.FRETE;
  C.qtd = (itens) => C.soma(Object.values(itens));

  const I = {
    casa: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    zap: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
    caixa: '<path d="M6 8h12l1 13H5z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    loja: '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/><rect x="15" y="14" width="6" height="7" rx="1.5"/>',
    seta: '<path d="m9 6 6 6-6 6"/>', cima: '<path d="m6 15 6-6 6 6"/>', baixo: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', mais: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>',
    semfoto: '<path d="m3 3 18 18M21 15.5V5a2 2 0 0 0-2-2H8.5M3 8v11a2 2 0 0 0 2 2h11"/><path d="m3 17 5-5 8 8"/>',
    volta: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/>',
    globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    imagem: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 5-5 4 4 3-3 6 5"/><circle cx="15.5" cy="8.5" r="1.2"/>',
    selo: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.5 2.5 4.7-5"/>',
    grade: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
    formas: '<path d="m12 3 4.5 7h-9z"/><circle cx="7" cy="17" r="3.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    pc: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>', cel: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    olho: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
    olhoX: '<path d="m4 4 16 16M9.5 5.8A10 10 0 0 1 12 5.5c6.5 0 10 6.5 10 6.5a17 17 0 0 1-3 3.7M6.5 7.5A16 16 0 0 0 2 12s3.5 6.5 10 6.5c1.7 0 3.2-.4 4.5-1.1"/>',
    caminhao: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7"/><circle cx="7.5" cy="18" r="1.7"/><circle cx="17.5" cy="18" r="1.7"/>',
    troca: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>', cadeado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  };
  C.ic = (n) => `<svg class="cd-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  // troca o HTML sem perder o foco: controles levam data-f com uma chave estável
  C.pinta = (el, html) => {
    const f = el.contains(document.activeElement) && document.activeElement.dataset.f;
    const rolagens = Array.from(el.querySelectorAll('[data-rola]')).map((r) => [r.dataset.rola, r.scrollTop]);
    el.innerHTML = html;
    rolagens.forEach(([k, t]) => { const r = el.querySelector(`[data-rola="${k}"]`); if (r) r.scrollTop = t; });
    if (f) { const alvo = el.querySelector(`[data-f="${f}"]`); if (alvo && !alvo.disabled) alvo.focus({ preventScroll: true }); }
  };

  // em telas pequenas o resultado de uma ação pode ficar fora da vista
  C.mostra = (el, bloco = 'start') => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top >= 96 && r.top <= innerHeight - 220) return;
    el.scrollIntoView({ block: bloco, behavior: C.reduz ? 'auto' : 'smooth' });
  };

  /* ---------- estado ---------- */
  const inicial = () => ({
    tela: 'visao', periodo: 'hoje',
    conversa: 'ana',
    conversas: Object.fromEntries(D.conversas.map((c) => [c.id, { msgs: c.msgs.slice(), itens: {}, vista: 'fechado', pedido: null, novo: !!c.novo }])),
    pedidos: D.pedidos.slice(), filtro: 'todos',
    loja: { ordem: D.secoes.map((s) => s.id), ocultas: [], cor: D.cores[0].hex, modo: 'pc' },
  });
  let S = C.S = inicial();

  /* ---------- moldura ---------- */
  const palco = raiz.querySelector('.cd-tela');
  const titulo = raiz.querySelector('.cd-titulo');
  const aviso = raiz.querySelector('.cd-aviso');
  const abas = Array.from(raiz.querySelectorAll('[role="tab"]'));
  const gaveta = raiz.querySelector('.cd-gaveta');
  const corpo = raiz.querySelector('.cd-corpo');
  let volta = null; // chave do controle que abriu o painel
  const carregadas = {};
  const carrega = (nome) => carregadas[nome] || (carregadas[nome] = C.telas[nome] ? Promise.resolve() : new Promise((ok, erro) => {
    const s = document.createElement('script');
    s.src = base + nome + '.js' + V;
    s.onload = ok;
    s.onerror = () => { delete carregadas[nome]; erro(new Error(nome)); };
    document.head.append(s);
  }));

  C.anuncia = (t) => { aviso.textContent = ''; requestAnimationFrame(() => { aviso.textContent = t; }); };
  C.repinta = () => C.telas[S.tela].pinta(palco);

  C.vai = async (nome, depois) => {
    C.fecha(false);
    S.tela = nome;
    abas.forEach((b) => {
      const on = b.dataset.tela === nome;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    raiz.classList.toggle('ja-viu-zap', raiz.classList.contains('ja-viu-zap') || nome === 'whatsapp');
    palco.setAttribute('aria-labelledby', 'cd-aba-' + nome);
    try { await carrega(nome); } catch (e) {
      palco.innerHTML = '<p class="cd-vazio">Não foi possível abrir esta área. Recarregue a página para tentar de novo.</p>';
      return;
    }
    if (S.tela !== nome) return;
    titulo.textContent = C.telas[nome].titulo;
    palco.className = 'cd-tela cd-tela--' + nome;
    palco.scrollTop = 0;
    palco.innerHTML = '';
    C.repinta();
    if (!C.reduz) palco.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.22,1,.36,1)' });
    if (depois) depois();
  };

  abas.forEach((b, i) => {
    b.addEventListener('click', () => C.vai(b.dataset.tela));
    b.addEventListener('pointerenter', () => carrega(b.dataset.tela).catch(() => {}), { once: true });
    b.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      const alvo = d ? abas[(i + d + abas.length) % abas.length] : e.key === 'Home' ? abas[0] : e.key === 'End' ? abas[abas.length - 1] : null;
      if (!alvo) return;
      e.preventDefault();
      alvo.focus();
      C.vai(alvo.dataset.tela);
    });
  });

  // ações das telas: <button data-a="nome" data-v="valor">
  raiz.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (!b || !raiz.contains(b)) return;
    const { a, v } = b.dataset;
    if (!gaveta.contains(b)) volta = b.dataset.f;
    if (a === 'fechar') return C.fecha();
    if (a === 'ir') return C.vai(v, () => C.mostra(raiz));
    if (a === 'pedido') return C.vai('pedidos', () => { S.filtro = 'todos'; C.repinta(); C.telas.pedidos.acao.abrir(v); volta = 'ped-' + v; });
    if (a === 'conversa-do-pedido') return C.vai('whatsapp', () => { C.telas.whatsapp.acao.conversa(v); C.mostra(raiz); });
    const t = C.telas[S.tela];
    if (t && t.acao[a]) t.acao[a](v, b);
  });

  raiz.querySelector('[data-reiniciar]').addEventListener('click', () => {
    C.reinicia();
    C.anuncia('Demonstração reiniciada.');
  });
  C.reinicia = () => { S = C.S = inicial(); raiz.classList.remove('ja-viu-zap'); C.vai('visao'); };

  /* ---------- painel lateral ---------- */
  C.abre = (tit, html) => {
    gaveta.innerHTML = `<div class="cd-gav-topo"><h3 id="cd-gav-t" tabindex="-1">${tit}</h3><button type="button" class="cd-mini" data-a="fechar" aria-label="Fechar painel">${C.ic('x')}</button></div><div class="cd-gav-corpo">${html}</div>`;
    raiz.classList.add('com-gaveta');
    corpo.inert = true;
    gaveta.inert = false;
    gaveta.querySelector('h3').focus({ preventScroll: true });
    C.mostra(gaveta);
  };
  C.fecha = (devolve = true) => {
    if (!raiz.classList.contains('com-gaveta')) return;
    raiz.classList.remove('com-gaveta');
    corpo.inert = false;
    gaveta.inert = true;
    const alvo = devolve && volta && palco.querySelector(`[data-f="${volta}"]`);
    if (alvo) { alvo.focus({ preventScroll: true }); C.mostra(alvo, 'center'); }
  };
  raiz.querySelector('.cd-veu').addEventListener('click', () => C.fecha());
  raiz.addEventListener('keydown', (e) => { if (e.key === 'Escape' && raiz.classList.contains('com-gaveta')) { e.stopPropagation(); C.fecha(); } });

  /* ---------- início ---------- */
  C.comeca = () => {
    raiz.classList.add('is-pronta');
    C.vai('visao');
    // os gráficos entram quando a janela aparece; as outras telas vêm logo depois
    new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      raiz.classList.add('is-vista');
      (window.requestIdleCallback || setTimeout)(() => ['whatsapp', 'pedidos', 'loja'].forEach((t) => carrega(t).catch(() => {})));
    }, { threshold: .25 }).observe(raiz);
  };
})();

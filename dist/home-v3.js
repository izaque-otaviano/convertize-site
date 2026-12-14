'use strict';
/* Home da Convertize: ajuste do painel do topo, lista de benefícios e formulário de demonstração. */

/* O console é desenhado em 1440px e reduzido para a largura do quadro. */
(() => {
  const frame = document.querySelector('.hz-showcase-panel .cm-frame');
  if (!frame) return;
  const fit = () => {
    const estreito = innerWidth < 900;
    const k = estreito ? 0.5 : frame.clientWidth / 1440;
    frame.style.setProperty('--k', k.toFixed(4));
  };
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(frame);
  addEventListener('resize', fit);
})();

/* Chamadas específicas preenchem o interesse correspondente no formulário. */
(() => {
  const campo = document.getElementById('f-interesse');
  if (!campo) return;
  document.querySelectorAll('[data-interesse]').forEach((link) => {
    link.addEventListener('click', () => {
      const op = campo.querySelector(`input[value="${link.dataset.interesse}"]`) || campo.querySelector('input[value="criar"]');
      op.checked = true;
    });
  });
})();

/* Protótipo: o formulário não tem integração, então não confirma envio. */
(() => {
  const form = document.getElementById('form-contato');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const aviso = form.querySelector('.hz-note');
    if (aviso) aviso.textContent = 'Formulário em demonstração: nada foi enviado. Fale com o time pelo WhatsApp comercial.';
  });
})();

/* Cabeçalho: Expanding Menu. O ícone à direita abre o painel; o conteúdo dos três níveis está em menu-v3.js. */
(() => {
  const xm = document.getElementById('xm');
  const botao = document.getElementById('xm-toggle');
  if (!xm || !botao) return;

  const abrir = (on) => {
    xm.classList.toggle('is-open', on);
    botao.setAttribute('aria-expanded', String(on));
    botao.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu');
    document.getElementById('xm-panel').inert = !on;
    if (on) xm.dispatchEvent(new CustomEvent('xm:open'));
    if (on) { xm.setAttribute('role', 'dialog'); xm.setAttribute('aria-modal', 'true'); xm.setAttribute('aria-label', 'Menu principal'); }
    else { xm.removeAttribute('role'); xm.removeAttribute('aria-modal'); xm.removeAttribute('aria-label'); }
  };
  botao.addEventListener('click', () => abrir(!xm.classList.contains('is-open')));
  xm.addEventListener('click', (e) => { if (e.target.closest('.xm-panel a[href]')) abrir(false); });
  /* composedPath: o alvo pode ter sido recriado pelo próprio menu antes de o clique chegar aqui. */
  document.addEventListener('click', (e) => { if (!e.composedPath().includes(xm)) abrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && xm.classList.contains('is-open')) { abrir(false); botao.focus(); } });
  /* Foco preso no menu enquanto ele está aberto. */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !xm.classList.contains('is-open')) return;
    const foco = [...xm.querySelectorAll('a[href], button:not([disabled]), input, [tabindex="0"]')]
      .filter((el) => el.tabIndex >= 0 && (el.offsetParent !== null || el === document.activeElement));
    if (!foco.length) return;
    const primeiro = foco[0], ultimo = foco[foco.length - 1];
    if (!xm.contains(document.activeElement)) { primeiro.focus(); e.preventDefault(); }
    else if (e.shiftKey && document.activeElement === primeiro) { ultimo.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { primeiro.focus(); e.preventDefault(); }
  });

})();

/* Título da hero: alterna a segunda linha. Com movimento reduzido, fica "Com a sua marca.".
   Entra de baixo e sai por cima (450 ms cada, desacelerando), fica 3 s visível; o texto só é trocado
   quando a frase anterior já saiu, então nunca há duas frases ao mesmo tempo. */
(() => {
  const el = document.getElementById('hz-rot');
  if (!el || !el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const FRASES = ['Com a sua marca.', 'Do layout ao go-live.'];
  const DUR = 450, FICA = 3000, EASE = 'cubic-bezier(.22,1,.36,1)';
  const VISIVEL = { transform: 'translateY(0)', opacity: 1 };
  let i = 0;
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  /* Ao terminar, o estado final vira estilo do elemento e a animação é descartada (não acumulam). */
  const anima = async (de, para) => {
    const a = el.animate([de, para], { duration: DUR, easing: EASE, fill: 'both' });
    await a.finished;
    a.commitStyles();
    a.cancel();
  };
  (async () => {
    for (;;) {
      await espera(FICA);
      await anima(VISIVEL, { transform: 'translateY(-100%)', opacity: 0 });
      i = (i + 1) % FRASES.length;
      el.textContent = FRASES[i];
      await anima({ transform: 'translateY(100%)', opacity: 0 }, VISIVEL);
    }
  })();
})();

/* Implantação: a régua da etapa ativa é o relógio. Com o mouse, vale a etapa apontada;
   no celular, a que está no meio da tela. */
(() => {
  const ol = document.querySelector('.hz-passos');
  if (!ol) return;
  const etapas = Array.from(ol.children);
  const ativa = (li) => etapas.forEach((e) => e.classList.toggle('is-on', e === li));
  const umaColuna = matchMedia('(max-width: 599px)');
  const meio = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && umaColuna.matches) ativa(e.target);
  }), { rootMargin: '-50% 0px -50% 0px' });
  etapas.forEach((li) => {
    meio.observe(li);
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') ativa(li); });
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ol.classList.add('is-fora');
  const modo = () => ol.classList.toggle('is-auto', !umaColuna.matches);
  umaColuna.addEventListener('change', modo);
  modo();
  ol.addEventListener('animationend', (e) => {
    if (e.animationName === 'hz-ps-regua') ativa(etapas[(etapas.indexOf(e.target.closest('.hz-ps')) + 1) % etapas.length]);
  });
  new IntersectionObserver((es) => ol.classList.toggle('is-fora', !es[0].isIntersecting), { threshold: .2 }).observe(ol);
})();

/* Loja WhatsApp: navegação e compra simuladas em loop, só enquanto à vista.
   O celular percorre vitrine, sacola, Pix e confirmação; o painel acompanha. */
(() => {
  const zap = document.querySelector('.hz-zap');
  if (!zap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const mais = zap.querySelectorAll('.hz-zp-card em');
  const btn = zap.querySelectorAll('.hz-zp-btn');
  const n = zap.querySelector('[data-n]');
  const total = zap.querySelector('[data-t]');
  const pix = zap.querySelector('[data-p]');
  const PRECO = [0, 189, 268];
  const passo = (k) => { zap.dataset.step = k; pix.textContent = ['–', '–', 'Aberto', 'Pago'][k]; };
  const itens = (k) => { zap.dataset.itens = k; n.textContent = k; total.textContent = 'R$ ' + PRECO[k]; };
  const toque = (el) => { el.classList.remove('tap'); void el.offsetWidth; el.classList.add('tap'); };
  const ROTEIRO = [
    [0, () => { passo(0); itens(0); }],
    [1300, () => toque(mais[0])], [1500, () => itens(1)],
    [2700, () => toque(mais[1])], [2900, () => itens(2)],
    [4300, () => passo(1)],
    [6100, () => toque(btn[0])], [6400, () => passo(2)],
    [8300, () => toque(btn[1])], [8700, () => passo(3)],
  ];
  let timers = [];
  const roda = () => { timers = ROTEIRO.map(([ms, fn]) => setTimeout(fn, ms)).concat(setTimeout(roda, 13500)); };
  const para = () => { timers.forEach(clearTimeout); timers = []; };
  let on = false;
  new IntersectionObserver((es) => {
    const v = es[0].isIntersecting;
    if (v && !on) { on = true; roda(); } else if (!v && on) { on = false; para(); }
  }, { threshold: .35 }).observe(zap);
})();

/* MCP: o terminal digita um pedido por vez, só enquanto está à vista. */
(() => {
  const tipo = document.getElementById('hz-type');
  const res = document.getElementById('hz-res');
  if (!tipo || !res || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pares = [
    ['destacar a coleção de verão na home', '✓ vitrine da home atualizada'],
    ['trocar o banner pela campanha de dezembro', '✓ banner publicado'],
    ['criar landing page para a oferta do dia', '✓ página no ar']
  ];
  let vivo = false, k = 0, timer = 0;
  const depois = (ms, fn) => { timer = setTimeout(fn, ms); };
  const ciclo = () => {
    if (!vivo) return;
    const [cmd, ok] = pares[k % pares.length];
    k += 1;
    res.style.opacity = '0';
    tipo.textContent = '';
    let i = 0;
    const tecla = () => {
      if (!vivo) return;
      i += 1;
      tipo.textContent = cmd.slice(0, i);
      if (i < cmd.length) depois(16 + Math.random() * 42, tecla);
      else depois(420, () => { res.textContent = ok; res.style.opacity = '1'; depois(2400, ciclo); });
    };
    depois(320, tecla);
  };
  new IntersectionObserver((es) => {
    const v = es[0].isIntersecting;
    if (v && !vivo) { vivo = true; ciclo(); }
    else if (!v && vivo) { vivo = false; clearTimeout(timer); }
  }, { threshold: .3 }).observe(res.closest('.hz-term'));
})();

/* Contato: máscara do WhatsApp e validação sem envio. */
(() => {
  const form = document.getElementById('form-contato');
  if (!form) return;
  const tel = document.getElementById('f-whats');
  if (tel) tel.addEventListener('input', () => {
    const d = tel.value.replace(/\D/g, '').slice(0, 11);
    const corte = d.length > 10 ? 7 : 6;
    tel.value = d.length > 7 ? '(' + d.slice(0, 2) + ') ' + d.slice(2, corte) + '-' + d.slice(corte)
      : d.length > 2 ? '(' + d.slice(0, 2) + ') ' + d.slice(2)
      : d;
  });
  const status = document.getElementById('f-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let primeiro = null;
    form.querySelectorAll('.cv-input').forEach((el) => {
      const ok = el.checkValidity();
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !primeiro) primeiro = el;
    });
    if (primeiro) {
      primeiro.focus();
      if (status) status.textContent = 'Confira os campos destacados antes de continuar.';
      const b = form.querySelector('[type="submit"]');
      b.classList.remove('hz-nope');
      void b.offsetWidth;
      b.classList.add('hz-nope');
    } else if (status) {
      status.innerHTML = 'Tudo certo com os dados. O envio entra no ar junto com o site — por enquanto, <a class="cv-lnk" href="https://api.whatsapp.com/send?l=pt_br&amp;phone=551140107676" target="_blank" rel="noopener">fale agora no WhatsApp</a>.';
    }
  });
  form.querySelectorAll('.cv-input').forEach((el) => {
    el.addEventListener('input', () => el.removeAttribute('aria-invalid'));
  });
})();

/* Plataforma: cada maquete de produto roda sua interação enquanto está à vista. */
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // liga um loop só quando o elemento aparece; desliga ao sair.
  const aoAparecer = (el, liga, desliga) => {
    let on = false;
    new IntersectionObserver((es) => {
      const v = es[0].isIntersecting && es[0].intersectionRatio > .35;
      if (v && !on) { on = true; liga(); }
      else if (!v && on) { on = false; desliga && desliga(); }
    }, { threshold: [.35] }).observe(el);
  };

  /* 1 · Sua marca — a cor escolhida muda a tag e o botão de compra. */
  (() => {
    const m = document.querySelector('.hz-mock--brand');
    if (!m) return;
    const sws = [...m.querySelectorAll('.hz-mk-sw i')];
    const ring = m.querySelector('.hz-mk-ring');
    const base = sws[0].offsetLeft;
    const aplica = (i) => {
      m.style.setProperty('--mk-brand', getComputedStyle(sws[i]).getPropertyValue('--c').trim());
      ring.style.setProperty('--rx', (sws[i].offsetLeft - base) + 'px');
    };
    if (reduz) { aplica(1); return; }
    let i = 0, t = 0;
    aplica(0);
    aoAparecer(m,
      () => { t = setInterval(() => { i = (i + 1) % sws.length; aplica(i); }, 1500); },
      () => clearInterval(t));
  })();

  /* 2 · Canais de venda — o produto fica, o canal troca. */
  (() => {
    const m = document.querySelector('.hz-mock--channels');
    if (!m) return;
    const tabs = [...m.querySelectorAll('.hz-mk-tabs > span')];
    const ind = m.querySelector('.hz-mk-ind');
    const chrome = m.querySelector('.hz-mk-chrome-tx');
    const act = m.querySelector('.hz-mk-act-tx');
    const canais = [
      ['Loja online', 'Adicionar ao carrinho'],
      ['Aplicativo', 'Comprar no app'],
      ['Loja no WhatsApp', 'Tem em estoque? Sim'],
      ['Atendimento no balcão', 'Venda assistida']
    ];
    const aplica = (i) => {
      m.dataset.ch = i;
      ind.style.setProperty('--ci', i);
      tabs.forEach((t, k) => t.classList.toggle('is-on', k === i));
      if (reduz) { chrome.textContent = canais[i][0]; act.textContent = canais[i][1]; return; }
      chrome.style.opacity = act.style.opacity = '0';
      setTimeout(() => {
        chrome.textContent = canais[i][0]; act.textContent = canais[i][1];
        chrome.style.opacity = act.style.opacity = '1';
      }, 200);
    };
    if (reduz) { aplica(0); return; }
    let i = 0, t = 0;
    aplica(0);
    aoAparecer(m,
      () => { t = setInterval(() => { i = (i + 1) % canais.length; aplica(i); }, 1900); },
      () => clearInterval(t));
  })();

  /* 3 · Gestão — o pedido abre e muda de "Em separação" para "Enviado". */
  (() => {
    const m = document.querySelector('.hz-mock--ops');
    if (!m) return;
    const row = m.querySelector('.hz-mk-pick');
    const chip = row.querySelector('.hz-mk-chip');
    const detail = m.querySelector('.hz-mk-detail');
    if (reduz) {
      row.classList.add('is-active'); detail.classList.add('is-open');
      chip.textContent = 'Enviado'; chip.classList.add('is-done');
      return;
    }
    const passos = [
      [0,    () => { row.classList.remove('is-active'); detail.classList.remove('is-open');
                     chip.textContent = 'Em separação'; chip.classList.remove('is-done', 'is-flip'); }],
      [700,  () => row.classList.add('is-active')],
      [1250, () => detail.classList.add('is-open')],
      [2600, () => { chip.textContent = 'Enviado'; chip.classList.add('is-done', 'is-flip'); }],
      [4600, null]  // segura antes de reiniciar
    ];
    let timers = [], loop = 0;
    const roda = () => {
      timers = passos.filter(p => p[1]).map(([ms, fn]) => setTimeout(fn, ms));
      loop = setTimeout(roda, 5200);
    };
    aoAparecer(m,
      roda,
      () => { clearTimeout(loop); timers.forEach(clearTimeout); });
  })();
})();

/* Modelos atendidos: clicar num cartão troca o conteúdo abaixo. */
(() => {
  const sec = document.getElementById('modelos');
  if (!sec) return;
  const tabs = [...sec.querySelectorAll('.hz-seg-tab')];
  const titleEl = document.getElementById('hz-seg-title');
  const btnEl = document.getElementById('hz-seg-btn');
  const featsEl = document.getElementById('hz-seg-feats');
  const DATA = {
    b2c: { t: 'Venda direto ao consumidor, com a sua marca.', b: 'Falar sobre B2C', i: 'b2c',
      f: [['A experiência da sua marca', 'Vitrine, páginas de produto e aplicativo com o seu layout, feitos para o cliente final comprar rápido.'],
          ['Campanhas no seu controle', 'Depois do go-live, você troca banners, cria landing pages e promoções sem depender de ninguém.']] },
    b2b: { t: 'Atenda outras empresas, com regras próprias.', b: 'Falar sobre B2B', i: 'b2b',
      f: [['Catálogo e preços por cliente', 'Tabelas, condições e pedidos pensados para a venda entre empresas.'],
          ['Compra que se repete', 'Recompra, listas e fluxos de pedido para o comprador B2B.']] },
    omni: { t: 'Uma operação, todos os canais.', b: 'Falar sobre Omnichannel', i: 'omnichannel',
      f: [['Online e app juntos', 'O mesmo catálogo e estoque no e-commerce, no aplicativo e na Loja WhatsApp.'],
          ['Loja física conectada', 'Retirada, venda assistida e estoque por filial na mesma plataforma.']] },
    marketplace: { t: 'Monte o seu próprio marketplace.', b: 'Falar sobre Marketplace', i: 'marketplace',
      f: [['Vários vendedores, um site', 'Catálogo centralizado, pedidos divididos e repasses por vendedor.'],
          ['Regras e comissões', 'Defina comissões, prazos e políticas para cada seller.']] },
    atacado: { t: 'Venda no atacado e distribua em escala.', b: 'Falar sobre Atacado', i: 'atacado',
      f: [['Pedido em volume', 'Caixas fechadas, múltiplos e preço por quantidade.'],
          ['Rede conectada', 'Multiloja, filiais e revendas na mesma operação.']] }
  };
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let atual = 'b2c';
  const show = (key) => {
    const d = DATA[key];
    if (!d || key === atual) return;
    atual = key;
    tabs.forEach((t) => {
      const on = t.dataset.seg === key;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    titleEl.textContent = d.t;
    btnEl.textContent = d.b;
    btnEl.dataset.interesse = d.i;
    featsEl.innerHTML = d.f.map(([h, p]) => `<div class="hz-seg-feat"><h4>${h}</h4><p>${p}</p></div>`).join('');
    if (!reduz) [titleEl, ...featsEl.children].forEach((el) => { el.classList.remove('hz-seg-swap'); void el.offsetWidth; el.classList.add('hz-seg-swap'); });
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.seg)));
})();

/* Depoimentos: carrossel circular. Quem sai por uma ponta volta pela outra. */
(() => {
  const sec = document.getElementById('depoimento');
  const palco = sec && sec.querySelector('.hz-dep-stage');
  if (!palco) return;
  const itens = Array.from(palco.children);
  const dots = Array.from(sec.querySelectorAll('.hz-dep-dots button'));
  const n = itens.length;
  const meio = (n - 1) / 2;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let atual = itens.findIndex((li) => li.dataset.pos === '0');
  let andando = false;

  const passo = (dir, ms) => new Promise((fim) => {
    palco.style.setProperty('--t', ms + 'ms');
    const pos = (li) => Number(li.dataset.pos);
    // a ponta que sai deixa uma cópia saindo e reaparece do outro lado
    const ponta = itens.find((li) => pos(li) === -dir * meio);
    const copia = ponta.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    palco.append(copia);
    ponta.style.transition = 'none';
    ponta.dataset.pos = dir * (meio + 1);
    void palco.offsetWidth;
    ponta.style.transition = '';
    copia.dataset.pos = -dir * (meio + 1);
    itens.forEach((li) => { li.dataset.pos = pos(li) - dir; });
    atual = (atual + dir + n) % n;
    itens.forEach((li, i) => { li.querySelector('.hz-dep-full').inert = i !== atual; });
    setTimeout(() => { copia.remove(); fim(); }, ms + 20);
  });

  const ir = async (alvo) => {
    if (andando || alvo === atual) return;
    andando = true;
    let d = (alvo - atual + n) % n;
    if (d > meio) d -= n;
    dots.forEach((b, i) => (i === alvo ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    const q = Math.abs(d);
    for (let k = 0; k < q; k++) await passo(Math.sign(d), reduz ? 0 : q > 1 ? 420 : 650);
    andando = false;
  };
  const vizinho = (dir) => ir((atual + dir + n) % n);

  dots.forEach((b, i) => b.addEventListener('click', () => ir(i)));
  itens.forEach((li, i) => li.addEventListener('click', () => ir(i)));
  sec.addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    vizinho(dir);
  });
  let x0 = null;
  palco.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  palco.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) vizinho(dx < 0 ? 1 : -1);
  }, { passive: true });

  // a barra do ponto ativo é o relógio: quando enche, passa ao próximo
  if (!reduz) {
    sec.classList.add('is-auto', 'is-fora');
    sec.addEventListener('animationend', (e) => { if (e.animationName === 'hz-dep-bar') vizinho(1); });
    new IntersectionObserver((es) => sec.classList.toggle('is-fora', !es[0].isIntersecting), { threshold: .4 }).observe(palco);
  }
})();

/* Integrações: a busca acende as marcas. Enquanto ninguém digita, o campo
   demonstra sozinho alguns nomes, só com a seção à vista. */
(() => {
  const campo = document.getElementById('ig-q');
  const res = document.getElementById('ig-r');
  const ul = document.querySelector('.hz-ig');
  if (!campo || !res || !ul) return;
  const limpa = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.\s-]+/g, ' ').trim();
  const itens = Array.from(ul.children).map((li) => ({ li, nome: li.dataset.n, tipo: li.dataset.t, chave: limpa([li.dataset.n, li.dataset.a].join(' ')) }));
  // atendidas, mas fora da parede de logos
  [['Mercado Pago', 'Pagamentos', ''], ['Jamef', 'Entrega', ''], ['Total Express', 'Entrega', ''], ['Plugg.to', 'Marketplaces', 'pluggto']]
    .forEach(([nome, tipo, a]) => itens.push({ li: null, nome, tipo, chave: limpa(nome + ' ' + a) }));
  const TIPOS = { ERP: 'erp gestao', Pagamentos: 'pagamentos gateway', Entrega: 'entrega frete transportadora', Marketing: 'marketing', Marketplaces: 'marketplaces', Antifraude: 'antifraude' };
  const PADRAO = res.textContent;
  const casa = (texto, q) => (' ' + texto).includes(' ' + q);
  const lista = (n) => (n.length < 2 ? n[0] : n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1]);

  const procura = (v) => {
    const q = limpa(v);
    if (q.length < 2) return null;
    const porNome = itens.filter((i) => casa(i.chave, q));
    if (porNome.length) return { achados: porNome };
    const tipo = q.length > 2 && Object.keys(TIPOS).find((t) => casa(TIPOS[t], q));
    return { tipo, achados: tipo ? itens.filter((i) => i.tipo === tipo) : [] };
  };
  const acende = (r) => {
    const on = !!(r && r.achados.length);
    ul.classList.toggle('is-busca', on);
    itens.forEach((i) => i.li && i.li.classList.toggle('is-on', on && r.achados.includes(i)));
  };
  const escreve = (partes) => { res.replaceChildren(...partes); };
  const forte = (t) => { const b = document.createElement('b'); b.textContent = t; return b; };

  let espera = 0;
  campo.addEventListener('input', () => {
    const r = procura(campo.value);
    acende(r);
    clearTimeout(espera);
    espera = setTimeout(() => {
      if (!r) return escreve([PADRAO]);
      const nomes = r.achados.map((i) => i.nome);
      const linha = document.createElement('span');
      if (nomes.length) {
        linha.append('Sim, já integra: ', forte(lista(nomes)), '.');
      } else {
        const a = document.createElement('a');
        a.href = '#contato';
        a.textContent = 'Falar com um especialista';
        linha.append(forte(campo.value.trim()), ' não está nesta lista. Nossa equipe configura a integração durante a implantação. ', a);
      }
      escreve([linha]);
    }, 350);
  });
  campo.form.addEventListener('submit', (e) => e.preventDefault());

  // demonstração
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const NOMES = ['TOTVS', 'Correios', 'Mercado Livre', 'SAP'];
  const VAZIO = campo.placeholder;
  let t = 0, k = 0, parado = true;
  const depois = (ms, fn) => { t = setTimeout(fn, ms); };
  const demo = () => {
    const nome = NOMES[k++ % NOMES.length];
    let i = 0;
    const tecla = () => {
      campo.placeholder = nome.slice(0, ++i);
      if (i < nome.length) return depois(85, tecla);
      acende(procura(nome));
      depois(2200, () => { acende(null); campo.placeholder = VAZIO; depois(1600, demo); });
    };
    tecla();
  };
  const para = () => { clearTimeout(t); parado = true; campo.placeholder = VAZIO; acende(procura(campo.value)); };
  let usado = false;
  ['focus', 'input'].forEach((ev) => campo.addEventListener(ev, () => { if (!usado) { usado = true; para(); } }));
  new IntersectionObserver((es) => {
    const v = es[0].isIntersecting;
    if (v && parado && !usado) { parado = false; depois(900, demo); } else if (!v && !parado) para();
  }, { threshold: .4 }).observe(ul);
})();

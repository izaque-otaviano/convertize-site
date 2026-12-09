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

/* Benefícios: no desktop a lista troca a demonstração; no celular os três blocos ficam abertos. */
(() => {
  const list = document.querySelector('.hz-bene-list');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const wide = matchMedia('(min-width:900px)');

  const select = (tab) => {
    tabs.forEach((t, i) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (panels[i]) panels[i].hidden = wide.matches ? !on : false;
    });
  };

  const apply = () => select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });

  wide.addEventListener('change', apply);
  apply();
})();

/* Chamadas específicas preenchem o interesse correspondente no formulário. */
(() => {
  const campo = document.getElementById('f-interesse');
  if (!campo) return;
  document.querySelectorAll('[data-interesse]').forEach((link) => {
    link.addEventListener('click', () => { campo.value = link.dataset.interesse; });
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

/* Cabeçalho: Expanding Menu. O ícone à direita abre o painel; carrossel com zoom nos vizinhos. */
(() => {
  const xm = document.getElementById('xm');
  const botao = document.getElementById('xm-toggle');
  if (!xm || !botao) return;

  const abrir = (on) => {
    xm.classList.toggle('is-open', on);
    botao.setAttribute('aria-expanded', String(on));
    botao.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu');
  };
  botao.addEventListener('click', () => abrir(!xm.classList.contains('is-open')));
  xm.addEventListener('click', (e) => { if (e.target.closest('.xm-nav a, .xm-col > .cv-btn')) abrir(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('#xm')) abrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && xm.classList.contains('is-open')) { abrir(false); botao.focus(); } });

  const slides = [...xm.querySelectorAll('.xm-slide')];
  let atual = 0;
  const pintar = () => slides.forEach((el, i) => {
    let d = (i - atual + slides.length) % slides.length;
    if (d > slides.length / 2) d -= slides.length;
    el.style.setProperty('--d', d);
    el.classList.toggle('is-active', d === 0);
    el.classList.toggle('is-far', Math.abs(d) > 1);
    el.setAttribute('aria-hidden', String(d !== 0));
  });
  xm.querySelectorAll('[data-xm]').forEach((b) => b.addEventListener('click', () => {
    atual = (atual + Number(b.dataset.xm) + slides.length) % slides.length;
    pintar();
  }));
  pintar();
})();

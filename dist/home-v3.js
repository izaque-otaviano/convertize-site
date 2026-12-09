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

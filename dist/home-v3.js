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

/* Cabeçalho: submenu em popover (fecha com Esc ou clique fora). */
(() => {
  const botoes = [...document.querySelectorAll('.hz-nm button[aria-expanded]')];
  if (!botoes.length) return;
  const fechar = () => botoes.forEach((b) => {
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
  botoes.forEach((b) => b.addEventListener('click', (e) => {
    const aberto = b.getAttribute('aria-expanded') === 'true';
    fechar();
    if (!aberto) {
      b.setAttribute('aria-expanded', 'true');
      document.getElementById(b.getAttribute('aria-controls')).hidden = false;
    }
    e.stopPropagation();
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.hz-nmp')) fechar(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
})();

/* Menu do celular: painel que desliza da direita, com foco preso enquanto está aberto. */
(() => {
  const painel = document.getElementById('hz-sheet');
  const veu = document.getElementById('hz-veil');
  const abrir = document.querySelector('[data-sheet="abrir"]');
  if (!painel || !veu || !abrir) return;

  const mostrar = (on) => {
    painel.hidden = !on;
    veu.hidden = !on;
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) painel.querySelector('a, button')?.focus();
    else abrir.focus();
  };

  abrir.addEventListener('click', () => mostrar(true));
  veu.addEventListener('click', () => mostrar(false));
  painel.addEventListener('click', (e) => { if (e.target.closest('a, [data-sheet="fechar"]')) mostrar(false); });
  document.addEventListener('keydown', (e) => {
    if (painel.hidden) return;
    if (e.key === 'Escape') return mostrar(false);
    if (e.key !== 'Tab') return;
    const f = painel.querySelectorAll('a, button');
    const [primeiro, ultimo] = [f[0], f[f.length - 1]];
    if (e.shiftKey && document.activeElement === primeiro) { ultimo.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { primeiro.focus(); e.preventDefault(); }
  });
  matchMedia('(min-width:992px)').addEventListener('change', (e) => { if (e.matches && !painel.hidden) mostrar(false); });
})();

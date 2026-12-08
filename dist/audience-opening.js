'use strict';
/* Painel do topo: a janela é desenhada em 1440px e reduzida para caber na largura do quadro. */
(() => {
  const frame = document.querySelector('.audience-console-mount .cm-frame');
  if (!frame) return;
  const fit = () => frame.style.setProperty('--k', (frame.clientWidth / 1440).toFixed(4));
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(frame);
  else addEventListener('resize', fit);
})();

/* "Revisar oferta" no cartão do assistente leva ao módulo de ofertas. */
document.querySelector('.audience-review-offer')?.addEventListener('click', () => {
  document.getElementById('novidades')?.scrollIntoView({ behavior: 'smooth' });
});

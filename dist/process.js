/* Como funciona: o preenchimento da linha acompanha o scroll.
   A linha enche até o centro da tela; cada etapa "acende" (ponto escuro e figura em destaque)
   quando o preenchimento alcança o seu ponto. */
(() => {
  const flow = document.querySelector('[data-flow]');
  if (!flow) return;

  const line = flow.querySelector('.flow-line');
  const fill = flow.querySelector('.flow-fill');
  const steps = [...flow.querySelectorAll('.flow-step')];
  let queued = false;

  flow.classList.add('is-js');

  function update() {
    queued = false;
    const box = line.getBoundingClientRect();
    const raw = innerHeight * 0.5 - box.top; // quanto da linha já passou do centro da tela
    fill.style.height = Math.max(0, Math.min(box.height, raw)) + 'px';
    steps.forEach(step => {
      const dot = step.querySelector('.flow-dot').getBoundingClientRect();
      step.classList.toggle('is-on', raw >= dot.top + dot.height / 2 - box.top);
    });
  }

  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
})();

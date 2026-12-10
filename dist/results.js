const results = document.querySelector('.result-showcase');
if (results) {
  const track = results.querySelector('.result-scroll');
  const controls = results.querySelector('.result-controls');
  const pages = [...controls.querySelectorAll('[data-page]')];
  const pause = controls.querySelector('.result-pause');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 6000;
  let elapsed = 0;
  let page = 0;
  let visible = false;
  let paused = reducedMotion.matches;
  let frame = 0;
  let last = 0;

  function syncPause() {
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Retomar avanço automático' : 'Pausar avanço automático');
  }
  function select(index) {
    page = index;
    pages.forEach((button, i) => {
      if (i === page) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  function go(index) {
    elapsed = 0;
    select(index);
    const max = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: max * index / (pages.length - 1), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
  function tick(now) {
    if (last && visible && !paused && !document.hidden) {
      elapsed += Math.min(now - last, 100);
      if (elapsed >= duration) go((page + 1) % pages.length);
    }
    last = now;
    controls.style.setProperty('--result-time', elapsed / duration);
    frame = visible && !paused ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (!frame && visible && !paused) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }
  pages.forEach((button, index) => button.addEventListener('click', () => go(index)));
  pause.addEventListener('click', () => {
    paused = !paused;
    syncPause();
    wake();
  });
  track.addEventListener('scrollend', () => {
    const max = track.scrollWidth - track.clientWidth;
    if (!max) return;
    const index = Math.round(track.scrollLeft / max * (pages.length - 1));
    if (index !== page) { elapsed = 0; select(index); }
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }, { threshold:.3 }).observe(track);
  controls.hidden = false;
  syncPause();
}

/* Carrossel de depoimentos.
   Cada cartão tem uma posição (data-pos): -2, -1, 0 (central), 1, 2; ±3 são as posições fora do palco.
   Ao trocar, os cartões deslizam para a nova posição. Quem sai por um lado volta como cópia pelo outro,
   já que com 5 depoimentos todos estão sempre visíveis. O próprio preenchimento da barra do ponto ativo
   (animação CSS de 7s) marca o tempo: quando termina, avança. */
(() => {
  const root = document.querySelector('[data-tc]');
  if (!root) return;

  const stage = root.querySelector('.tc-stage');
  const dots = [...root.querySelectorAll('.tc-dot')];
  const toggle = root.querySelector('.tc-toggle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const TRANSITION = 520;

  let cards = [...stage.querySelectorAll('.tc-card')];
  const N = cards.length;
  let cur = 0;
  let locked = false;
  let userPaused = false;
  let hovering = false;
  let focused = false;
  let inView = false;

  root.classList.add('is-js');

  // deslocamento circular mais curto, em -N/2..N/2
  const norm = d => {
    d = ((d % N) + N) % N;
    return d > N / 2 ? d - N : d;
  };
  const hiddenPos = d => (d > 2 ? '3' : d < -2 ? '-3' : String(d));

  // troca de posição sem animar
  const silently = (el, pos) => {
    el.classList.add('tc-nt');
    el.dataset.pos = pos;
    void el.offsetWidth;
    el.classList.remove('tc-nt');
  };

  function sync() {
    cards.forEach((card, i) => card.setAttribute('aria-hidden', String(i !== cur)));
    dots.forEach((dot, i) => {
      if (i === cur) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function go(to) {
    to = ((to % N) + N) % N;
    if (locked || to === cur) return;
    locked = true;

    const old = cur;
    const steps = norm(to - old); // > 0: avança; < 0: volta
    cur = to;
    const next = cards.slice();

    cards.forEach((el, i) => {
      const from = norm(i - old);
      const target = norm(i - cur);
      const moved = from - steps; // posição sem dar a volta

      if (Math.abs(moved) <= 2) {
        el.dataset.pos = String(moved);
        return;
      }

      // sai do palco por um dos lados
      const exitPos = moved < 0 ? '-3' : '3';
      if (Math.abs(target) <= 2) {
        // volta a aparecer do lado oposto: entra uma cópia, o original sai
        const copy = el.cloneNode(true);
        copy.dataset.pos = steps > 0 ? '3' : '-3';
        copy.classList.add('tc-nt');
        stage.appendChild(copy);
        void copy.offsetWidth;
        copy.classList.remove('tc-nt');
        copy.dataset.pos = String(target);
        el.dataset.pos = exitPos;
        next[i] = copy;
        setTimeout(() => el.remove(), TRANSITION + 60);
      } else if (Math.abs(from) <= 2) {
        // sai e fica escondido do outro lado
        el.dataset.pos = exitPos;
        setTimeout(() => silently(el, hiddenPos(target)), TRANSITION + 20);
      } else {
        silently(el, hiddenPos(target));
      }
    });

    cards = next;
    sync();
    setTimeout(() => { locked = false; }, TRANSITION + 40);
  }

  const advance = () => go(cur + 1);
  const back = () => go(cur - 1);

  // cliques: pontos, cartões laterais, pausa
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
  stage.addEventListener('click', event => {
    const card = event.target.closest('.tc-card');
    const index = cards.indexOf(card);
    if (index > -1) go(index);
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { advance(); event.preventDefault(); }
    if (event.key === 'ArrowLeft') { back(); event.preventDefault(); }
  });

  // o tempo é o fim da animação do preenchimento
  root.addEventListener('animationend', event => {
    if (event.animationName === 'tc-fill') advance();
  });

  // pausa: botão, mouse ou foco sobre o carrossel, fora da tela e movimento reduzido
  function updatePause() {
    const stat = reduce.matches;
    root.classList.toggle('is-static', stat);
    root.classList.toggle('is-paused', userPaused || hovering || focused || !inView || stat);
    stage.setAttribute('aria-live', userPaused || stat ? 'polite' : 'off');
  }
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.setAttribute('aria-label', userPaused ? 'Retomar a troca automática' : 'Pausar a troca automática');
    updatePause();
  });
  stage.addEventListener('mouseenter', () => { hovering = true; updatePause(); });
  stage.addEventListener('mouseleave', () => { hovering = false; updatePause(); });
  root.addEventListener('focusin', () => { focused = true; updatePause(); });
  root.addEventListener('focusout', () => { focused = false; updatePause(); });
  reduce.addEventListener('change', updatePause);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; updatePause(); }, { threshold: 0.35 }).observe(root);
  } else {
    inView = true;
  }

  // deslizar no celular
  let startX = null;
  stage.addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (startX == null) return;
    const dx = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) (dx < 0 ? advance : back)();
  });

  // ao redimensionar, não anima a reacomodação
  let resizeTimer;
  addEventListener('resize', () => {
    root.classList.add('tc-nt');
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => root.classList.remove('tc-nt'), 160);
  });

  sync();
  updatePause();
})();

/* Páginas de necessidade: o fluxo da abertura acende um passo por vez e o ponto laranja acompanha. */
(() => {
  const { ciclo } = window.Seg;
  const fx = document.querySelector('.nc-fx'); if (!fx) return;
  const li = [...fx.querySelectorAll('li')], pt = fx.querySelector('.nc-pt'), fio = fx.querySelector('.nc-fio');
  let i = 0;
  const centro = (e) => e.offsetTop + e.offsetHeight / 2;
  const marca = () => {
    li.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('ja', k < i); });
    const ol = fx.querySelector('ol'), base = ol.offsetTop;
    fio.style.top = base + centro(li[0]) + 'px'; fio.style.bottom = fx.offsetHeight - (base + centro(li[li.length - 1])) + 'px';
    pt.style.setProperty('--y', base + centro(li[i]) - 5.5 + 'px');
  };
  marca(); addEventListener('resize', marca);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ciclo(fx, 1600, () => { i = (i + 1) % li.length; marca(); return i === li.length - 1 ? 3200 : 2200; });
})();

/* Botão fixo do celular: liga depois do hero e desliga no contato e no rodapé. */
(() => {
  const cta = document.querySelector('.sticky-cta');
  const hero = document.querySelector('.hero .button');
  const ends = document.querySelectorAll('#contato, .site-footer');
  if (!cta || !hero || !('IntersectionObserver' in window)) return;

  let pastHero = false;
  const atEnd = new Set();
  const update = () => cta.classList.toggle('is-on', pastHero && atEnd.size === 0);

  new IntersectionObserver(([entry]) => {
    pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    update();
  }).observe(hero);

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => (entry.isIntersecting ? atEnd.add(entry.target) : atEnd.delete(entry.target)));
    update();
  });
  ends.forEach(el => io.observe(el));
})();

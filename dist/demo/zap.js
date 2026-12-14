/* Seção Loja WhatsApp: dois celulares, um movimento por vez.
   1) a conversa abre a lojinha e o produto vai para a sacola;
   2) os avisos do pedido chegam na conversa e a entrega é acompanhada por lá.
   Usa as mesmas telas da loja do filme do topo (demo/cenas.js). Dados fictícios. */
(() => {
  const F = window.Filme, sec = document.querySelector('.zsec');
  if (!F || !F.loja || !sec) return;
  const { ic, zap, rs, loja: L } = F;
  const foto = (n) => `<img src="assets/demo/${n}.webp" alt="" loading="lazy">`;
  const hora = (h, meu) => `<small>${h}${meu ? ic('check-check') : ''}</small>`;
  const aparelho = (h, conversa, loja) => `<div class="f-a"><div class="f-t"><div class="f-st"><b>${h}</b><u></u><span></span></div><div class="zv">
    <div class="zc"><header>${ic('arrow-left')}<i>${ic('store')}</i><span><b>Sua Loja</b><small>conta comercial</small></span>${ic('ellipsis-vertical')}</header><div class="zm">${conversa}</div><footer><span>${ic('smile')}Mensagem</span><i>${ic('send')}</i></footer></div>
    <div class="zb"><div class="f-b">${ic('x')}<span><b>Sua Loja</b><small>${ic('lock')}loja.sualoja.com.br</small></span>${ic('ellipsis-vertical')}</div><div class="f-v">${L.topo}${loja}</div></div></div></div></div><div class="cur dedo"></div>`;
  const passo = (n, d) => `<li><i>${ic('check')}</i><p>${n}<small>${d}</small></p></li>`;

  const [a, b] = sec.querySelectorAll('.zw');
  a.innerHTML = aparelho('14:21', `<p class="zt">Hoje</p><div class="eu" data-m>Oi! Vocês têm vaso terracota?${hora('14:21', 1)}</div><div class="ela" data-m>Oi, Ana! Temos sim. Escolha por aqui:<div class="zl">${foto('banner')}<b>Sua Loja</b><span>loja.sualoja.com.br</span></div><em data-t="abrir">${ic('external-link')}Abrir a loja</em>${hora('14:22')}</div>`,
    `<div class="f-tr">${L.inicio}${L.sacola1}</div>`);
  b.innerHTML = aparelho('15:08', `<p class="zt">Hoje</p><div class="ela" data-m>Pagamento confirmado! Recebemos o seu pedido <b>#66231</b>.<div class="zi">${foto('vaso')}<p><b>Vaso terracota</b>1 item · ${rs(207)}</p></div>${hora('14:24')}</div><div class="ela" data-m>Seu pedido está em preparo. A loja está separando os itens.${hora('14:38')}</div><div class="ela" data-m>Seu pedido está a caminho, chegando em poucos minutos.<em data-t="ver">${ic('truck')}Acompanhar pedido</em>${hora('15:08')}</div>`,
    `<div class="zo"><div class="lj-h">${ic('arrow-left')}<b>Pedido #66231</b></div><section><span class="zs"><i>A caminho</i><i>Entregue</i></span><h3><span>A caminho</span><span>Pedido entregue</span></h3><p class="ze"><span>Chegando em poucos minutos.</span><span>Pedido entregue. Obrigado!</span></p><ol>${passo('Pedido recebido', '14:24 · Recebemos o seu pedido')}${passo('Em preparo', '14:38 · A loja está separando os itens')}${passo('A caminho', '15:08 · O entregador saiu com o seu pedido')}${passo('Entregue', 'Pedido finalizado')}</ol></section></div>`);

  const liga = (r, s, on = true, k = 'on') => r.querySelectorAll(s).forEach((e) => e.classList.toggle(k, on));
  const vai = (r, s) => {
    const e = r.querySelector(s).getBoundingClientRect(), o = r.getBoundingClientRect(), k = o.width / 392, c = r.querySelector('.cur');
    c.style.transform = `translate(${(e.left + e.width * .6 - o.left) / k}px,${(e.top + e.height / 2 - o.top) / k}px)`;
    c.classList.add('ve');
  };
  const toca = (r, s) => { const c = r.querySelector('.cur'), e = r.querySelector(s); c.classList.add('cl'); e.classList.add('ap'); em(170, () => { c.classList.remove('cl'); e.classList.remove('ap'); }); };
  const some = (r) => r.querySelector('.cur').classList.remove('ve');
  const pag = (n) => { a.querySelector('.f-tr').style.transform = `translateX(-${n * 100}%)`; };
  const troca = (r, fn) => { r.classList.add('vira'); em(320, () => { r.classList.add('seco'); fn(); void r.offsetWidth; r.classList.remove('seco', 'vira'); }); };
  const zeraA = () => { liga(a, '[data-m]', false); liga(a, '.zb,.lj-sh,.lj-n', false); pag(0); a.querySelector('.f-c').style.transform = ''; some(a); };
  const zeraB = () => { liga(b, '[data-m],.zb,.zo', false); some(b); };

  const ROTEIRO = [
    [0, () => troca(a, zeraA)],
    [700, () => liga(a, '[data-m]:nth-of-type(1)')],
    [1900, () => liga(a, '[data-m]:nth-of-type(2)')],
    [3100, () => vai(a, '[data-t="abrir"]')],
    [3950, () => toca(a, '[data-t="abrir"]')], [4100, () => { liga(a, '.zb'); some(a); }],
    [5300, () => { a.querySelector('.f-c').style.transform = 'translateY(-196px)'; }],
    [6500, () => vai(a, '[data-fp="vaso"] em')],
    [7300, () => { toca(a, '[data-fp="vaso"] em'); liga(a, '.lj-n'); liga(a, '.lj-sh'); }],
    [8600, () => vai(a, '[data-b="ir"]')],
    [9300, () => toca(a, '[data-b="ir"]')], [9450, () => { pag(1); some(a); }],
    [10300, () => troca(b, zeraB)],
    [11100, () => liga(b, '[data-m]:nth-of-type(1)')],
    [12700, () => liga(b, '[data-m]:nth-of-type(2)')],
    [14300, () => liga(b, '[data-m]:nth-of-type(3)')],
    [15700, () => vai(b, '[data-t="ver"]')],
    [16500, () => toca(b, '[data-t="ver"]')], [16650, () => { liga(b, '.zb'); some(b); }],
    [18600, () => liga(b, '.zo')],
  ];
  const DUR = 21500;

  let agora = 0, antes = 0, raf = 0, fila = [], roda = false, vista = false;
  const em = (ms, fn) => { fila.push([agora + ms, fn]); fila.sort((x, y) => x[0] - y[0]); };
  const enche = () => { agora = 0; fila = []; ROTEIRO.forEach(([t, fn]) => em(t, fn)); };
  const quadro = (t) => {
    raf = requestAnimationFrame(quadro);
    agora += antes ? Math.min(64, t - antes) : 0; antes = t;
    while (fila.length && fila[0][0] <= agora) fila.shift()[1]();
    if (agora >= DUR) enche();
  };
  const acerta = () => {
    const deve = vista && !document.hidden;
    if (deve === roda) return;
    roda = deve; antes = 0;
    if (deve) raf = requestAnimationFrame(quadro); else cancelAnimationFrame(raf);
  };
  a.querySelector('.lj-n').textContent = '1';
  a.querySelector('[data-ad="vaso"]').classList.add('on');
  a.querySelector('.lj-ad em').textContent = 'Vaso terracota'; a.querySelector('.lj-ad p b').textContent = rs(189);
  // antes de começar (e com movimento reduzido), as duas telas já contam a história
  liga(a, '[data-m]'); liga(b, '[data-m]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { liga(a, '.zb'); return; }
  enche();
  document.addEventListener('visibilitychange', acerta);
  new IntersectionObserver((es) => { vista = es[0].isIntersecting; acerta(); }, { threshold: .35 }).observe(sec);
  // empilhados no celular: a parte que entra na tela começa na hora
  const VEZ = 10300;
  [a, b].forEach((r, i) => new IntersectionObserver((es) => {
    if (!es[0].isIntersecting || innerWidth >= 860) return;
    if (i ? agora < VEZ : agora >= VEZ) { enche(); if (i) { agora = VEZ; fila = fila.filter((f) => f[0] >= VEZ); } }
  }, { threshold: .6 }).observe(r.parentNode));
  F.zapPula = (ms) => { vista = false; acerta(); enche(); while (fila.length && fila[0][0] <= ms) { agora = fila[0][0]; fila.shift()[1](); } };
})();

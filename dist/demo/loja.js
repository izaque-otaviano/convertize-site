/* Personalizar loja: versão simplificada do editor de seções. */
(() => {
  const C = window.ConsoleDemo;
  const { D } = C;
  const sec = (id) => D.secoes.find((s) => s.id === id);
  const L = () => C.S.loja;

  const blocos = {
    banner: () => `<div class="lj-ban"><img src="assets/demo/banner.webp" alt=""><div><b>Coleção Terra</b><span>Peças feitas à mão para a sua casa.</span><em>Ver coleção</em></div></div>`,
    beneficios: () => `<ul class="lj-ben"><li>${C.ic('caminhao')}Entrega para todo o Brasil</li><li>${C.ic('troca')}Troca em até 7 dias</li><li>${C.ic('cadeado')}Compra segura</li></ul>`,
    produtos: () => `<div class="lj-pro"><b>Mais pedidos</b><ul>${D.produtos.map((p) => `<li><img src="${p.img}" alt=""><span>${p.nome}</span><strong>${C.rs(p.preco)}</strong><em>Comprar</em></li>`).join('')}</ul></div>`,
    categorias: () => `<ul class="lj-cat">${[['Vasos', 'vaso'], ['Iluminação', 'luminaria'], ['Mesa posta', 'tacas'], ['Presentes', 'presente']].map(([t, i]) => `<li><img src="${C.produto(i).img}" alt="">${t}</li>`).join('')}</ul>`,
  };

  // itens que mudam de lugar deslizam da posição antiga para a nova
  const anima = (faz) => {
    const el = document.querySelector('.cd-tela');
    const pos = () => new Map(Array.from(el.querySelectorAll('[data-s]')).map((e) => [e.dataset.s, e.getBoundingClientRect().top]));
    const a = pos();
    faz();
    if (C.reduz) return;
    el.querySelectorAll('[data-s]').forEach((e) => {
      const d = a.get(e.dataset.s) - e.getBoundingClientRect().top;
      if (d) e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
  };
  const move = (id, para) => {
    const o = L().ordem;
    const de = o.indexOf(id);
    if (para < 0 || para >= o.length || para === de) return;
    anima(() => { o.splice(de, 1); o.splice(para, 0, id); C.repinta(); });
    C.anuncia(`${sec(id).nome}, posição ${para + 1} de ${o.length}.`);
  };
  const foca = (f) => { const e = document.querySelector(`.cd [data-f="${f}"]`); if (e && !e.disabled) { e.focus({ preventScroll: true }); return true; } return false; };
  const igual = () => L().cor === D.cores[0].hex && L().modo === 'pc' && !L().ocultas.length && L().ordem.join() === D.secoes.map((s) => s.id).join();

  // em janelas estreitas a prévia de computador mantém o desenho largo, reduzida
  const encaixa = () => {
    const mesa = document.querySelector('.cd .cd-mesa');
    if (!mesa) return;
    const lj = mesa.firstElementChild;
    const cabe = mesa.clientWidth - 20;
    const mini = L().modo === 'pc' && cabe < 520;
    lj.closest('.cd-previa').classList.toggle('mini', mini);
    lj.style.width = mini ? '640px' : '';
    lj.style.zoom = mini ? cabe / 640 : '';
  };
  addEventListener('resize', encaixa);

  let levando = null;
  C.telas.loja = {
    titulo: 'Personalizar loja',
    pinta(el) {
      const l = L();
      C.pinta(el, `
        <div class="cd-edi">
          <section class="cd-previa" aria-label="Prévia da loja">
            <div class="cd-ferr">
              <div class="cd-seg" role="group" aria-label="Tamanho da prévia"><button type="button" data-a="modo" data-v="pc" data-f="modo-pc" aria-pressed="${l.modo === 'pc'}">${C.ic('pc')}Computador</button><button type="button" data-a="modo" data-v="cel" data-f="modo-cel" aria-pressed="${l.modo === 'cel'}">${C.ic('cel')}Celular</button></div>
              <span>Prévia</span>
            </div>
            <div class="cd-mesa"><div class="lj ${l.modo}" style="--cor:${l.cor}" tabindex="0" role="img" aria-label="Loja de exemplo com as seções ${l.ordem.filter((i) => !l.ocultas.includes(i)).map((i) => sec(i).nome).join(', ')}" data-rola="lj">
              <div class="lj-topo"><b>Sua Loja</b><span>Novidades</span><span>Casa</span><span>Presentes</span><i>${C.ic('caixa')}</i></div>
              ${l.ordem.filter((i) => !l.ocultas.includes(i)).map((i) => `<div class="lj-s" data-s="p-${i}">${blocos[i]()}</div>`).join('') || '<p class="cd-vazio">Todas as seções estão ocultas.</p>'}
            </div></div>
          </section>
          <div class="cd-lado">
            <h3 id="cd-sec-t">Conteúdo da página inicial</h3>
            <ul class="cd-secs" aria-labelledby="cd-sec-t">${l.ordem.map((i, n) => { const s = sec(i); const o = l.ocultas.includes(i); return `<li draggable="true" data-s="l-${i}" data-id="${i}" class="${o ? 'off' : ''}"><span class="cd-pega" aria-hidden="true"></span><span class="cd-s-ic">${C.ic(s.ic)}</span><span class="cd-s-n"><b>${s.nome}</b><small>${o ? 'Oculta' : s.det}</small></span><button type="button" class="cd-mini" data-a="subir" data-v="${i}" data-f="sobe-${i}" aria-label="Mover ${s.nome} para cima"${n ? '' : ' disabled'}>${C.ic('cima')}</button><button type="button" class="cd-mini" data-a="descer" data-v="${i}" data-f="desce-${i}" aria-label="Mover ${s.nome} para baixo"${n < l.ordem.length - 1 ? '' : ' disabled'}>${C.ic('baixo')}</button><button type="button" class="cd-mini" data-a="ocultar" data-v="${i}" data-f="olho-${i}" aria-pressed="${o}" aria-label="Ocultar ${s.nome}">${C.ic(o ? 'olhoX' : 'olho')}</button></li>`; }).join('')}</ul>
            <h3 id="cd-cor-t">Cor principal</h3>
            <div class="cd-cores" role="group" aria-labelledby="cd-cor-t">${D.cores.map((c) => `<button type="button" data-a="cor" data-v="${c.hex}" data-f="cor-${c.nome}" style="--c:${c.hex}" aria-pressed="${c.hex === l.cor}" aria-label="${c.nome}" title="${c.nome}"></button>`).join('')}</div>
            <button type="button" class="cd-bt sec" data-a="restaurar" data-f="restaurar"${igual() ? ' disabled' : ''}>Restaurar configuração inicial</button>
            <p class="cd-rod">Versão simplificada do editor de seções.</p>
          </div>
        </div>`);
      encaixa();
    },
    acao: {
      subir(v) { move(v, L().ordem.indexOf(v) - 1); if (!foca('sobe-' + v)) foca('desce-' + v); },
      descer(v) { move(v, L().ordem.indexOf(v) + 1); if (!foca('desce-' + v)) foca('sobe-' + v); },
      ocultar(v) { const o = L().ocultas; L().ocultas = o.includes(v) ? o.filter((x) => x !== v) : o.concat(v); anima(C.repinta); },
      cor(v) {
        // só a cor muda: sem redesenhar a prévia, a transição fica suave
        L().cor = v;
        document.querySelector('.cd .lj').style.setProperty('--cor', v);
        document.querySelectorAll('.cd-cores button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v));
        document.querySelector('.cd [data-f="restaurar"]').disabled = igual();
      },
      modo(v) { L().modo = v; C.repinta(); },
      restaurar() { anima(() => { C.S.loja = { ordem: D.secoes.map((s) => s.id), ocultas: [], cor: D.cores[0].hex, modo: 'pc' }; C.repinta(); }); foca('modo-pc'); C.anuncia('Configuração inicial restaurada.'); },
    },
  };

  const palco = document.querySelector('.cd-tela');
  palco.addEventListener('dragstart', (e) => {
    const li = e.target.closest && e.target.closest('.cd-secs li');
    if (!li) return;
    levando = li.dataset.id;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', levando);
    requestAnimationFrame(() => li.classList.add('leva'));
  });
  const marca = (li, depois) => palco.querySelectorAll('.cd-secs li').forEach((x) => { x.classList.toggle('antes', x === li && !depois); x.classList.toggle('depois', x === li && depois); });
  const embaixo = (li, e) => { const r = li.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; };
  palco.addEventListener('dragover', (e) => {
    const li = levando && e.target.closest('.cd-secs li');
    if (!li) return;
    e.preventDefault();
    marca(li, embaixo(li, e));
  });
  palco.addEventListener('drop', (e) => {
    const li = levando && e.target.closest('.cd-secs li');
    if (!li) return;
    e.preventDefault();
    const o = L().ordem;
    const de = o.indexOf(levando);
    let para = o.indexOf(li.dataset.id) + (embaixo(li, e) ? 1 : 0);
    if (para > de) para -= 1;
    const id = levando;
    levando = null;
    move(id, para);
  });
  palco.addEventListener('dragend', () => { levando = null; marca(null); palco.querySelectorAll('.leva').forEach((x) => x.classList.remove('leva')); });
})();

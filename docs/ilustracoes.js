/* Gera as ilustrações do site no estilo de docs/estilo.html e grava em dist/index.html.
   Uso: node docs/ilustracoes.js   (o site não precisa deste arquivo para rodar) */
const fs = require('fs'), path = require('path');
const ARQ = path.join(__dirname, '../dist/index.html');
/* isométrico: x para a direita, y para a esquerda, z para cima */
const U = 19, C = .866;
const n1 = (v) => String(+v.toFixed(1));
const XY = (x, y, z = 0) => [(x - y) * C * U, ((x + y) * .5 - z) * U];
const P = (x, y, z = 0) => XY(x, y, z).map(n1).join(' ');
const pol = (ps, c) => `<path class="${c}" d="M${ps.join('L')}Z"/>`;
const lin = (ps, c = 'l') => `<path class="${c}" d="M${ps.join('L')}"/>`;
const bloco = (x, y, z, w, d, h, c = 'f') => pol([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], c + ' b') + pol([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], c + ' c') + pol([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], c);
const naE = (Y, u0, u1, a, b, c) => pol([P(u0, Y, a), P(u1, Y, a), P(u1, Y, b), P(u0, Y, b)], c);
const naD = (X, v0, v1, a, b, c) => pol([P(X, v0, a), P(X, v1, a), P(X, v1, b), P(X, v0, b)], c);
const lE = (Y, u0, u1, z, c = 'q') => lin([P(u0, Y, z), P(u1, Y, z)], c);
const toldo = (x, Y, w, h, c = 'f', n = 4) => { const a = .5, q = .42; let s = pol([P(x, Y, h), P(x + w, Y, h), P(x + w, Y + a, h - q), P(x, Y + a, h - q)], c) + pol([P(x, Y + a, h - q), P(x + w, Y + a, h - q), P(x + w, Y + a, h - q - .16), P(x, Y + a, h - q - .16)], c + ' b'); for (let i = 1; i < n; i++) s += lin([P(x + w * i / n, Y, h), P(x + w * i / n, Y + a, h - q), P(x + w * i / n, Y + a, h - q - .16)], c === 'o' ? 'ol' : 'l'); return s; };
const loja = (x, y, w, d, h, t = 'f') => bloco(x, y, 0, w, d, h) + naE(y + d, x + w * .12, x + w * .4, 0, h * .56, 'f') + naE(y + d, x + w * .52, x + w * .9, h * .2, h * .56, 'f') + naD(x + w, y + d * .2, y + d * .8, h * .2, h * .62, 'f b') + toldo(x, y + d, w, h * .94, t);
const caixa = (x, y, z, s, c = 'o') => bloco(x, y, z, s, s, s * .8, c) + [.42, .58].map((k) => lin([P(x + s * k, y, z + s * .8), P(x + s * k, y + s, z + s * .8), P(x + s * k, y + s, z + s * .52)], c === 'o' ? 'ol' : 'l')).join('');
const piso = (a = -3, b = 3) => { let s = ''; for (let i = a; i <= b; i++) s += `M${P(i, a)}L${P(i, b)}M${P(a, i)}L${P(b, i)}`; return `<path class="q g" d="${s}"/>`; };
const anel = (x, y, r = .5, c = 'f') => { const [a, b] = XY(x, y); return `<ellipse class="${c}" cx="${n1(a)}" cy="${n1(b)}" rx="${n1(r * U * 1.22)}" ry="${n1(r * U * .71)}"/>`; };
const mv = (nome, h, d = null) => `<g class="mv ${nome}"${d ? ` style="--x:${n1(XY(...d)[0])}px;--y:${n1(XY(...d)[1])}px"` : ''}>${h}</g>`;
const predio = (x, y, w, dd, h) => { let s = bloco(x, y, 0, w, dd, h); for (let z = .6; z < h - .3; z += .72) s += naE(y + dd, x + w * .16, x + w * .44, z, z + .38, 'f') + naE(y + dd, x + w * .56, x + w * .84, z, z + .38, 'f') + naD(x + w, y + dd * .2, y + dd * .8, z, z + .38, 'f b'); return s; };
const cel = (x, y, h = 2.1) => bloco(x, y, 0, 1.1, .2, h) + naE(y + .2, x + .12, x + .98, .18, h - .18, 'f') + naE(y + .2, x + .24, x + .86, h * .5, h * .82, 'qf') + lE(y + .2, x + .24, x + .86, h * .37) + lE(y + .2, x + .24, x + .6, h * .24);
const bola = (de, ate, atraso = 0) => { const [a, b] = XY(...de), [c, d] = XY(...ate); return `<circle class="od mv viajar" r="3.2" cx="${n1(a)}" cy="${n1(b)}" style="--x:${n1(c - a)}px;--y:${n1(d - b)}px;--at:${atraso}s"/>`; };
const cilindro = (x, y, r, h, k = 3) => { const [a, b] = XY(x, y), rx = r * U * 1.22, ry = r * U * .71, H = h * U, e = (z, c = 'l') => `<path class="${c}" d="M${n1(a - rx)} ${n1(b - z)}A${n1(rx)} ${n1(ry)} 0 0 0 ${n1(a + rx)} ${n1(b - z)}"/>`; let s = `<path class="f b" d="M${n1(a - rx)} ${n1(b - H)}V${n1(b)}A${n1(rx)} ${n1(ry)} 0 0 0 ${n1(a + rx)} ${n1(b)}V${n1(b - H)}Z"/>`; for (let i = 1; i < k; i++) s += e(H * i / k); return s + `<ellipse class="f" cx="${n1(a)}" cy="${n1(b - H)}" rx="${n1(rx)}" ry="${n1(ry)}"/>`; };
/* painel em pé, de frente para a esquerda */
const painel = (x, Y, w, h, z = 0) => bloco(x, Y - .18, z, w, .18, h);
const janela = (x, Y, w, h, z = 0) => painel(x, Y, w, h, z) + lE(Y, x, x + w, z + h - .42, 'l') + [0, 1, 2].map((i) => { const [a, b] = XY(x + .25 + i * .24, Y, z + h - .21); return `<circle class="l" r="1.3" cx="${n1(a)}" cy="${n1(b)}"/>`; }).join('');
/* peça arredondada deitada (chave, botão, ficha): vai de x0 a x1, com raio r */
const pastilha = (x0, x1, y, r, z, h, c = 'f') => {
  const borda = (zz) => Array.from({ length: 49 }, (_, i) => { const t = i / 48 * 2 * Math.PI, cx = Math.cos(t) >= 0 ? x1 : x0; return XY(cx + r * Math.cos(t), y + r * Math.sin(t), zz); });
  const T = borda(z + h), B = borda(z), e = T.reduce((m, q, i) => (q[0] < T[m][0] ? i : m), 0), d = T.reduce((m, q, i) => (q[0] > T[m][0] ? i : m), 0);
  const q = (a) => a.map(n1).join(' ');
  return `<path class="${c} b" d="M${B.map(q).join('L')}Z"/><path class="${c} b" style="stroke:none" d="M${[T[e], T[d], B[d], B[e]].map(q).join('L')}Z"/>` + lin([q(T[e]), q(B[e])], c === 'o' ? 'ol' : 'l') + lin([q(T[d]), q(B[d])], c === 'o' ? 'ol' : 'l') + `<path class="${c}" d="M${T.map(q).join('L')}Z"/>`;
};
const svg = (vb, corpo) => `<svg class="il" viewBox="${vb}" aria-hidden="true">${corpo}</svg>`;

const VM = '-110 -92 220 186';
const modelos = {
  b2c: piso() + lin([P(1.3, -1.1), P(1.3, 1.9)], 'p') + loja(-.9, -2.9, 2.6, 1.7, 2.2) + anel(1.3, 2.1, .72) + anel(1.3, 2.1, .42, 'q') + mv('levar', caixa(.95, -.75, 0, .72), [0, 2.5]),
  b2b: piso() + predio(-3, -.6, 1.6, 1.6, 2.9) + lin([P(-1.4, .2), P(1.4, .2)], 'p') + mv('trocar', caixa(-1.3, .1, 0, .62), [1.15, 0]) + predio(1.4, -.6, 1.6, 1.6, 2.2),
  omni: piso() + ['-2.3,0', '0,-2.3', '0,2.6', '2.6,0'].map((p) => lin([P(0, 0), P(...p.split(',').map(Number))], 'p')).join('') + cel(-3.1, -.1) + caixa(-.4, -2.9, 0, .9, 'f') + loja(-1, -1, 2, 1.8, 1.9, 'o') + anel(0, 2.5, .46) + anel(2.5, 0, .46) + bola([0, 2.5], [0, 1.35]) + bola([2.5, 0], [1.15, 0], 2),
  marketplace: (() => { const b = (x, y, c = 'f') => bloco(x, y, 0, 1.2, .95, 1.15, c) + toldo(x, y + .95, 1.2, 1.12, c, 3); return piso() + bloco(-2.6, -2.6, -.35, 5.2, 5.2, .35) + [[-2.1, -2.1], [-.65, -2.1], [.8, -2.1], [-2.1, -.65]].map((p) => b(...p)).join('') + mv('erguer', b(-.65, -.65, 'o')) + [[.8, -.65], [-2.1, .8], [-.65, .8], [.8, .8]].map((p) => b(...p)).join(''); })(),
  atacado: (() => { let s = piso() + bloco(-1.9, -1.9, 0, 3.8, 3.8, .24); for (let z = 0; z < 3; z++) for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { if (z < 2 && x < 2 && y < 2 && z === 0) continue; if (z === 2 && (x + y > 2 || (x === 1 && y === 1) || (x === 2 && y === 0))) continue; s += bloco(-1.8 + x * 1.2, -1.8 + y * 1.2, .24 + z * .95, 1.2, 1.2, .95); } return s + mv('pousar', bloco(-.6, -.6, 2.14, 1.2, 1.2, .95, 'o') + lin([P(0, -.6, 3.09), P(0, .6, 3.09), P(0, .6, 2.75)], 'ol')); })(),
};

const VE = '-112 -108 224 167';
const etapas = [
  // 1. entender: a pilha de informações alimenta o plano do projeto
  piso() + lin([P(-.2, 1.9), P(1.9, 1.9), P(1.9, -.2)], 'p') + painel(.2, -1.2, 2.7, 3.5) + [0, 1, 2, 3].map((i) => { const z = 2.75 - i * .62; return naE(-1.2, .5, .8, z, z + .3, i === 1 ? 'o' : 'f') + lE(-1.2, 1.05, i % 2 ? 2.2 : 2.55, z + .15, 'l'); }).join('') + [0, 1, 2].map((i) => bloco(-2.2, .9, i * .24, 2, 2, .16)).join('') + mv('pousar', bloco(-2.2, .9, .72, 2, 2, .16, 'o') + [.5, .9, 1.3].map((k, i) => lin([P(-1.9, .9 + k + .05, .88), P(i === 2 ? -1.1 : -.55, .9 + k + .05, .88)], 'ol')).join('')),
  // 2. criar: a peça da marca entra no layout
  piso() + janela(-2.2, -.9, 4, 3.5) + naE(-.9, -1.95, 1.55, 1.75, 2.85, 'f') + lE(-.9, -1.7, -.5, 2.5, 'l') + lE(-.9, -1.7, -.9, 2.2) + naE(-.9, -1.95, -.9, .3, 1.5, 'f') + naE(-.9, .5, 1.55, .3, 1.5, 'f') + naE(-.9, -.72, .32, .3, 1.5, 'p') + mv('encaixar', naE(-.9, -.72, .32, .3, 1.5, 'o') + lE(-.9, -.52, .12, .62, 'ol'), [0, 2.6]) + cel(1.2, 1.7, 1.9),
  // 3. preparar: pagamento, estoque e frete ligados à mesma base; um módulo se encaixa
  piso() + lin([P(0, 0), P(-2.4, 0)], 'p') + lin([P(0, 0), P(0, 2.3)], 'p') + lin([P(0, 0), P(2.4, 0)], 'p') + cilindro(-2.4, .1, .62, 1.5) + bloco(-1, -1, 0, 2, 2, 1.75) + naE(1, -.75, .75, .95, 1.45, 'f') + [.3, .55].map((z) => lE(1, -.75, .75, z, 'l')).join('') + [.35, .65, .95, 1.25].map((z) => lin([P(1, -.7, z), P(1, .7, z)], 'l')).join('') + mv('pousar', bloco(-.75, -.75, 1.75, 1.5, 1.5, .42, 'o')) + caixa(-.5, 2, 0, .95, 'f') + bloco(1.9, -.55, 0, 1.5, 1, .12) + lin([P(1.9, -.2, .12), P(3.4, -.2, .12)], 'l') + lin([P(2.1, .2, .12), P(2.7, .2, .12)], 'l'),
  // 4. no ar: a chave do go-live liga, a loja acende e o monitor mostra a operação estável
  piso() + lin([P(-1, 1.2), P(-1, -1.6)], 'p') + janela(-2.7, -1.6, 3.5, 3.3)
    + mv('acender', naE(-1.6, -2.45, .55, 1.65, 2.65, 'f') + lE(-1.6, -2.2, -1.1, 2.3, 'l') + lE(-1.6, -2.2, -1.5, 2) + [-2.45, -1.42, -.39].map((x) => naE(-1.6, x, x + .94, .62, 1.45, 'f') + lE(-1.6, x, x + .62, .4)).join('') + (() => { const [a, b] = XY(.5, -1.6, 3.09); return `<circle class="od" r="2.4" cx="${n1(a)}" cy="${n1(b)}"/>`; })())
    + painel(1.1, -1.6, 2.1, 2.5) + naE(-1.6, 1.28, 3.02, .62, 2.3, 'f') + lE(-1.6, 1.28, 2.2, .32)
    + mv('firmar', lin([[1.4, 1.05], [1.58, 1.95], [1.78, .9], [1.97, 1.8], [2.15, 1.2], [2.32, 1.58], [2.48, 1.46], [2.9, 1.48]].map(([x, z]) => P(x, -1.6, z)), 'l'))
    + pastilha(-1.6, .2, 1.8, .72, 0, .3) + mv('ligar', pastilha(-1.6, .2, 1.8, .72, 0, .3, 'o')) + mv('virar', pastilha(.2, .2, 1.8, .5, .3, .22), [-1.8, 0])
    + (() => { const [a, b] = XY(-1, 1.05), [c, d] = XY(-1, -1.5); return `<circle class="od mv sinal" r="3" cx="${n1(a)}" cy="${n1(b)}" style="--x:${n1(c - a)}px;--y:${n1(d - b)}px"/>`; })(),
];

let s = fs.readFileSync(ARQ, 'utf8');
for (const [id, corpo] of Object.entries(modelos)) {
  const a = s.indexOf(`data-seg="${id}"`), b = s.indexOf('<svg', a), e = s.indexOf('</svg>', b) + 6;
  if (a < 0) throw id;
  s = s.slice(0, b) + svg(VM, corpo) + s.slice(e);
}
let i = 0;
s = s.replace(/(<div class="hz-ps-art">)<svg[\s\S]*?<\/svg>/g, (m, a) => a + svg(VE, etapas[i++]));
if (i !== 4) throw new Error('etapas: ' + i);
fs.writeFileSync(ARQ, s);
console.log('ok', Math.round(Object.values(modelos).concat(etapas).join('').length / 1024) + ' KB');

/* versões soltas, com estilo e movimento embutidos (brand book, apresentações) */
const css = fs.readFileSync(path.join(__dirname, '../dist/ilustra.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/var\(--logo-orange\)/g, '#f15a24').replace(/:is\(\.hz-seg-tab\.is-on,\.hz-ps\.is-on\) /g, '.il ').replace(/\.is-on /g, '.il ')
  .split('\n').filter((l) => l && !/hz-/.test(l)).join('');
const DIR = path.join(__dirname, 'ilustracoes');
fs.mkdirSync(DIR, { recursive: true });
const solto = (nome, vb, corpo) => { const [, , w, h] = vb.split(' '); fs.writeFileSync(path.join(DIR, nome + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" class="il" width="${w * 2}" height="${h * 2}" viewBox="${vb}"><style>${css}</style>${corpo}</svg>`); };
for (const [id, corpo] of Object.entries(modelos)) solto(id, VM, corpo);
['entender', 'criar', 'preparar', 'no-ar'].forEach((n, k) => solto('etapa-' + (k + 1) + '-' + n, VE, etapas[k]));

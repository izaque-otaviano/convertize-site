"""Peças comuns das páginas por segmento: ícones, linhas, fases, perguntas e a casca
(cabeçalho, contato e rodapé copiados de dist/index.html). Usada por moda.py e beleza.py."""
import re, json, os, time
AQUI = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(AQUI, '..', 'dist')
H = open(os.path.join(D, 'index.html'), encoding='utf8').read()
V = str(int(time.time()))
# Ícones das demonstrações: Lucide (docs/lucide, ISC) em linha de 0,7px. `face` diz quais traços
# fechados recebem cor; `extra` desenha uma face à parte quando o ícone não tem contorno fechado.
APELIDO = {'loja': 'store', 'caixa': 'package', 'sacola': 'shopping-bag', 'lupa': 'search'}
def _traços(n):
    s = open(os.path.join(AQUI, 'lucide', n + '.svg'), encoding='utf8').read()
    return re.findall(r'<(?:path|circle|rect|line|ellipse|polyline)\b[^>]*?/>', s)
# Padrão dos ícones de objeto: corpo branco e um detalhe em laranja claro, desenhados à parte,
# sem traço, por baixo do ícone e sempre dentro do contorno. Ícones de controle (check, seta,
# busca, sinal) ficam só no traço.
_b = lambda d: '<path class="f fo" d="%s"/>' % d
_d = lambda d: '<path class="f fo d" d="%s"/>' % d
PADRAO = {
 'store': _b('M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05Z') + _d('M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244Z'),
 'package': _b('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73Z') + _d('M3.29 7 12 2.2 20.71 7 12 12Z'),
 'shopping-bag': _b('M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8Z') + _d('M3.103 6.034h17.794L18.6 2.8A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8Z'),
 'id-card': _b('M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z') + _d('M6 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0Z'),
 'pill': _b('m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z') + _d('M8.5 8.5l5-5a4.95 4.95 0 0 1 7 7l-5 5Z'),
 'user-plus': _b('M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z') + _d('M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2Z'),
 'package-search': _b('M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l.98-.56Z') + _d('M16 16.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0Z'),
 'ticket-percent': _b('M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z') + _d('M7.8 9a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0ZM13.8 15a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0Z'),
 'warehouse': _b('M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z') + _d('M6 10a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v11H6Z'),
 'user-check': _b('M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z') + _d('M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2Z'),
 'tag': _b('M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42Z') + _d('M5.5 7.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z'),
 'map-pin': _b('M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0Z') + _d('M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0Z'),
 'shield-check': _d('M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z'),
 'credit-card': _b('M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z') + _d('M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3H2Z'),
 'wallet': _b('M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2Z') + _d('M18 12h3v4h-3a2 2 0 0 1 0-4Z'),
 'qr-code': _d('M4 3h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z') + _b('M17 3h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z') + _b('M4 16h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z'),
 'plug-zap': _d('M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z'),
 'microwave': _b('M4 4h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z') + _d('M7 8h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z'),
 'tv': _b('M4 7h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z') + _d('M5 10h14v9H5Z'),
 'refrigerator': _b('M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z') + _d('M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4H5Z'),
 'washing-machine': _b('M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z') + _d('M7 13a5 5 0 1 0 10 0 5 5 0 1 0-10 0Z'),
 'sofa': _d('M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5Z') + _b('M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0Z'),
 'armchair': _d('M5 11V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5Z') + _b('M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0Z'),
 'lamp-floor': _d('M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629Z'),
 'milk': _b('M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2Z') + _d('M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z'),
 'cup-soda': _b('m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8Z') + _d('M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0l-.71 5.28a2 2 0 0 1-2 1.72H9.75a2 2 0 0 1-2-1.72Z'),
 'coffee': _b('M4 8h13v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1Z') + _d('M4 8h13v3H3V9a1 1 0 0 1 1-1Z'),
 'egg': _b('M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12Z') + _d('M4.25 16.5a8 8 0 0 0 15.5 0Z'),
 'banana': _d('M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z'),
 'croissant': _b('M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676Z') + _d('M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42Z') + _d('M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14Z'),
 'wheat': ''.join(_b(d) for d in ['M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z', 'M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z', 'M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z',
           'M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z', 'M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z', 'M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z']) + _d('M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z'),
 'file-text': _b('M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2Z') + _d('M14 2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8h-5a1 1 0 0 1-1-1Z'),
 'truck': _b('M4 4h8a2 2 0 0 1 2 2v12H3a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2Z') + _d('M14 8h3.52a1 1 0 0 1 .78.376l3.48 4.35a1 1 0 0 1 .22.624V17a1 1 0 0 1-1 1h-7Z') + _b('M5 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z') + _b('M15 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z'),
 'message-circle': _d('M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719Z'),
 'smartphone': _b('M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z') + _d('M8 4.5h8V16H8Z'),
 'building-2': _b('M4 10h2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z') + _d('M10 21v-3a2 2 0 0 1 4 0v3Z'),
 'users': _b('M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z') + _d('M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2Z'),
 'clipboard-list': _b('M6 4h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z') + _d('M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z'),
 'bell': _b('M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326Z') + _d('M10.268 21a2 2 0 0 0 3.464 0Z'),
 'globe': _b('M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Z') + _d('M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20Z'),
 'layout-template': _d('M4 3h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z') + _b('M4 14h7a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z') + _b('M17 14h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z'),
 'citrus': _d('M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04Z'),
 'dog': _b('M4.4 11.2C4 12.3 4 13.4 4 14.6 4 18.7 7.6 21 12 21s8-2.3 8-6.4c0-1.2-.2-2.3-.5-3.3C18.6 7.6 15.6 5.3 12 5.3S5.4 7.8 4.4 11.2Z') + _d('M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235Z') + _d('M15.761 8.5c.384 1.05.978 2.028 2.239 2.5 1.931.722 3.576-.297 3.656-1 .113-.994-1.177-6.53-4-7C15.844 2.679 14 3.887 14 5.277Z'),
 'cat': _b('M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5Z') + _d('M4.6 4.4c1.2-.2 3 .5 4.3 1.6L5.7 8.4Z') + _d('M19.4 4.4c-1.2-.2-3 .5-4.3 1.6l3.2 2.4Z'),
 'bird': _b('M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3Z') + _d('M7 18a6 6 0 0 0 3.84-10.61L3.4 18Z'),
 'fish': _b('M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4Z') + _b('M16.01 17.93l-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98Z') + _d('M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33Z') + _b('M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z'),
 'rabbit': _d('M20 8.54V4a2 2 0 1 0-4 0v3Z') + _b('M7.612 12.524a3 3 0 1 0-1.6 4.3Z') + _b('M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3Z'),
}
def ic(n, face=(), extra='', cls='lu', padrao=True):
    nome = APELIDO.get(n, n)
    if padrao and not extra and not face and nome in PADRAO:
        extra = PADRAO[nome]
    out = [extra] if extra else []
    for k, e in enumerate(_traços(APELIDO.get(n, n))):
        e = re.sub(r'\s+', ' ', e).replace(' />', '/>')
        out.append(e.replace('<', '<', 1)[:-2] + (' class="f"/>' if k in face else '/>'))
    return '<svg class="%s" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % (cls, ''.join(out))
IC = {}
# marcador de lista do texto: ícone de interface do site, então Carbon
marca = '<span class="cv-ic" style="--i:var(--ic-checkmark)" aria-hidden="true"></span>'
mais = '<span class="cv-ic" style="--i:var(--ic-add)" aria-hidden="true"></span>'

def linha(id, tit, txt, itens, arte, cls=''):
    return '''<div class="md-l %s">
      <div class="md-tx"><h3>%s</h3><p>%s</p><ul>%s</ul></div>
      <div class="md-arte md-%s" aria-hidden="true">%s</div>
    </div>''' % (cls, tit, txt, ''.join('<li>%s%s</li>' % (marca, i) for i in itens), id, arte)

def il(nome):
    s = open(os.path.join(D, '..', 'docs', 'ilustracoes', nome + '.svg'), encoding='utf8').read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    return '<svg class="il" viewBox="%s" aria-hidden="true">%s</svg>' % (vb, re.search(r'</style>(.*)</svg>', s, re.S).group(1))


fases = lambda F: '<ol class="md-f">%s</ol>' % ''.join('<li><span>Fase %d</span><h3>%s</h3><p><b>%s.</b> %s</p><div>%s</div></li>' % (k + 1, a, b, c, il(i)) for k, (a, b, c, i) in enumerate(F))
# ---------- telas prontas para os cartões (animadas por segmento.js quando a grade tem data-auto) ----------
_ck = lambda: ic('check')
_h = lambda t, s: '<p class="ui-h"><b>%s</b><small>%s</small></p>' % (t, s)
def _rw(r, extra=''):
    i, n, s, d = r[0], r[1], r[2], r[3]
    out = (' data-out="%s"' % r[4]) if len(r) > 4 and r[4] else ''
    return '<li class="ui-rw%s" data-r%s%s>%s<span><b>%s</b>%s</span>%s</li>' % ('' if i else ' si', out, extra, '<i>%s</i>' % ic(i) if i else '', n, '<small>%s</small>' % s if s else '', '<strong>%s</strong>' % d if d else '')
def t_sel(tit, sub, rows):
    """lista em que a escolha passa de linha em linha; row = (icone|'', nome, sub, direita[, frase de resultado])"""
    nota = '<p class="ui-nt"><i>%s</i><span data-o></span></p>' % _ck() if any(len(r) > 4 and r[4] for r in rows) else ''
    return '<div class="bt-ui ui" data-ui="sel">%s<ul class="ui-ls">%s</ul>%s</div>' % (_h(tit, sub), ''.join(_rw(r) for r in rows), nota)
def t_seq(tit, sub, etapas, total=None):
    """etapas que vão sendo concluídas; etapa = (nome, sub)"""
    tt = '<p class="ui-tt"><span>%s</span><b>%s</b></p>' % total if total else ''
    return '<div class="bt-ui ui" data-ui="seq">%s<ul class="ui-ls ui-et">%s</ul>%s</div>' % (_h(tit, sub), ''.join('<li class="ui-rw" data-r><i>%s</i><span><b>%s</b><small>%s</small></span></li>' % (_ck(), n, s) for n, s in etapas), tt)
def t_bar(tit, sub, estados, rot=None, extra=''):
    """barra que enche; estado = (porcentagem, frase, concluído?, valor)"""
    tt = '<p class="ui-tt"><span>%s</span><b data-v></b></p>' % rot if rot else ''
    return "<div class=\"bt-ui ui\" data-ui=\"bar\" data-st='%s'>%s<p class=\"ui-pg\"><u><u></u></u><span></span></p>%s%s</div>" % (json.dumps(estados, ensure_ascii=False), _h(tit, sub), extra, tt)
def t_tog(a, b, linhas, tit=''):
    """chave de duas opções; linha = (rótulo, valor em A, valor em B)"""
    return '<div class="bt-ui ui" data-ui="tog">%s<p class="ui-sg"><span>%s</span><span>%s</span></p><div style="margin-top:10px">%s</div></div>' % (tit, a, b, ''.join('<p class="ui-kv"><span>%s</span><b data-a="%s" data-b="%s"></b></p>' % x for x in linhas))
def t_msg(tit, sub, rows, msgs, total=None):
    """linhas fixas e uma pilha de avisos que se alternam; msg = (título, sub)"""
    tt = '<p class="ui-tt"><span>%s</span><b>%s</b></p>' % total if total else ''
    ls = '<ul class="ui-ls">%s</ul>' % ''.join(_rw(r).replace(' data-r', '') for r in rows) if rows else ''
    return '<div class="bt-ui ui" data-ui="msg">%s%s%s<div class="ui-ms">%s</div></div>' % (_h(tit, sub), ls, tt, ''.join('<p><i>%s</i><span><b>%s</b><small>%s</small></span></p>' % (_ck(), x, y) for x, y in msgs))
def t_add(tit, sub, rows, totais, rot):
    """linhas que entram uma a uma; totais[n] é o valor com n linhas"""
    return "<div class=\"bt-ui ui\" data-ui=\"add\" data-tot='%s'>%s<ul class=\"ui-ls\">%s</ul><p class=\"ui-tt\"><span>%s</span><b data-v></b></p></div>" % (json.dumps(totais, ensure_ascii=False), _h(tit, sub), ''.join(_rw(r) for r in rows), rot)
fone = lambda tela: '<div class="ui-fone"><div class="ui-tela"><p class="ui-sb"><b>9:41</b><i></i><span></span></p>%s</div></div>' % tela

# cartões do dia a dia: (chave, começo em preto, resto em cinza, demonstração, 'lg' para os largos e/ou 'cor')
quadros = lambda Q, rot, auto=False: '<div class="dd"%s aria-label="%s">%s</div>' % (' data-auto' if auto else '', rot, ''.join(
    '<article class="bt-q q-%s %s"><h3><b>%s</b> %s</h3><div class="bt-d" aria-hidden="true">%s</div></article>' % (k, c, a, b, d) for k, a, b, d, c in Q))
capacidades = lambda C: '<dl class="md-cap">%s</dl>' % ''.join('<div><dt><i><span class="cv-ic" style="--i:var(--ic-%s)" aria-hidden="true"></span></i>%s</dt><dd>%s</dd></div>' % x for x in C)
perguntas = lambda Q: '<div class="cv-acc">%s</div>' % ''.join('<details><summary>%s %s</summary><p>%s</p></details>' % (q, mais, a) for q, a in Q)

def monta(nome, titulo, desc, corpo, faq, contato_h, contato_p, zap=False, arq=None):
    arq = arq or nome
    ct = H[H.index('<section class="cv-section hz-ct"'):]; ct = ct[:ct.index('</section>') + 10]
    ct = re.sub(r'(<h2 class="hz-ct-h"[^>]*>).*?(</h2>)', lambda m: m[1] + contato_h + m[2], ct, flags=re.S)
    ct = re.sub(r'(</h2>\s*<p>).*?(</p>)', lambda m: m[1] + contato_p + m[2], ct, count=1, flags=re.S)
    topo = (H[H.index('<a class="cv-skip"'):H.index('<div class="xm-backdrop"')] + '<div class="xm-backdrop" aria-hidden="true"></div>\n').replace('href="#inicio"', 'href="index.html"')
    fim = H[H.index('<footer class="cv-footer'):H.index('</footer>') + 9]
    fim = re.sub(r'href="#(?!contato)([^"]*)"', r'href="index.html#\1"', fim).replace('index.html#inicio', 'index.html')
    barra = H[H.index('<div class="hz-bar">'):H.index('</body>')]
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}, ensure_ascii=False)
    folha = lambda n: re.search(r'%s\?v=\d+' % re.escape(n), H).group(0)
    extra_css, extra_js = (('demo/filme.css', 'demo/zap.css'), ('demo/icones.js', 'demo/cenas.js', 'demo/zap.js')) if zap else ((), ())
    css = [folha(n) for n in ('cv3.css', 'home-v3.css', 'ilustra.css', 'reference-opening.css') + extra_css] + ['segmento.css?v=' + V, arq + '.css?v=' + V]
    js = [folha(n) for n in ('cv3.js', 'home-v3.js', 'menu-v3.js') + extra_js] + ['segmento.js?v=' + V, arq + '.js?v=' + V]
    cab = '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>%s</title>\n<meta name="description" content="%s">\n<link rel="icon" href="assets/convertize-logo.svg">\n%s\n%s\n<script type="application/ld+json">%s</script>\n</head>\n<body>\n' % (titulo, desc, '\n'.join('<link rel="stylesheet" href="%s">' % x for x in css), '\n'.join('<script defer src="%s"></script>' % x for x in js), ld)
    corpo = corpo.replace('@@ZAP@@', zap_html())
    open(os.path.join(D, nome + '.html'), 'w', encoding='utf8').write(cab + topo + corpo.replace('@@CONTATO@@', ct) + fim + '\n' + barra + '</body>\n</html>\n')
    print('ok', nome + '.html')

def zap_html():
    """Os dois celulares da Loja WhatsApp, iguais aos da home (animados por demo/zap.js)."""
    z = H[H.index('<div class="zsec">'):]
    return z[:z.index('<div class="hz-news-c">')].rstrip()

"""Gera as capas dos posts (1200x630) no modelo único do site AJAX.

Uso: python3 -I scripts/capas.py [arquivo.md]   (dentro da pasta site/; com arquivo, só a capa dele)

Lê o título, a categoria e a posição (coverFen) de cada post em
src/content/blog/<idioma>/*.md e grava public/capas/<key>-<idioma>.png.
A mesma imagem aparece no topo do post, na lista de posts e no
compartilhamento em redes sociais. Também gera public/img/og-padrao.png.
"""
import os
import re
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, 'node_modules/@fontsource/plus-jakarta-sans/files')
PIECES = os.path.join(ROOT, 'public/pieces')
OUT = os.path.join(ROOT, 'public/capas')

INK = (13, 13, 13)
ORANGE = (240, 110, 52)
ORANGE_TEXT = (176, 68, 26)
LIGHT = (239, 217, 178)
DARK = (178, 135, 97)
MARK_L = (243, 227, 138)
MARK_D = (210, 181, 84)
PAPER = (255, 255, 255)
SOFT = (243, 243, 241)

CATS = {
    'primeiros-passos': {'pt': 'Primeiros passos', 'en': 'First steps', 'es': 'Primeros pasos'},
    'aberturas': {'pt': 'Aberturas', 'en': 'Openings', 'es': 'Aperturas'},
    'taticas-e-treino': {'pt': 'Táticas e treino', 'en': 'Tactics and training', 'es': 'Táctica y entrenamiento'},
    'partidas-e-historia': {'pt': 'Partidas e história', 'en': 'Games and history', 'es': 'Partidas e historia'},
    'desafios': {'pt': 'Desafio do dia', 'en': 'Daily challenge', 'es': 'Desafío del día'},
    'noticias': {'pt': 'Notícias', 'en': 'News', 'es': 'Noticias'},
    'escola-e-familia': {'pt': 'Xadrez na escola e em família', 'en': 'Chess at school and at home', 'es': 'Ajedrez en la escuela y en familia'},
}
PILLAR = {'pt': 'Guia completo', 'en': 'Complete guide', 'es': 'Guía completa'}


def font(weight, size):
    return ImageFont.truetype(os.path.join(FONTS, f'plus-jakarta-sans-latin-{weight}-normal.woff2'), size)


def frontmatter(path):
    text = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---', text, re.S)
    if not m:
        raise ValueError(f'sem frontmatter: {path}')
    data = {}
    for line in m.group(1).split('\n'):
        mm = re.match(r'^(\w+):\s*(.*)$', line)
        if not mm:
            continue
        k, v = mm.groups()
        v = v.strip()
        if v.startswith('"') and v.endswith('"'):
            v = v[1:-1]
        data[k] = v
    sq = re.findall(r'"([a-h][1-8])"', data.get('coverSquares', ''))
    data['squares'] = sq
    return data


def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        test = (cur + ' ' + w).strip()
        if draw.textlength(test, font=fnt) <= width:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def board(fen, squares, size, flip=False):
    sq = size // 8
    img = Image.new('RGB', (sq * 8, sq * 8))
    d = ImageDraw.Draw(img)
    marks = set(squares)
    for r in range(8):
        for f in range(8):
            light = (f + (7 - r)) % 2 == 1
            name = 'abcdefgh'[7 - f] + str(r + 1) if flip else 'abcdefgh'[f] + str(8 - r)
            col = (MARK_L if light else MARK_D) if name in marks else (LIGHT if light else DARK)
            d.rectangle([f * sq, r * sq, f * sq + sq, r * sq + sq], fill=col)
    rows = fen.split()[0].split('/')
    if flip:
        rows = [row[::-1] for row in reversed(rows)]
    for r, row in enumerate(rows):
        f = 0
        for ch in row:
            if ch.isdigit():
                f += int(ch)
                continue
            code = ('w' if ch.isupper() else 'b') + ch.lower()
            p = Image.open(os.path.join(PIECES, f'{code}.webp')).convert('RGBA').resize((sq - 6, sq - 6), Image.LANCZOS)
            img.paste(p, (f * sq + 3, r * sq + 3), p)
            f += 1
    return img


def cover(title, label, fen, squares, out, flip=False, leve=False):
    W, H = 1200, 630
    img = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, 640, H], fill=PAPER)
    d.rectangle([640, 0, W, H], fill=SOFT)
    b = board(fen, squares, 480, flip)
    shadow = Image.new('RGB', (b.width + 16, b.height + 16), (222, 222, 218))
    img.paste(shadow, (680 + 8, 75 + 12))
    img.paste(b, (680, 75))
    d.rectangle([64, 70, 64 + 70, 76], fill=ORANGE)
    d.text((64, 96), label.upper(), font=font(700, 24), fill=ORANGE_TEXT)
    size = 62
    while True:
        fnt = font(800, size)
        lines = wrap(d, title, fnt, 540)
        if len(lines) <= 4 or size <= 44:
            break
        size -= 4
    y = 144
    for line in lines:
        d.text((64, y), line, font=fnt, fill=INK)
        y += int(size * 1.16)
    logo = Image.open(os.path.join(ROOT, 'public/img/logo-icone.png')).convert('RGBA')
    logo.thumbnail((96, 74), Image.LANCZOS)
    img.paste(logo, (64, H - 64 - logo.height), logo)
    d.text((64 + logo.width + 16, H - 64 - logo.height + 6), 'CLUBE DE XADREZ', font=font(700, 16), fill=ORANGE_TEXT)
    d.text((64 + logo.width + 16, H - 64 - logo.height + 26), 'AJAX', font=font(800, 34), fill=INK)
    if leve:  # 1 capa por dia: 64 cores bastam e o repositório cresce menos
        img = img.quantize(64, dither=Image.Dither.NONE)
    img.save(out, optimize=True)


def uma(path):
    fm = frontmatter(path)
    out = os.path.join(OUT, f"{fm['key']}-{fm['lang']}.png")
    cover(fm['title'], CATS[fm['category']][fm['lang']], fm['coverFen'], fm['squares'], out, fm.get('coverFlip') == 'true', True)
    print(out)


def main():
    os.makedirs(OUT, exist_ok=True)
    if len(sys.argv) > 1:
        return uma(sys.argv[1])
    base = os.path.join(ROOT, 'src/content/blog')
    n = 0
    for lang in ('pt', 'en', 'es'):
        folder = os.path.join(base, lang)
        if not os.path.isdir(folder):
            continue
        for name in sorted(os.listdir(folder)):
            if not name.endswith('.md'):
                continue
            fm = frontmatter(os.path.join(folder, name))
            label = PILLAR[lang] if fm.get('pillar') == 'true' else CATS[fm['category']][lang]
            cover(fm['title'], label, fm['coverFen'], fm['squares'], os.path.join(OUT, f"{fm['key']}-{lang}.png"))
            n += 1
    cover('Jogue, treine e evolua no xadrez', 'Clube de xadrez online', 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', [], os.path.join(ROOT, 'public/img/og-padrao.png'))
    print(f'{n} capas geradas')


if __name__ == '__main__':
    sys.exit(main())

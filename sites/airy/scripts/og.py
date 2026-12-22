# 两张分享图 1200×630：左边图标、标题和一句话，右边积木墙，主窗口压在上面。
# 用法：uv run --with pillow --with fonttools --with brotli python sites/airy/scripts/og.py
from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

site = Path(__file__).resolve().parent.parent
W, H, S = 1200, 630, 2  # 先画两倍大再缩小，边缘更干净
INK, BODY = '#0f1f47', '#46547a'
BLUE, SKY, PALE, YELLOW = '#1b5cf6', '#8accff', '#e4f0ff', '#ffc93c'

# 文案取自 src/content.ts，那边改了这里跟着改
COPY = {
    'en': (['AI writes fast.', 'You can keep up'], 'A light Git client for Mac'),
    'zh': (['AI 写得飞快，', '你也看得过来'], 'Mac 上的轻量 Git 客户端'),
}


def face(path, size, **axes):
    font = TTFont(path)
    if axes:
        instantiateVariableFont(font, axes, inplace=True)
    font.flavor = None
    data = BytesIO()
    font.save(data)
    data.seek(0)
    return ImageFont.truetype(data, size * S)


inter = site / 'public/fonts/inter-latin.woff2'
heavy = [face(inter, 62, wght=800, opsz=32), face(site / 'src/assets/fonts/heading-800.woff2', 62)]
plain = [face(inter, 25, wght=450, opsz=20), ImageFont.truetype('/System/Library/Fonts/Hiragino Sans GB.ttc', 25 * S)]


# 西文用 Inter，汉字用中文字体，逐段接着画
def write(draw, x, y, text, fonts, fill, spacing=0.0):
    for ch in text:
        font = fonts[ord(ch) > 0x2E80]
        draw.text((x, y), ch, font=font, fill=fill, anchor='ls')
        x += font.getlength(ch) + spacing * font.size


# 圆，或朝某个角张开的扇形（另外三个角带一点圆角）
def block(card, shape, x, y, u, color):
    size = round(u * 0.972)
    mask = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(mask)
    if shape == 'o':
        draw.ellipse((0, 0, size, size), fill=255)
    else:
        draw.rounded_rectangle((0, 0, size, size), u * 0.06, fill=255)
        cx, cy = {'tl': (size, size), 'tr': (0, size), 'bl': (size, 0), 'br': (0, 0)}[shape]
        fan = Image.new('L', (size, size), 0)
        ImageDraw.Draw(fan).ellipse((cx - size, cy - size, cx + size, cy + size), fill=255)
        mask = ImageChops.multiply(mask, fan)
    card.paste(color, (round(x + u * 0.014), round(y + u * 0.014)), mask)


for lang, (lines, tagline) in COPY.items():
    card = Image.new('RGB', (W * S, H * S), 'white')
    draw = ImageDraw.Draw(card)
    u = 178 * S
    for shape, x, y, color in [('br', 0, 0, PALE), ('tl', 1, 0, BLUE), ('o', 2, 0, YELLOW), ('tr', 0, 1, BLUE), ('bl', 1, 1, SKY), ('br', 2, 1, BLUE), ('tl', 2, 2, SKY), ('tr', 2, 3, BLUE)]:
        block(card, shape, W * S - (3 - x) * u, y * u, u, color)

    icon = Image.open(site / 'src/assets/icon.png').convert('RGBA').resize((112 * S, 112 * S), Image.LANCZOS)
    card.paste(icon, (62 * S, 62 * S), icon)
    for i, line in enumerate(lines):
        write(draw, 72 * S, (258 + i * 80) * S, line, heavy, INK, -0.02)
    write(draw, 74 * S, 392 * S, tagline, plain, BODY)

    win = Image.open(site / f'src/assets/media/{lang}/win-group.webp').convert('RGBA').resize((800 * S, 500 * S), Image.LANCZOS)
    x, y = 612 * S, 268 * S
    shadow = Image.new('RGBA', card.size, (15, 31, 71, 0))
    shadow.paste((15, 31, 71, 90), (x + 20 * S, y + 26 * S, x + 800 * S, y + 500 * S))
    shadow = shadow.filter(ImageFilter.GaussianBlur(26 * S))
    card.paste(shadow, (0, 0), shadow)
    card.paste(win, (x, y), win)

    out = site / f'public/og/{lang}.png'
    out.parent.mkdir(exist_ok=True)
    card.resize((W, H), Image.LANCZOS).save(out, optimize=True)
    print(out.name, out.stat().st_size)

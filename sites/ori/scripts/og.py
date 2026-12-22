# 两张分享图 1200×630：左边图标、标题和一句话，右边一台手机，和首屏同一套底色。
# 用法：uv run --with pillow python sites/ori/scripts/og.py
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

site = Path(__file__).resolve().parent.parent
W, H, S = 1200, 630, 2  # 先画两倍大再缩小，边缘更干净
INK, DIM, BLUE = '#1c1f26', '#5a6170', '#0087ff'

# 文案取自 src/content.ts，那边改了这里跟着改
COPY = {
    'en': (['Think it,', 'note it, done'], ['Type it, say it, snap it.', 'iPhone, Apple Watch and Mac.']),
    'zh': (['想到就记，', '一下就好'], ['打字、说话、拍照，马上记下。', 'iPhone、Apple Watch、Mac。']),
}


def face(lang, size, weight):
    if lang == 'zh':
        path = next(Path('/System/Library/AssetsV2').glob('com_apple_MobileAsset_Font*/*/AssetData/PingFang.ttc'))
        font = ImageFont.truetype(str(path), size * S, index={400: 3, 600: 11}[weight])
        assert font.getname() == ('PingFang SC', {400: 'Regular', 600: 'Semibold'}[weight]), font.getname()
        return font
    font = ImageFont.truetype('/System/Library/Fonts/SFNS.ttf', size * S)
    # 轴的顺序：宽度、光学尺寸、GRAD、字重
    font.set_variation_by_axes([{b'Width': 100, b'Optical Size': 28, b'GRAD': 400, b'Weight': weight}[a['name']] for a in font.get_variation_axes()])
    return font


def shadow(card, mask, x, y, dy, blur, alpha):
    layer = Image.new('L', card.size, 0)
    layer.paste(mask, (x, y + dy * S))
    layer = layer.filter(ImageFilter.GaussianBlur(blur * S)).point(lambda v: v * alpha // 255)
    card.paste('#162238', (0, 0), layer)


def rounded(size, r):
    mask = Image.new('L', size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), r, fill=255)
    return mask


for lang, (title, text) in COPY.items():
    card = Image.new('RGB', (W * S, H * S), '#f5f6f8')
    # 底部透上来的一团淡蓝
    glow = Image.new('L', card.size, 0)
    ImageDraw.Draw(glow).ellipse((560 * S, 330 * S, 1320 * S, 1000 * S), fill=255)
    card.paste('#d3e6fc', (0, 0), glow.filter(ImageFilter.GaussianBlur(110 * S)))
    draw = ImageDraw.Draw(card)

    icon = Image.open(site / 'src/assets/icon.webp').convert('RGB').resize((104 * S, 104 * S), Image.LANCZOS)
    mask = rounded(icon.size, round(104 * S * .225))
    shadow(card, mask, 84 * S, 104 * S, 12, 16, 60)
    card.paste(icon, (84 * S, 104 * S), mask)

    head, body = face(lang, 76, 600), face(lang, 27, 400)
    for i, line in enumerate(title):
        draw.text((80 * S, (318 + i * 92) * S), line, font=head, fill=INK, anchor='ls')
    x = 80 * S + head.getlength(title[-1]) + 10 * S
    draw.rounded_rectangle((x, 344 * S, x + 6 * S, 420 * S), 3 * S, fill=BLUE)
    for i, line in enumerate(text):
        draw.text((82 * S, (478 + i * 42) * S), line, font=body, fill=DIM, anchor='ls')

    # 手机：外壳 454×908，屏幕在 (26,17) 大小 402×874
    z, left, top = 1.0 * S, 672 * S, 66 * S
    frame = Image.open(site / 'src/assets/frame.webp').convert('RGBA').resize((round(454 * z), round(908 * z)), Image.LANCZOS)
    screen = Image.open(site / f'src/assets/{lang}/list.webp').convert('RGB').resize((round(402 * z), round(874 * z)), Image.LANCZOS)
    phone = Image.new('RGBA', frame.size, (0, 0, 0, 0))
    phone.paste(screen, (round(26 * z), round(17 * z)), rounded(screen.size, round(62 * z)))
    ImageDraw.Draw(phone).rounded_rectangle((round(165 * z), round(28 * z), round(289 * z), round(64 * z)), round(18 * z), fill='#000')
    phone.alpha_composite(frame)
    shadow(card, phone.getchannel('A'), left, top, 28, 26, 70)
    card.paste(phone, (left, top), phone)

    out = site / f'public/og/{lang}.png'
    out.parent.mkdir(exist_ok=True)
    card.resize((W, H), Image.LANCZOS).save(out, optimize=True)
    print(out.name, out.stat().st_size)

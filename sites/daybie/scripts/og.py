# 三语分享图 1200×630：留白海岸原画做底，左上图标、名字和一句话，啾啾走在地平线上。
# 用法：uvx --with pillow python sites/daybie/scripts/og.py（Daybie 仓库需要在 ~/code 下）
# sharp 在 macOS 上用不了指定的字体文件，所以这张图用 Pillow 画。
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

repo = Path.home() / 'code/Daybie'
site = Path(__file__).resolve().parent.parent
out = site / 'public/og'
out.mkdir(parents=True, exist_ok=True)

W, H = 1200, 630
INK, BROWN = '#503324', '#90603d'
font = str(repo / 'iOS/Fonts/DaybiePost-Bold.ttf')

# 文案取自 src/content.ts 的 name 和 title，那边改了这里跟着改
copy = {
    'en': ('Daybie', ['Countdowns and letters', 'to your future self']),
    'zh': ('啾啾倒数日', ['记下期待的日子，', '给未来的自己写信']),
    'ja': ('Daybie', ['大切な日までのカウントダウンと、', '未来の自分への手紙']),
}

# 原画按高度缩到 630，取右边有山、电车、海和灯塔的一段；地平线落在 y≈484
coast = Image.open(repo / 'design/啾啾原画/送信之旅/留白海岸.png').convert('RGB')
coast = coast.resize((round(coast.width * H / coast.height), H), Image.LANCZOS)
base = coast.crop((coast.width - W, 0, coast.width, H))

icon = Image.open(site / 'src/assets/icon.png').convert('RGBA').resize((88, 88), Image.LANCZOS)
mask = Image.new('L', icon.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 87, 87), radius=20, fill=255)
icon.putalpha(mask)

pip = Image.open(site / 'src/assets/story/walk.png').convert('RGBA').resize((132, 132), Image.LANCZOS)

for lang, (name, lines) in copy.items():
    card = base.copy()
    card.paste(icon, (96, 96), icon)
    card.paste(pip, (150, 370), pip)
    draw = ImageDraw.Draw(card)
    draw.text((204, 140), name, font=ImageFont.truetype(font, 46), fill=BROWN, anchor='lm')
    size = 46 if lang == 'ja' else 54
    tagline = ImageFont.truetype(font, size)
    for i, line in enumerate(lines):
        draw.text((96, 228 + i * size * 1.4), line, font=tagline, fill=INK, anchor='lt')
    card.save(out / f'{lang}.jpg', quality=86, optimize=True, progressive=True)
    print(lang, (out / f'{lang}.jpg').stat().st_size)

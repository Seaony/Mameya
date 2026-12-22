# 中文标题字体：从思源黑体（可变字重）里只取中文页标题用到的汉字，定成 700 和 800 两档。
# 先 npm run build:airy，再跑：
# uv run --with fonttools --with brotli python sites/airy/scripts/heading-font.py <字体文件，一整个 ttf 或切好片的一批 woff2>
import sys
import tempfile
from html.parser import HTMLParser
from pathlib import Path

from fontTools.merge import Merger
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

site = Path(__file__).resolve().parent.parent
# 和 site.css 里用 --head 的标签一致
WEIGHTS = {'h1': 800, 'h2': 800, 'h3': 700, 'dt': 700, 'figcaption': 700}
heads = {700: set(), 800: set()}


class Headings(HTMLParser):
    now = None

    def handle_starttag(self, tag, attrs):
        self.now = WEIGHTS.get(tag, self.now)

    def handle_endtag(self, tag):
        if tag in WEIGHTS:
            self.now = None

    def handle_data(self, data):
        if self.now:
            heads[self.now] |= {c for c in data if ord(c) > 0x2E80}


for page in (site / 'dist/zh').glob('*.html'):
    Headings().feed(page.read_text())
out = site / 'src/assets/fonts'
out.mkdir(parents=True, exist_ok=True)

for weight, chars in heads.items():
    parts = []
    with tempfile.TemporaryDirectory() as tmp:
        for path in sys.argv[1:]:
            font = TTFont(path)
            mine = chars & {chr(c) for c in font.getBestCmap()}
            if not mine or 'fvar' not in font:
                continue
            chars -= mine
            options = Options()
            options.layout_features = []
            options.drop_tables += ['BASE', 'GDEF', 'GPOS', 'GSUB', 'vhea', 'vmtx', 'VORG', 'STAT']
            subsetter = Subsetter(options)
            subsetter.populate(text=''.join(mine))
            subsetter.subset(font)
            instantiateVariableFont(font, {'wght': weight}, inplace=True)
            font.flavor = None
            parts.append(f'{tmp}/{len(parts)}.ttf')
            font.save(parts[-1])
        font = Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])
        font.flavor = 'woff2'
        font.save(out / f'heading-{weight}.woff2')
    print(weight, len(font.getBestCmap()), '个字', (out / f'heading-{weight}.woff2').stat().st_size, '字节', '缺：' + ''.join(chars) if chars else '')

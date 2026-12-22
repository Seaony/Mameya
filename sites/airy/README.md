# Airy 官网

`airy.mameya.app`，Mac 上的轻量 Git 客户端 Airy 的官网。Astro 纯静态，单独部署成 Cloudflare Worker `airy`，静态资源目录为 `sites/airy/dist/`。英文在 `/`，中文在 `/zh/`，根路径按浏览器语言跳转，手动切过语言就记住。

在 Mameya 仓库根目录运行：

```sh
npm run dev:airy -- --background    # 本地开发，用 cd sites/airy && npx astro dev stop 停掉
npm run build:airy
npx astro check --root sites/airy
npx wrangler dev -c sites/airy/wrangler.jsonc    # 用 Workers 本地运行 dist/，404 处理和线上一样
npm run deploy:airy
```

## 改内容

- 双语文案、主题配色、快捷键和下载入口都在 `src/content.ts`。还没有下载地址，`links.download` 先跳到页尾，有了只改这一行。
- 页面在 `src/components/Landing.astro`，依次是首屏、分组阅读、选中就问、第二轮改动、多个项目、收下改动、配色、一万个文件、上手步骤、常见问题和下载收尾。样式在 `src/styles/site.css`，交互在 `src/scripts/page.ts`。只有浅色，不用主站的亮暗主题；页脚的头像、标语和产品列表沿用主站。
- 视觉只用 App 图标里的四块积木（两块蓝扇形、一颗黄圆、一块浅蓝扇形），正好对应四个章节。大面积的积木由 `Blocks.astro` 按格子摆，标题和列表前的小积木是 `.pc`。控件都是纯平面。
- 中文标题用思源黑体，`src/assets/fonts/` 里只有标题出现过的字。改了中文标题要重新取字，缺的字会退回苹方，看起来粗细不一：先 `npm run build:airy`，再按 `scripts/heading-font.py` 开头的用法跑，然后重新构建。

## 素材

- 界面截图在 `src/assets/media/{zh,en}/`，两种语言文件名和尺寸一一对应，都是真 App 打开演示仓库拍的。叠在一起切换的几张（`win-*`、`sel-*`、`talk-*`、`stage-*`、`compose-*`、`conf-*`、`panel-*`、`theme-*`）尺寸必须相同。拍摄和裁切脚本在 Airy 仓库的官网画板 `capture/` 目录。
- 「分组阅读」里四组文件的高亮位置（`Landing.astro` 的 `veils`）、项目面板每一行的位置，以及「暂存选区」按钮的位置（`content.ts` 的 `stageSpot`）是照截图量的，换图后要重新量。
- 图标：`node sites/airy/scripts/prepare-assets.mjs`，从 `~/code/Airy` 取图标，生成页面图标、favicon 和触屏图标。
- 分享图：`uv run --with pillow --with fonttools --with brotli python sites/airy/scripts/og.py`，标题写在脚本里，改首屏标题时一起改。
- 「一万个文件」里的数字来自 Airy 仓库的 `scripts/benchmark.sh --quick`（M3 Max，三轮取中位数），只算读取和解析，不含界面绘制。

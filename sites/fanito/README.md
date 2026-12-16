# Fanito 官网

[英文首页](https://fanito.mameya.app/) 和 [中文首页](https://fanito.mameya.app/zh/) 由 Astro 静态生成。Cloudflare Worker 名称为 `fanito`，静态资源目录为 `sites/fanito/dist/`。

在 Mameya 仓库根目录运行以下命令。

```sh
npm run dev:fanito -- --background
npm run build:fanito
npx astro check --root sites/fanito
```

`npm run deploy:fanito` 会先发布新站，再用 `redirect/` 下的 Worker 将旧域名 301 到新站，保留路径和查询参数。主站和其他产品站的作者区使用共享产品数据，各站需单独构建部署。

## 更新内容

- 页面图标用 Solar（Linear），图标表在 `src/icons.ts`，从 Iconify 的 `@iconify-json/solar` 照搬 SVG；苹果和 GitHub 标志沿用主站。Solar 是 CC BY 4.0，按授权要署名，目前只写在 `src/icons.ts` 的注释里。
- 双语文案和下载入口在 `src/content.ts`。首页组件在 `src/components/Landing.astro`，依次是首屏桌面、四项要点、三段功能、三张补充卡片、上手步骤、常见问题和下载收尾；主题、作者资料和其他产品列表沿用 Mameya 主站。
- 首屏是一块 Mac 桌面，面板实录 `panel-{zh,en}` 对准菜单栏里的 Fanito 图标弹出。三段功能各配一段从同一份实录裁出的放大切片 `ui-{fans,history,system}-{zh,en}`，风扇段下面接模式切换条的静图 `ui-presets-*.webp`。素材都在 `src/assets/media`，经 `src/media.ts` 取带哈希的地址，按 `public/_headers` 里 `/_astro/*` 的规则缓存一年。
- 每段视频有 AV1（`*-av1.mp4`）和 H.264（`*.mp4`）两份，`<source>` 里 AV1 在前；同画质下 AV1 约为 H.264 的一半大，解不了 AV1 的浏览器（M1、M2 上的 Safari 等）自动用 H.264。
- 加载顺序：首屏封面是 LCP 元素，在 `<head>` 里高优先级预加载；首屏视频立即加载播放（媒体请求优先级低，不抢封面）。切片的封面和视频滚到附近才加载。开启「减少动态效果」时只显示首帧封面，首屏可以手动点播放。
- SEO：`src/layouts/Base.astro` 输出 canonical、hreflang、OG 和 Twitter 卡片，以及结构化数据（软件信息和页面上的常见问题）；站点地图由 `src/pages/sitemap.xml.ts` 生成。
- 三张补充卡片（菜单栏显示、调速曲线、提醒）暂时只有文字，等录好设置窗口后再配画面。

## 更新素材

将 Fanito 仓库放在 Mameya 同级目录。主站亮色图标由 `node scripts/prepare-icons.mjs` 统一生成。更新原生图标或首页视频后，在 Mameya 根目录运行 `node sites/fanito/scripts/prepare-assets.mjs`，脚本用 Sharp 生成深色图标、favicon 和中英文分享图；分享图里的面板取自首屏视频的首帧封面，所以要在 `prepare-videos.mjs` 之后运行。正常构建直接使用仓库中的成品，无需 FFmpeg 或 Fanito 源码。

首页视频来自真实面板的 60fps 实录，不用 README 动图：

1. 在 Fanito 设置里把语言切到中文，点菜单栏的 Fanito 图标，把面板打开在前台。面板失焦会变成不透明的深色底，录之前不要再点别处。
2. 用 `cua-driver` 的 `list_windows` 查面板窗口的位置（宽 400、高 728 点），按这个区域录 15 秒左右：`screencapture -v -V 15 -R x,y,400,728 -x 面板实录-中文-原始.mov`。录的时候不动鼠标，得到 800×1456 的 2 倍画面。
3. 在设置里切到英文，再录一份。
4. 在 Mameya 根目录运行 `node sites/fanito/scripts/prepare-videos.mjs <中文录像> <英文录像>`，在 `src/assets/media` 生成首屏视频、三段切片（各有 AV1 和 H.264 两份）和各自的首帧封面，再运行 `prepare-assets.mjs` 更新分享图。切片位置在脚本里按 800×1456 量好，面板布局变了要重新量。压缩参数按 VMAF 对齐过画质（H.264 CRF 18 与 AV1 CRF 42 都在 96.8 以上），改参数后用 FFmpeg 的 `libvmaf` 对比原始录像再定。

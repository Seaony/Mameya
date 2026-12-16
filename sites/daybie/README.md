# 啾啾倒数日官网

`daybie.mameya.app`，啾啾倒数日（Daybie）的官网。Astro 纯静态，单独部署成 Cloudflare Worker `daybie`。结构参照 `sites/tartkit/`，App 上架前只有首页、隐私政策和用户协议三页。

- 英文在 `/`，中文在 `/zh/`，日文在 `/ja/`。根路径按浏览器语言跳转，手动切过语言就记住。首页右上角是语言下拉框（`src/components/LanguageMenu.astro`），协议页仍用顶部的语言链接。
- 首页固定使用暖白纸色，样式在 `src/styles/home.css`。协议和 404 页面沿用主站的主题切换，公共样式在 `src/styles/site.css`。
- 文案都在 `src/content.ts`。隐私政策和用户协议逐条取自 Daybie 仓库的 `iOS/App/Support/PolicyView.swift`，App 里改了这里要跟着改。联系邮箱用主站 `src/data/apps.ts` 里的。
- App Store 的技术支持网址使用有邮箱入口的首页 `https://daybie.mameya.app/zh/`，隐私政策网址使用 `https://daybie.mameya.app/zh/privacy/`。后者已填在 TestFlight 测试信息里，路径不要随便改。
- App 图标、网站图标和无脚本时的啾啾插画取自 Daybie 仓库。运行 `node sites/daybie/scripts/prepare-assets.mjs` 可更新这些素材，Daybie 仓库需要在 `~/code` 下。

## 首页与开场

直接修改 `sites/daybie`，用本地服务的 `/zh/` 查看中文首页。开场每天只自动播一次：看完或跳过后记下当天日期（`localStorage` 的 `daybie-opening`），当天再来直接进首页，顶部导航的「再看一遍」可以重新播放。播放时，台灯的暖光从纸面慢慢晕开，书桌和啾啾逐渐显现。啾啾眨眼、低头，约 2.8 秒时落笔。默认静音，右上角「跳过」左边的喇叭图标可打开声音，等待拆信时打开也不会重播。点击「跳过」或启用系统的减少动态效果设置可直接进入首页。

啾啾在暖橙色的台灯下写信、读信、抬头看帆船，再封信投递。镜头跟随信封进入邮筒，木门拉开后，从啾啾的视角伸出翅膀取信。开场约 24.15 秒后画面等待点击。点击信封或提示文字，沿用同一握姿揭开封口、抽出信纸。读完信后放低信纸，先看到海面，镜头越过红帽子，拉远到啾啾的背影和整片海岸，她和大海之间立着芥末黄旅行箱（照 Daybie 仓库「啾啾-六个动作」原画重画）。她看一会儿海，低头把信抱近，回头眨眼，蹲一下往后跳上旅行箱坐好，再抬头看左上方的海鸥。起跳那一刻从背影画法换成正面画法（`film.js` 的 `takeoff`）。点击拆信后约 19.4 秒出现首页导航。

进入首页后，海浪、帆船和啾啾会继续轻轻动。鼠标靠近啾啾时她会转过来看你，移开后继续看海鸥。首屏滚出视口或页面切到后台时暂停绘制，启用减少动态效果时保留坐在旅行箱上的静态画面。首屏以下是「一封信走过四季」：先读啾啾的第一封信，再分春夏秋冬四章讲记日子、写信、数日子和拆信，接着是封面插画、日出邮局街景、应用图标与隐私说明，最后用「你的下一封信，想在哪天收到呢？」收尾。顶部导航的五个锚点分别跳到来信、记日子、写信、小组件和联系，窄于 960px 时锚点和「再看一遍」收进语言下拉框右边的菜单。

整段动画沿用写信时的中央小画幅，四周保留纸白。投信、拆信、读信和海边的镜头只在画幅内部推拉，拆信的点击区域随画幅缩放。故事结束后，插画在桌面移到文案右侧，在窄屏移到文案下方。重播会回到屏幕中央。

画布透明，纸纹由首页统一铺设。暖光只在书桌旁出现。邮筒内部用铅笔透视线和局部赭色勾勒，取信时线条逐渐退去。翅膀、海面和沙地用长短不一的笔触收边。检查小画幅时留意投信口和翅尖，避免出现矩形色块或模糊边框。

海边拉远时，啾啾和沙滩共用同一个落脚点和缩放比例，远海单独绘制。调整镜头后对照啾啾左脚旁的第一枚脚印，确认她始终站在原地，随着镜头后退露出更多沙地。

笔尖和笔迹共用同一个采样点。铅笔停稳后啾啾才松手，抬起信纸，露出下方的信封。两次跳跃都以脚掌为支点缓冲，投信时从信封的旋转角度和宽高换算翅尖位置。拆信时红心跟随封舌翻起，邮戳留在纸张外侧。详见[动画库调研与接触点验收](docs/2026-12-14/animation.md)。

- 页面与功能预览在 `src/components/Home.astro`，播放、拆信、重播和声音在 `src/animation/play.ts`。
- `src/animation/film.js` 按秒编排镜头，`draw.js` 绘制角色与道具，`shore.js` 绘制海岸。调整动作时间时一并校准 `src/assets/opening/` 下的两段拟音。
- 首屏以下的素材在 `src/assets/story/`。啾啾插画 `birdN.webp` 取自 Daybie 仓库 `iOS/Art/birdN.webp`，去掉了边缘残留的半透明白边；探头的啾啾裁自 `design/啾啾原画/啾啾-六个动作.png`，走路的啾啾、信封邮票和日出邮局街景取自 `design/啾啾原画/送信之旅/`。文案里的台词、按钮名和信件原文都取自 App 的三语字符串，App 改了这里要跟着改。
- `src/assets/story/<语言>/` 是三种语言的 App 截图，已套上 Apple Product Bezels 的 iPhone 17 Pro 银色外壳（宽 600px）。重拍时在 iPhone 17 Pro 模拟器上截 1206×2622 的图，按外壳 PNG 的屏幕开口（左上 72,69）合成；外壳素材受 Apple 设计资源许可约束，不放进仓库。
- 手写字用 Daybie Post Bold 的网页子集，按 `unicode-range` 拆成 `letter-latin.woff2`（U+2E80 以下）和 `letter-cjk.woff2`（中日文），英文页只下载拉丁那份。新增标题或画面用字时检查对应那份是否包含这些字，字体许可在 `public/fonts/xiaolai-OFL.txt`。
- 两段拟音默认不下载，第一次打开声音时才下载，用 Web Audio 整段解码进内存，按画面的秒数开始播放。线上的 Cloudflare 静态资源不回分段请求（Range），用 `<audio>` 直接播 mp3 时跳不到画面的进度，中途开声音会从头放；iOS 又只在点击当下允许出声，所以 `AudioContext` 要在点声音按钮时创建，并把 `navigator.audioSession` 设成播放类，静音键打开时也能听到。纸纹 `grain.webp` 是无损 WebP。
- 分享图 `public/og/<语言>.jpg`（1200×630）用「留白海岸」原画做底，运行 `uvx --with pillow python sites/daybie/scripts/og.py` 重新生成；文案取自 `content.ts` 的名字和标题，那边改了要重跑。首页的 `<head>` 带 `WebSite` 和 `MobileApplication` 结构化数据（`src/layouts/Base.astro`）。

在仓库根目录运行：

```sh
npm run dev:daybie -- --background  # 后台启动，打开输出地址下的 /zh/
npm run dev:daybie -- status        # 查看运行地址
npm run build:daybie    # 构建到 sites/daybie/dist
npm run deploy:daybie   # 构建并部署到 daybie.mameya.app
```

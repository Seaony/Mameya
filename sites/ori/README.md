# Ori 官网

`ori.mameya.app`，iPhone、Apple Watch、Mac 上的闪念笔记 Ori 的官网。Astro 纯静态，单独部署成 Cloudflare Worker `ori`，静态资源目录为 `sites/ori/dist/`。英文在 `/`，中文在 `/zh/`，根路径按浏览器语言跳转，手动切过语言就记住。

同一个域名下的 `/buy`、`/activate` 和 `/paddle/*` 归 Ori 仓库 `Web/license` 的签码 Worker，路由优先于这里的静态页，这三个地址不要拿来做页面。

在 Mameya 仓库根目录运行：

```sh
npm run dev:ori -- --background    # 本地开发，用 cd sites/ori && npx astro dev stop 停掉
npm run build:ori
npx astro check --root sites/ori
npx wrangler dev -c sites/ori/wrangler.jsonc    # 用 Workers 本地运行 dist/，404 处理和线上一样
npm run deploy:ori
```

## 改内容

- 双语文案、价格和下载入口都在 `src/content.ts`。`links.appStore` 和 `links.mac` 现在是空的，页尾显示「即将上架」；填上地址就自动变成下载按钮，首屏和导航的按钮先跳到页尾。
- 首页在 `src/components/Landing.astro`，隐私政策、服务条款和退款政策共用 `Policy.astro`。样式在 `src/styles/site.css`，只有浅色；英文比中文长，单独调的几条写在 `:lang(en)` 里。交互在 `src/scripts/page.ts`。
- 隐私政策和 App 里的那一页（Ori 仓库的 `PolicyPage`）说的是同一件事，改一边要跟着改另一边。
- 服务条款和退款政策是 Paddle 审核网站时要看的，页脚必须能点到。里面的价格、试用天数和退款期限变了，要和首页、Paddle 后台一起改。
- 图谱的点和线在 `src/map.ts`，五个名字在 `content.ts` 的 `find.map`。

## 素材

- 界面截图在 `src/assets/{zh,en}/`，两种语言文件名一一对应，都是真 App 装上示例笔记拍的。拍摄步骤和脚本在 Ori 的官网画板 `ori-web-onboarding` 的 `capture/` 目录。
- 不分语言的手机外壳、手表、照片和雪鸮插画在 `src/assets/` 根下。图标用 Phosphor，内联在 `src/icons.ts`。
- App 图标：`node sites/ori/scripts/prepare-assets.mjs`，从 `~/code/Ori` 取图标，生成页面图标、favicon 和触屏图标。
- 分享图：`uv run --with pillow python sites/ori/scripts/og.py`，标题写在脚本里，改首屏标题时一起改。

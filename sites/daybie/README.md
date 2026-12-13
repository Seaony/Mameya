# 啾啾倒数日官网

`daybie.mameya.app`，啾啾倒数日（Daybie）的官网。Astro 纯静态，单独部署成 Cloudflare Worker `daybie`。结构参照 `sites/tartkit/`，App 上架前只有首页、隐私政策和用户协议三页。

- 英文在 `/`，中文在 `/zh/`，日文在 `/ja/`。根路径按浏览器语言跳转，手动切过语言就记住。
- 颜色、字体、图标组件、主题按钮直接引用主站（仓库根目录的 `src/`），官网自己的样式在 `src/styles/site.css`。
- 文案都在 `src/content.ts`。隐私政策和用户协议逐条取自 Daybie 仓库的 `iOS/App/Support/PolicyView.swift`，App 里改了这里要跟着改。联系邮箱用主站 `src/data/apps.ts` 里的。
- App Store 的技术支持网址使用有邮箱入口的首页 `https://daybie.mameya.app/zh/`，隐私政策网址使用 `https://daybie.mameya.app/zh/privacy/`。后者已填在 TestFlight 测试信息里，路径不要随便改。
- App 图标、网站图标和首页的啾啾都从 Daybie 仓库生成：`node sites/daybie/scripts/prepare-assets.mjs`（Daybie 仓库需要在 `~/code` 下）。

在仓库根目录运行：

```sh
npm run dev:daybie      # 本地开发
npm run build:daybie    # 构建到 sites/daybie/dist
npm run deploy:daybie   # 构建并部署到 daybie.mameya.app
```

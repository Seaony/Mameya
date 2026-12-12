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

- 双语文案和下载入口在 `src/content.ts`。首页组件在 `src/components/Landing.astro`，主题、作者资料和其他产品列表沿用 Mameya 主站。
- 首屏演示取自 Fanito 仓库中英文 README 的面板动图，使用示例数据。开启「减少动态效果」时默认显示静态首帧，点播放后才加载视频。
- 曲线对比图使用 `src/curves.ts`。若 App 的出厂预设改变，按安静、均衡、强冷的顺序，用 Fanito 的 `BuiltInCoolingPreset.factoryCurve.percent(at:)` 对 30 至 100°C 逐度取样并四舍五入到整数百分比。百分比从各风扇的最低转速算起。

## 更新素材

将 Fanito 仓库放在 Mameya 同级目录。主站亮色图标由 `node scripts/prepare-icons.mjs` 统一生成。更新原生图标和 `docs/assets/promo/fanito-demo{,-zh}.gif` 后，在 Mameya 根目录运行 `node sites/fanito/scripts/prepare-assets.mjs`。脚本用 Sharp 和本机 FFmpeg 生成深色图标、favicon、视频、海报帧和中英文分享图。正常构建直接使用仓库中的成品，无需 FFmpeg 或 Fanito 源码。

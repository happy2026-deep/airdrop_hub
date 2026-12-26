# AirdropHub

中文加密空投清单。Next.js 16（App Router）+ TypeScript + Tailwind CSS 4，静态导出，没有后端。

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # 静态文件输出到 out/
```

## 更新数据

只改 `src/data/airdrops.ts`，字段见 `src/types/airdrop.ts`。查询函数和标签文案在 `src/lib/airdrops.ts`，不要写进数据文件，否则整体覆盖数据时会一起丢掉。

- `cost`：`free` 有零成本路线，`funds` 需要资金，`closed` 仅限已合格者，`none` 没有可参与的活动。不确定就不填。
- `deadline`：`YYYY-MM-DD`。剩余天数在浏览器里按 UTC 日期计算，不用每天重新构建。

sitemap 和 robots 在构建时根据数据生成。

## 部署

Cloudflare Pages：构建命令 `npm run build`，输出目录 `out`。站点域名用环境变量 `NEXT_PUBLIC_BASE_URL` 设置，默认 `https://airdrophub.io`。

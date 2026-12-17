# yippine.github.io

義平的部落格：<https://yippine.github.io>。用 [Astro](https://astro.build) 建置，推到 `main` 後由 GitHub Actions 自動部署。

| 要做的事 | 改哪裡 |
|---|---|
| 發一篇新文章 | 正文放 `src/content/fos/{slug}.md`，並把 `src/data/series.json` 該篇的 `written` 改成 `true` |
| 加文章圖 | 放 `public/img/`，直版圖檔名以 `-v.png` 結尾 |
| 改樣式 | `src/styles/site.css` |

本機預覽：`npm ci && npm run dev`

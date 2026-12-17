# yippine.github.io

Yippine's engineering blog: <https://yippine.github.io>. Built with [Astro](https://astro.build); every push to `main` is deployed by GitHub Actions.

| To… | Edit |
|---|---|
| Publish a post | Add `src/content/fos/{slug}.md`, then set `written` to `true` for that slug in `src/data/series.json` |
| Add a figure | Put it in `public/img/`; vertical figures end in `-v.png` |
| Change the look | `src/styles/site.css` |

Preview locally: `npm ci && npm run dev`

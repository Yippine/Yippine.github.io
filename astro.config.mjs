import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import softBreaks from './plugins/soft-breaks.mjs';
import rehypeRaw from 'rehype-raw';
import cardBlocks from './plugins/card-blocks.mjs';
import zoomImages from './plugins/zoom-images.mjs';

// 個人頁（user site）：根網址，不需 base
export default defineConfig({
  site: 'https://yippine.github.io',
  markdown: {
    remarkPlugins: [remarkMath, softBreaks],
    rehypePlugins: [rehypeRaw, rehypeKatex, cardBlocks, zoomImages], // rehypeRaw 先把 markdown 裡手寫的 HTML（如 <picture>）轉成節點，後面的外掛才看得到,
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});

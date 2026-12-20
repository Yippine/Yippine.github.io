import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import softBreaks from './plugins/soft-breaks.mjs';
import cardBlocks from './plugins/card-blocks.mjs';

// 個人頁（user site）：根網址，不需 base
export default defineConfig({
  site: 'https://yippine.github.io',
  markdown: {
    remarkPlugins: [remarkMath, softBreaks],
    rehypePlugins: [rehypeKatex, cardBlocks],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});

import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import softBreaks from './plugins/soft-breaks.mjs';
import headingPhrases from './plugins/heading-phrases.mjs';

// 個人頁（user site）：根網址，不需 base
export default defineConfig({
  site: 'https://yippine.github.io',
  markdown: {
    remarkPlugins: [remarkMath, softBreaks],
    rehypePlugins: [rehypeKatex, headingPhrases],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});

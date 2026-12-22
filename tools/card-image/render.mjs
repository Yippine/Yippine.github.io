// 概念卡圖：npm run card -- {id} [zh|en]（id 不給＝全部；語言不給＝中英都出）
// 資料 cards/{id}.json → public/img/cards/{id}-v.png、public/img/en/cards/{id}-v.png；檢查沒過就不寫檔、結束碼 1
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { html } from './template.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const args = process.argv.slice(2);
const langs = ['zh', 'en'].filter((l) => !args.some((a) => a === 'zh' || a === 'en') || args.includes(l));
const all = readdirSync(join(here, 'cards')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const want = args.filter((a) => a !== 'zh' && a !== 'en');
const unknown = want.filter((w) => !all.includes(w));
if (unknown.length) { console.error(`找不到資料檔：${unknown.join('、')}\n可用：${all.join('、')}`); process.exit(1); }

// 瀏覽器：環境變數 CHROME_PATH → 本機 Playwright 快取裡最新的 chromium
function browserPath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(homedir(), '.cache/ms-playwright');
  const dirs = existsSync(cache) ? readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)) : [];
  dirs.sort((a, b) => b.split('-')[1] - a.split('-')[1]);
  for (const d of dirs) for (const s of ['chrome-linux64', 'chrome-linux']) {
    const p = join(cache, d, s, 'chrome');
    if (existsSync(p)) return p;
  }
  throw new Error('找不到 chromium：先跑 npx playwright install chromium，或設 CHROME_PATH');
}

// 在頁面裡量每一行字的實際位置
function measure() {
  const out = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) {
    if (!n.data.trim()) continue;
    const el = n.parentElement;
    const size = parseFloat(getComputedStyle(el).fontSize);
    const range = document.createRange();
    range.selectNodeContents(n);
    const rects = el.ownerSVGElement ? [el.getBoundingClientRect()] : [...range.getClientRects()];
    // 行框比字高：以中線上下各半個字級當作字的範圍
    const lines = rects.filter((r) => r.width > 1).map((r) => ({ l: r.left, r: r.right, t: (r.top + r.bottom) / 2 - size / 2, b: (r.top + r.bottom) / 2 + size / 2 }));
    out.push({ text: n.data.trim(), size, foot: !!el.closest('.foot'), url: el.matches('.url'), lines });
  }
  const kids = [...document.querySelector('.core').children].map((e) => e.getBoundingClientRect());
  return { texts: out, stacked: kids.some((r, i) => i && r.top < kids[i - 1].bottom + 8), fonts: document.fonts.check('700 40px "JetBrains Mono Variable"') };
}

function check(m, lang) {
  const bad = [];
  const words = m.texts.filter((t) => !t.url).map((t) => t.text).join(' ');
  const count = lang === 'zh' ? (words.match(/\p{Script=Han}/gu) || []).length : words.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  const max = lang === 'zh' ? 100 : 55;
  if (count > max) bad.push(`字數 ${count} 超過 ${max}`);
  if (lang === 'zh') {
    if (/\p{Script=Han}[A-Za-z0-9]|[A-Za-z0-9]\p{Script=Han}/u.test(words)) bad.push('中英數之間缺空格');
    if (m.texts.some((t) => /\p{Script=Han}\s*[,;:?!()]/u.test(t.text))) bad.push('中文用了半形標點');
  }
  for (const t of m.texts) {
    const min = t.foot ? 28 : 34;
    if (t.size < min) bad.push(`字級 ${t.size}px 小於 ${min}：${t.text}`);
    const [x0, x1, y0, y1] = t.foot ? [60, 1020, 1250, 1635] : [60, 950, 300, 1250];
    for (const r of t.lines) if (r.l < x0 - 0.5 || r.r > x1 + 0.5 || r.t < y0 - 0.5 || r.b > y1 + 0.5) bad.push(`超出範圍（${[r.l, r.r, r.t, r.b].map(Math.round)}）：${t.text}`);
  }
  const flat = m.texts.flatMap((t, i) => t.lines.map((r) => ({ ...r, i, text: t.text })));
  for (let a = 0; a < flat.length; a++) for (let b = a + 1; b < flat.length; b++) {
    const p = flat[a], q = flat[b];
    if (Math.min(p.r, q.r) - Math.max(p.l, q.l) > 2 && Math.min(p.b, q.b) - Math.max(p.t, q.t) > 2) bad.push(`文字重疊：「${p.text}」與「${q.text}」`);
  }
  if (m.stacked) bad.push('區塊擠在一起：內容高度超過安全區');
  if (!m.fonts) bad.push('JetBrains Mono 沒載入');
  return { bad, count, max };
}

const font = 'data:font/woff2;base64,' + readFileSync(join(root, 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')).toString('base64');
const browser = await chromium.launch({ executablePath: browserPath() });
let failed = false;
for (const id of want.length ? want : all) {
  const card = JSON.parse(readFileSync(join(here, 'cards', `${id}.json`), 'utf8'));
  const art = (await import(`./art/${card.art}.mjs`)).default;
  for (const lang of langs) {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await page.setContent(html(id, card, lang, art, font));
    await page.evaluate(async () => {
      await document.fonts.ready;
      // 標題放不下就縮（字距一起收緊），最小 72px；還是放不下才換行
      const h = document.querySelector('h1');
      for (let s = 104; h.offsetWidth > 854 && s > 72; s -= 2) h.style.cssText = `font-size:${s - 2}px;letter-spacing:-.03em`;
      if (h.offsetWidth > 854) h.style.whiteSpace = 'normal';
    });
    const { bad, count, max } = check(await page.evaluate(measure), lang);
    const file = join('public/img', lang === 'en' ? 'en/cards' : 'cards', `${id}-v.png`);
    if (bad.length) failed = true;
    console.log(`${bad.length ? '✗' : '✓'} ${file}（${lang === 'zh' ? '中文字' : 'words'} ${count}／${max}）${bad.map((b) => `\n   - ${b}`).join('')}`);
    const png = await page.screenshot();
    if (!bad.length) { mkdirSync(dirname(join(root, file)), { recursive: true }); writeFileSync(join(root, file), png); }
    else if (process.env.CARD_DRAFT) writeFileSync(join(process.env.CARD_DRAFT, `${lang}-${id}.png`), png);
    await page.close();
  }
}
await browser.close();
process.exit(failed ? 1 : 0);

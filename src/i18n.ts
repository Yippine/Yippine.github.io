import zhSeries from './data/series.json';
import enSeries from './data/series.en.json';
export type Lang = 'zh' | 'en';

export const ui = {
  zh: {
    htmlLang: 'zh-Hant', locale: 'zh_TW', prefix: '', brand: '義平與大 UU',
    siteTitle: '義平與大 UU', desc: '義平的技術筆記：Formula OS、AI Agent Skills、AI 大腦',
    nav: { home: '首頁', series: 'FOS 系列', short: 'FOS 系列', cards: '概念卡' }, switchLabel: 'EN', switchTitle: 'Read in English',
    theme: '切換深淺色', crumb: 'FOS 系列',
    heroKicker: 'Formula OS', heroTitle: '用數學公式養一個不崩的 Skills 生態系',
    heroText: '我是義平。Skills 從 226 個長到 513 個，AI 每次開工要讀的說明反而少了 15%。這裡記錄它是怎麼一個坑一個坑長出來的。',
    readFirst: '從這篇開始讀', series: '看完整系列',
    statSkills: 'Skills', statWords: 'AI 每次要讀的字', statSkillsV: '226 → 513', statWordsV: '−15%',
    latest: '最新文章', all: '全部文章', overview: '總覽', nth: (n: number) => `第 ${n} 篇`,
    seriesTitle: 'Formula OS 系列文章', seriesDesc: 'Formula OS 系列文章清單',
    seriesIntro: 'Formula OS（FOS）用數學公式的寫法管理 AI 的規則與技能：Skills 從 226 個長到 513 個，AI 每次開工要讀的字反而少了 15%。這個系列照我踩坑的順序，一篇一個坑，講它怎麼長出來。從總覽開始，再挑有興趣的篇章。',
    pending: '撰寫中', pendingDesc: '這篇還在寫',
    pendingBody: '這篇還沒寫完，寫好會直接出現在這個網址。可以先讀', pendingLink: '系列總覽', pendingTail: '，裡面有這一段的重點。',
    video: '總覽影片（5 分鐘）',
    zoom: '放大圖片：', cardImageAlt: (name: string) => `概念卡圖解：${name}`,
    cardRefs: '這篇的概念卡', cardRefsLead: '每一站的細節：怎麼誕生、上下限、邊界、為什麼被下一站取代。', cardRefsAll: '看概念卡總表',
    seriesSub: '23 篇，從爆炸循環一路寫到 AI 大腦',
  },
  en: {
    htmlLang: 'en', locale: 'en_US', prefix: '/en', brand: 'Yippine & Big UU',
    siteTitle: 'Yippine & Big UU', desc: "Yippine's notes on Formula OS, AI agent Skills and building an AI brain",
    nav: { home: 'Home', series: 'FOS series', short: 'FOS', cards: 'Cards' }, switchLabel: '中文', switchTitle: '切換成中文',
    theme: 'Toggle light and dark', crumb: 'FOS series',
    heroKicker: 'Formula OS', heroTitle: 'A Skills ecosystem that doesn’t collapse, grown with math formulas',
    heroText: "I'm Yippine. My Skills grew from 226 to 513, and the AI reads 15% fewer words each time it starts work. These notes trace how it grew, one pitfall at a time.",
    readFirst: 'Start with this one', series: 'See the whole series',
    statSkills: 'Skills', statWords: 'Words the AI reads per run', statSkillsV: '226 → 513', statWordsV: '−15%',
    latest: 'Latest', all: 'All posts', overview: 'Overview', nth: (n: number) => `Part ${n}`,
    seriesTitle: 'The Formula OS series', seriesDesc: 'All posts in the Formula OS series',
    seriesIntro: "Formula OS (FOS) manages an AI's rules and skills with math-formula notation: Skills grew from 226 to 513, and the AI reads 15% fewer words each time it starts work. This series follows the pitfalls in the order I hit them, one post per pitfall. Start with the overview, then pick what interests you.",
    pending: 'In progress', pendingDesc: 'Still being written',
    pendingBody: 'This post is not finished yet and will appear at this URL when it is. In the meantime, read the ', pendingLink: 'series overview', pendingTail: ', which covers this part.',
    video: 'Overview video (5 min)',
    zoom: 'Enlarge image: ', cardImageAlt: (name: string) => `Concept card diagram: ${name}`,
    cardRefs: 'Concept cards in this post', cardRefsLead: 'The details of each stop: how it came about, its upper and lower limits, its boundaries, and why the next stop replaced it.', cardRefsAll: 'See the concept card index',
    seriesSub: '23 posts, from the explosion loop to an AI brain',
  },
} as const;
export const seriesOf = (l: Lang) => (l === 'zh' ? zhSeries : enSeries);
export const collectionOf = (l: Lang) => (l === 'zh' ? 'fos' : 'fos-en');
export const fosUrl = (l: Lang, slug = '') => `${ui[l].prefix}/fos/${slug ? slug + '/' : ''}`;
export const cardUrl = (l: Lang, id = '') => `${ui[l].prefix}/cards/${id ? id + '/' : ''}`;
export const cardName = (title: string) => title.replace(/^(概念卡：|Concept card:\s*)/, '');

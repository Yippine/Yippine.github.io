import zhSeries from './data/series.json';
import enSeries from './data/series.en.json';
export type Lang = 'zh' | 'en';
export const VIDEO_URL = 'https://drive.google.com/drive/folders/1HNl47SND_ReEmziNt2sy73fYIZ7kzCy_';
export const ui = {
  zh: {
    htmlLang: 'zh-Hant', locale: 'zh_TW', prefix: '', brand: '義平',
    siteTitle: '義平', desc: '義平的技術筆記：Formula OS、AI Agent Skills、AI 大腦',
    nav: { home: '首頁', series: 'FOS 系列' }, switchLabel: 'EN', switchTitle: 'Read in English',
    footer: '© 義平 · 以 Astro 建置', crumb: 'FOS 系列',
    heroKicker: 'Formula OS', heroTitle: '用數學公式養一個不崩的 Skills 生態系',
    heroText: '我是義平。Skills 從 226 個長到 513 個，AI 每次開工要讀的說明反而少了 15%。這裡記錄它是怎麼一個坑一個坑長出來的。',
    readFirst: '從這篇開始讀', series: '看完整系列',
    statSkills: 'Skills', statWords: 'AI 每次要讀的字', statSkillsV: '226 → 513', statWordsV: '−15%',
    latest: '最新文章', all: '全部文章', overview: '總覽', nth: (n: number) => `第 ${n} 篇`,
    seriesTitle: 'Formula OS 系列文章', seriesDesc: 'Formula OS 系列文章清單',
    seriesIntro: '建議先讀第 0 篇總覽，再依興趣點進各篇。標「撰寫中」的篇章還沒寫完，網址先保留。',
    pending: '撰寫中', pendingDesc: '這篇還在寫',
    pendingBody: '這篇還沒寫完，寫好會直接出現在這個網址。可以先讀', pendingLink: '系列總覽', pendingTail: '，裡面有這一段的重點。',
    video: '總覽影片（5 分鐘）', videoText: '不想讀字，就看這支 5 分鐘影片。',
    seriesSub: '23 篇，從爆炸循環一路寫到 AI 大腦',
  },
  en: {
    htmlLang: 'en', locale: 'en_US', prefix: '/en', brand: 'Yippine',
    siteTitle: 'Yippine', desc: "Yippine's notes on Formula OS, AI agent Skills and building an AI brain",
    nav: { home: 'Home', series: 'FOS series' }, switchLabel: '中文', switchTitle: '切換成中文',
    footer: '© Yippine · Built with Astro', crumb: 'FOS series',
    heroKicker: 'Formula OS', heroTitle: 'A Skills ecosystem that doesn’t collapse, grown with math formulas',
    heroText: "I'm Yippine. My Skills grew from 226 to 513, and the AI reads 15% fewer words each time it starts work. These notes trace how it grew, one pitfall at a time.",
    readFirst: 'Start with this one', series: 'See the whole series',
    statSkills: 'Skills', statWords: 'Words the AI reads per run', statSkillsV: '226 → 513', statWordsV: '−15%',
    latest: 'Latest', all: 'All posts', overview: 'Overview', nth: (n: number) => `Part ${n}`,
    seriesTitle: 'The Formula OS series', seriesDesc: 'All posts in the Formula OS series',
    seriesIntro: 'Start with part 0, the overview, then jump to whatever interests you. Posts marked “In progress” are not written yet; their URLs are reserved.',
    pending: 'In progress', pendingDesc: 'Still being written',
    pendingBody: 'This post is not finished yet and will appear at this URL when it is. In the meantime, read the ', pendingLink: 'series overview', pendingTail: ', which covers this part.',
    video: 'Overview video (5 min)', videoText: 'Prefer watching? This 5-minute video covers the same ground.',
    seriesSub: '23 posts, from the explosion loop to an AI brain',
  },
} as const;
export const seriesOf = (l: Lang) => (l === 'zh' ? zhSeries : enSeries);
export const collectionOf = (l: Lang) => (l === 'zh' ? 'fos' : 'fos-en');
export const fosUrl = (l: Lang, slug = '') => `${ui[l].prefix}/fos/${slug ? slug + '/' : ''}`;

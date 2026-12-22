// 概念卡圖版型（1080×1920）。必讀內容都在 .core（x 96–950、y 300–1250）；.foot 放下一張、路線、出處（Shorts 介面會蓋到，不放必讀內容）
import { icons as baseIcons } from './art/icons.mjs';
import { icons as formulaIcons } from './art/icons-formula.mjs';

const icons = { ...baseIcons, ...formulaIcons };
const ROUTE = 13; // FOS 演化路線的卡數（/cards/ 卡庫）
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rich = (s) => esc(s).replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\n/g, '<br>');

const css = `
:root { --paper:#fcfbf8; --ink:#1f2328; --muted:#5c6570; --blue:#0b5fd0; --pen:#d1401f; --hl:#ffe27a; --rule:#eff2f3; }
* { box-sizing:border-box; margin:0; }
body { width:1080px; height:1920px; position:relative; overflow:hidden; color:var(--ink);
  font-family:"Noto Sans CJK TC","Noto Sans TC",sans-serif; font-size:38px; line-height:1.35;
  background:linear-gradient(var(--rule) 2px,transparent 2px) 0 11px/42.7px 42.7px, linear-gradient(90deg,var(--rule) 2px,transparent 2px) 11px 0/42.7px 42.7px, var(--paper); }
.core { position:absolute; left:96px; width:854px; top:300px; height:950px; display:flex; flex-direction:column; justify-content:space-between; }
.num, .no { font-family:"JetBrains Mono Variable",monospace; }
.head { display:flex; align-items:center; gap:18px; font-size:34px; line-height:1; color:var(--muted); }
.no { font-weight:800; font-size:38px; color:#fff; background:var(--ink); padding:9px 16px 10px; border-radius:8px; }
h1 { font-size:104px; line-height:1.16; font-weight:700; letter-spacing:-.02em; margin-top:14px; white-space:nowrap; width:fit-content; }
.lead { font-size:46px; font-weight:700; line-height:1.3; margin-top:10px; }
mark { color:inherit; background:linear-gradient(transparent 52%,var(--hl) 52%,var(--hl) 94%,transparent 94%); padding:0 6px; margin:0 -6px; }
.notes { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.note { display:grid; grid-template-columns:104px 1fr; gap:14px; align-items:start; }
.note svg { width:104px; height:104px; margin-top:8px; }
.k { font-size:34px; font-weight:700; color:var(--blue); line-height:1.3; }
.t { font-size:36px; line-height:1.32; text-wrap:balance; word-break:auto-phrase; }
.gap .say { display:flex; align-items:baseline; gap:18px; }
.gap .k { color:var(--pen); white-space:nowrap; }
.gap .t { font-size:42px; font-weight:700; }
.art { display:block; width:854px; height:372px; overflow:visible; margin-top:12px; }
.next { color:var(--ink); display:flex; align-items:center; gap:18px; font-size:36px; line-height:1.2; }
.next .to { margin-left:auto; font-weight:700; color:var(--blue); white-space:nowrap; }
.foot { position:absolute; left:96px; width:854px; top:1300px; color:var(--muted); font-size:28px; line-height:1.5; }
.foot svg { display:block; width:854px; height:64px; margin:22px 0 30px; overflow:visible; }
.foot .url { font-size:28px; color:var(--ink); }
svg text { font-family:"Noto Sans CJK TC","Noto Sans TC",sans-serif; fill:var(--ink); }
svg text.num { font-family:"JetBrains Mono Variable",monospace; }
svg :is(path,rect,circle,polygon) { fill:none; stroke-linecap:round; stroke-linejoin:round; }
.ink { stroke:var(--ink); stroke-width:5; } .soft { stroke:#a9b1ba; stroke-width:5; } .blue { stroke:var(--blue); stroke-width:5; }
.pen { stroke:var(--pen); stroke-width:6; } svg .thick { stroke-width:8; } svg .thin { stroke-width:4; }
svg .inkf { fill:var(--ink); } svg .bluef { fill:var(--blue); } svg .hlf { fill:var(--hl); } svg .paper { fill:var(--paper); }
svg .sheet { fill:#fff; stroke:var(--blue); stroke-width:3; } svg .cells { stroke:#9cc0ee; stroke-width:2; }
.dim { stroke:var(--muted); stroke-width:3; } svg .dimt { font-size:36px; font-weight:700; fill:var(--muted); }
svg .big { font-size:58px; font-weight:700; } svg .op { font-size:50px; fill:var(--muted); }
svg .total { font-size:124px; font-weight:800; fill:var(--pen); letter-spacing:-.05em; }
svg .lab { font-size:38px; } svg .strong { font-weight:700; } svg .muted { fill:var(--muted); font-size:34px; }
.wire { stroke:#bcc4cd; stroke-width:4; }
svg .tile { fill:#fff; stroke:var(--ink); stroke-width:4; } svg .hot { fill:#fff1ec; stroke:var(--pen); }
svg .q { font-size:40px; font-weight:800; fill:var(--pen); } svg .ask { font-weight:700; }
body.en .t { font-size:34px; line-height:1.28; } body.en .gap .t { font-size:40px; white-space:nowrap; }
`;

function route(no) {
  const x = (i) => 14 + ((i - 1) * 826) / (ROUTE - 1);
  let s = `<path d="M${x(1)} 32H${x(ROUTE)}" stroke="#c3cad2" stroke-width="4"/><path d="M${x(1)} 32H${x(no)}" stroke="#0b5fd0" stroke-width="6"/>`;
  for (let i = 1; i <= ROUTE; i++) {
    if (i === no) s += `<circle class="hlf" cx="${x(i)}" cy="32" r="31"/><circle class="bluef" cx="${x(i)}" cy="32" r="17"/>`;
    else s += `<circle cx="${x(i)}" cy="32" r="11" style="fill:${i < no ? '#0b5fd0' : '#fcfbf8'};stroke:${i < no ? '#0b5fd0' : '#c3cad2'};stroke-width:4"/>`;
  }
  return `<svg viewBox="0 0 854 64" aria-hidden="true">${s}</svg>`;
}

export function html(id, card, lang, art, fontUrl) {
  const c = card[lang];
  const note = ([k, t], icon) => `<div class="note">${icons[icon]}<div><p class="k">${esc(k)}</p><p class="t">${rich(t)}</p></div></div>`;
  return `<!doctype html><html lang="${lang === 'zh' ? 'zh-Hant' : 'en'}"><meta charset="utf-8">
<style>@font-face{font-family:"JetBrains Mono Variable";src:url(${fontUrl}) format("woff2");font-weight:100 800}${css}</style>
<body class="${lang}">
<main class="core">
  <div>
    <div class="head"><span class="no">C${card.no}</span><span>${esc(c.kind)}</span></div>
    <h1>${esc(c.title)}</h1>
    <p class="lead">${rich(c.core)}</p>
  </div>
  <div class="notes">${note(c.problem, card.icons[0])}${note(c.tried, card.icons[1])}</div>
  <div class="gap"><div class="say"><p class="k">${esc(c.gap[0])}</p><p class="t">${rich(c.gap[1])}</p></div>${art(c.art)}</div>
</main>
<footer class="foot"><div class="next"><span class="k">${esc(c.next[0])}</span><span>${rich(c.next[1])}</span><span class="to">→ ${esc(c.next[2])}</span></div>${route(card.no)}<p>${esc(c.source)}</p><p class="url">yippine.github.io${lang === 'en' ? '/en' : ''}/cards/${id}</p></footer>
</body></html>`;
}

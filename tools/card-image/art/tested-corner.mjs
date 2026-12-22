// C13：真的畫出 200×50＝10,000 格，只有角落 27×19＝513 格實測過
export default function testedCorner(a) {
  const p = 4.27, s = 3, cols = 200, rows = 50, tc = 27, tr = 19, y0 = 4;
  let done = '', rest = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const d = `M${(i * p).toFixed(2)} ${(y0 + j * p).toFixed(2)}h${s}v${s}h-${s}z`;
    if (i < tc && j >= rows - tr) done += d; else rest += d;
  }
  const w = tc * p, top = y0 + (rows - tr) * p, bottom = y0 + rows * p;
  let out = `<path d="${rest}" style="fill:#c3cad2"/><rect x="-5" style="fill:#fff;stroke:#ffe27a;stroke-width:16" y="${top - 5}" width="${w + 7}" height="${bottom - top + 8}"/><rect x="-3" y="${top - 3}" width="${w + 3}" height="${bottom - top + 4}" style="fill:#fff"/><path d="${done}" style="fill:#0b5fd0"/>`;
  out += `<rect class="blue" x="-5" y="${top - 5}" width="${w + 7}" height="${bottom - top + 8}" rx="4"/>`;
  out += `<text class="num" x="-4" y="338" style="font-size:104px;font-weight:800;fill:#0b5fd0;letter-spacing:-.05em">513</text><text class="lab strong" x="186" y="292">${a.done[0]}</text><text class="lab" x="186" y="338">${a.done[1]}</text>`;
  // 剩下的：問號
  out += `<text class="num" x="${a.qX}" y="338" text-anchor="end" style="font-size:96px;font-weight:800;fill:#d1401f">?</text><text class="lab strong" x="${a.qX + 14}" y="292" style="fill:#d1401f">${a.rest[0]}</text><text class="lab" x="${a.qX + 14}" y="338">${a.rest[1]}</text>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

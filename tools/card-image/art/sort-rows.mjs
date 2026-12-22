// C9：左邊幾張歪七扭八的便條，右邊同樣張數排成表、五個標籤當欄位；整齊了，一張也沒少
const mark = [
  (x, y) => `<circle cx="${x}" cy="${y}" r="9" style="fill:#0b5fd0"/>`,
  (x, y) => `<path d="M${x - 7} ${y - 10}l17 10-17 10z" style="fill:#1f2328"/>`,
  (x, y) => `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" style="fill:#7fb0ec"/>`,
  (x, y) => `<path d="M${x} ${y - 12}l12 12-12 12-12-12z" style="fill:#e5ab00"/>`,
  (x, y) => `<circle cx="${x}" cy="${y}" r="8" style="stroke:#5c6570;stroke-width:5"/>`,
];
export default function sortRows(a) {
  const messy = [[76, 60, -24, '30241'], [180, 78, 17, '14302'], [84, 128, 11, '42013'], [186, 158, -15, '03124'], [78, 206, -9, '21430'], [182, 234, 21, '40312']];
  let out = '';
  for (const [x, y, r, order] of messy) {
    out += `<g transform="translate(${x} ${y}) rotate(${r}) scale(.93)"><rect class="sheet" x="-74" y="-19" width="148" height="38" rx="5"/>${[...order].map((m, i) => mark[m](-54 + i * 27, [4, -4, 2, -3, 4][i])).join('')}</g>`;
  }
  out += `<path class="ink" d="M268 146h30M286 133l14 13-14 13"/>`;
  const X0 = 316, top = 62, H = 35;
  const left = a.cols.map((_, i) => X0 + a.cols.slice(0, i).reduce((s, w) => s + w, 0)); // 各欄左緣，欄寬跟著標籤字數
  a.tags.forEach((t, i) => {
    const x = left[i], W = a.cols[i];
    out += `<path class="hlf" d="M${x + 1} 8h${W - 6}v42h${6 - W}z"/><text class="lab" style="font-size:34px;font-weight:700" x="${x + W / 2 - 2}" y="41" text-anchor="middle">${t}</text>`;
  });
  for (let r = 0; r < messy.length; r++) {
    const y = top + r * H;
    out += `<rect class="sheet" x="${X0}" y="${y}" width="538" height="${H - 5}" rx="4"/>`;
    for (let i = 0; i < 5; i++) out += mark[i](left[i] + a.cols[i] / 2 - 2, y + (H - 5) / 2);
  }
  const n = messy.length;
  out += `<text class="num big" x="98" y="336" text-anchor="end">${n}</text><text class="lab" x="112" y="332">${a.before}</text>`;
  out += `<text class="lab strong" x="${X0}" y="332">${a.still}</text><text class="num" x="${a.numX}" y="344" style="font-size:88px;font-weight:800;fill:#d1401f">${n}</text><text class="lab strong" x="${a.numX + 68}" y="332">${a.after}</text>`;
  out += `<text class="lab muted" x="852" y="332" text-anchor="end">${a.note}</text><path class="pen" d="M${X0} 362c70 8 180 6 ${a.numX - X0 + 160}-4"/>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

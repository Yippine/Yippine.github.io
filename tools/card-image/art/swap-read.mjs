// C10：上排＝積木算式（v2＝v1 抽掉舊密碼、插進雙重驗證）；下排＝AI 讀同一條式子，可能讀對、漏一塊、讀錯一塊
const S = 55;
const glyph = {
  user: `<circle class="ink thin" cx="0" cy="-9" r="8"/><path class="ink thin" d="M-15 17c0-18 30-18 30 0"/>`,
  door: `<path class="ink thin" d="M-11 17v-34h22v34zM4 0v2"/>`,
  pass: `<path class="pen" style="stroke-width:9" d="M-15 0h.1M0 0h.1M15 0h.1"/>`,
  phone: `<rect class="blue thin" x="-11" y="-19" width="22" height="38" rx="4"/><path class="blue thin" d="m-5 0 4 5 7-9"/>`,
};
const fill = { user: '#fff', door: '#fff', pass: '#fff1ec', phone: '#e3eefc' };
const edge = { user: '#1f2328', door: '#1f2328', pass: '#d1401f', phone: '#0b5fd0' };
// 一塊拼圖：左邊凹、右邊凸
function piece(k, x, y) {
  const h = S / 2, d = `M${-h} ${-h}H${h}V-9a10 10 0 1 1 0 18V${h}H${-h}V9a10 10 0 1 0 0-18z`;
  if (!k) return `<g transform="translate(${x} ${y})"><path d="${d}" style="stroke:#d1401f;stroke-width:4;stroke-dasharray:6 8"/></g>`;
  return `<g transform="translate(${x} ${y})"><path d="${d}" style="fill:${fill[k]};stroke:${edge[k]};stroke-width:4"/><g transform="translate(5 0) scale(.86)">${glyph[k]}</g></g>`;
}
const strip = (ks, cx, y) => ks.map((k, i) => [k, i]).reverse().sort((p, q) => !!p[0] - !!q[0]).map(([k, i]) => piece(k, cx + (i - 1) * S - 5, y)).join('');
export default function swapRead(a) {
  const y = 40, C = [86, 334, 556, 764];
  let out = strip(['user', 'phone', 'door'], C[0], y) + strip(['user', 'pass', 'door'], C[1], y) + piece('pass', C[2] - 5, y) + piece('phone', C[3] - 5, y);
  out += [['=', 211], ['+', 660]].map(([o, x]) => `<text class="num" style="font-size:54px;font-weight:700" x="${x}" y="${y + 18}" text-anchor="middle">${o}</text>`).join('');
  out += `<path class="ink" style="stroke-width:7" d="M445 ${y}h25"/>`;
  a.terms.forEach((t, i) => { out += `<text class="lab" style="font-size:34px" x="${C[i]}" y="116" text-anchor="middle">${t}</text>`; });
  out += `<path class="hlf" d="M0 146h854v10H0z"/><path class="blue" d="M0 151h854"/>`;
  // 機器人順著掃描線讀
  out += `<g transform="translate(20 194) scale(1.12)"><path class="ink" d="M52 14V2M20 14h64a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10Z"/><circle class="bluef" cx="35" cy="38" r="8"/><circle class="bluef" cx="69" cy="38" r="8"/><path class="ink" d="M38 57h28"/></g>`;
  out += `<text class="lab strong" x="78" y="334" text-anchor="middle">${a.ai}</text>`;
  const X = [292, 520, 748], ry = 244;
  out += `<path class="wire" d="M138 244h42"/><path class="wire" d="m170 233 12 11-12 11"/>`;
  out += strip(['user', 'phone', 'door'], X[0], ry) + strip(['user', null, 'door'], X[1], ry) + strip(['user', 'pass', 'door'], X[2], ry);
  a.reads.forEach((t, i) => {
    out += `<text class="lab strong" x="${X[i] + 16}" y="334" text-anchor="middle" style="fill:${i ? '#d1401f' : '#0b5fd0'}">${t}</text>`;
    const w = a.markX[i];
    out += i ? `<path class="pen" d="M${X[i] - w - 9} 311l18 18m0-18-18 18"/>` : `<path class="blue thick" d="m${X[i] - w - 13} 321 9 10 17-20"/>`;
  });
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

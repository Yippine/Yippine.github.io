// C11：同樣 8 個互相咬合的齒輪；左邊只載 4 個，咬合處斷開轉不起來；右邊全在，整組轉得動
const P = 98, R = 52, r = 42, N = 12; // P＝軸距，齒頂 R 與鄰輪齒根 r 剛好咬住
function gear(cx, cy, phase) {
  const q = [], u = Math.PI / N;
  for (let i = 0; i < N; i++) {
    const t = ((i * 360) / N + phase) * (Math.PI / 180);
    for (const [k, rad] of [[-0.44, r], [-0.2, R], [0.2, R], [0.44, r]]) q.push([cx + rad * Math.cos(t + k * u), cy + rad * Math.sin(t + k * u)].map((v) => v.toFixed(1)).join(' '));
  }
  return `M${q.join('L')}z`;
}
function bank(x0, y0, on) {
  let ghost = '', solid = '', cut = '';
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
    const has = (a, b) => on.includes(b * 4 + a), cx = x0 + 52 + i * P, cy = y0 + 52 + j * P, odd = (i + j) % 2;
    const d = gear(cx, cy, odd ? 15 : 0);
    if (!has(i, j)) { ghost += `<path d="${d}" style="stroke:#b4bcc5;stroke-width:3;stroke-dasharray:5 7"/>`; continue; }
    solid += `<path d="${d}" style="fill:${on.length === 8 ? '#e3eefc' : '#fff'};stroke:#0b5fd0;stroke-width:4"/>`;
    if (on.length === 8) { // 轉向箭頭，相鄰相反
      solid += `<g transform="translate(${cx} ${cy})${odd ? ' scale(-1 1)' : ''}"><path class="ink thin" d="M-17 9A19 19 0 1 1 15 12M24 3 15 13 4 6"/></g>`;
    } else solid += `<circle cx="${cx}" cy="${cy}" r="11" style="stroke:#0b5fd0;stroke-width:4"/>`;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + a, nj = j + b;
      if (ni < 0 || ni > 3 || nj < 0 || nj > 1 || has(ni, nj)) continue;
      const mx = cx + (a * P) / 2, my = cy + (b * P) / 2;
      cut += `<path class="pen" d="M${mx - 9} ${my - 9}l18 18m0-18-18 18"/>`;
    }
  }
  return ghost + solid + cut;
}
export default function gears(a) {
  let out = bank(0, 6, [0, 1, 3, 6]) + bank(456, 6, [0, 1, 2, 3, 4, 5, 6, 7]);
  out += `<path class="wire" d="M427 10v330"/>`;
  [[0, a.part, '#d1401f'], [456, a.full, '#0b5fd0']].forEach(([x, [n, unit, says], c]) => {
    out += `<text class="num" x="${x}" y="312" style="font-size:88px;font-weight:800;fill:${c}">${n}</text>`;
    out += `<text class="lab" x="${x + 72}" y="274" style="font-size:36px">${unit}</text><text class="lab strong" x="${x + 72}" y="318" style="fill:${c}">${says}</text>`;
  });
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

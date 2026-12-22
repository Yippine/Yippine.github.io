// C7：左邊全部給，機器人被紙埋住；右邊只給一角，手電筒沒照到已經有的退款，又疊了一個；出事補說明，又推回左邊
const robot = (x, y, eyes) => `<g transform="translate(${x} ${y})"><path class="ink" d="M36 0v-14"/><circle class="inkf" cx="36" cy="-17" r="5"/><rect class="ink" width="72" height="54" rx="9" style="fill:#fff"/>${eyes}</g>`;
export default function dilemma(a) {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let out = '';
  // 左：紙山（先畫機器人，再用紙蓋住）
  const sheet = (x, y, r) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r.toFixed(0)})"><rect class="sheet" x="-30" y="-20" width="60" height="40"/><path class="cells" d="M-20-8h40M-20 1h40M-20 10h24"/></g>`;
  const pile = [];
  for (let row = 0; row < 6; row++) {
    const y = 104 + row * 32, half = 36 + row * 17, n = 2 + row;
    for (let k = 0; k < n; k++) pile.push([150 - half + (2 * half * k) / (n - 1) + rnd() * 12 - 6, y + rnd() * 10, rnd() * 50 - 25]);
  }
  out += pile.slice(0, 5).map((p) => sheet(...p)).join('');
  out += robot(114, 70, '<path class="pen" d="m16 18 12 12M28 18 16 30M44 18l12 12M56 18 44 30" style="stroke-width:5"/>');
  out += pile.slice(2).map((p) => sheet(...p)).join('');
  out += [[104, 132, -14], [196, 130, 12], [150, 140, 3], [190, 70, 24]].map((p) => sheet(...p)).join(''); // 蓋到下巴，頭上也一張
  // 右：系統是一片格子，光只照到一角
  const gx = 632, gy = 30, w = 52, g = 58;
  const lit = new Set(['0,2', '0,3', '1,2', '1,3']);
  out += `<path class="hlf" d="M588 214 632 128V280Z" style="opacity:.55"/><rect class="hlf" x="622" y="138" width="124" height="124" rx="8" style="opacity:.55"/>`;
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    const on = lit.has(`${c},${r}`), x = gx + c * g - 4, y = gy + r * g - 4;
    out += `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="6" style="fill:${on ? '#fff' : '#dfe3e8'};stroke:${on ? '#0b5fd0' : '#a9b1ba'};stroke-width:4"/>`;
    if (on) out += `<path class="blue thin" d="M${x + 13} ${y + 19}h26M${x + 13} ${y + 33}h16"/>`;
  }
  const back = (x, y, c) => `<path d="M${x + 20} ${y + 11}l-9 9 9 9M${x + 11} ${y + 20}h20a10 10 0 0 1 0 20H${x + 18}" style="stroke:${c};stroke-width:5"/>`;
  out += back(gx + 2 * g - 4, gy + g - 4, '#5c6570');
  out += `<rect class="hot" x="640" y="112" width="${w}" height="${w}" rx="6" style="stroke-width:5"/>` + back(640, 112, '#d1401f');
  out += robot(508, 186, '<circle class="bluef" cx="24" cy="24" r="7"/><circle class="bluef" cx="50" cy="24" r="7"/>');
  // 中間：推來推去的圈
  out += '<path class="pen" d="M322 106C360 56 440 56 478 106M478 106l-3-25M478 106l-25-5M478 252C440 302 360 302 322 252M322 252l3 25M322 252l25 5"/>';
  out += `<text class="lab strong" x="400" y="240" text-anchor="middle" style="fill:#d1401f">${a.loop}</text>`;
  out += `<text class="lab strong" x="152" y="352" text-anchor="middle">${a.all}</text><text class="lab strong" x="694" y="352" text-anchor="middle">${a.part}</text>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

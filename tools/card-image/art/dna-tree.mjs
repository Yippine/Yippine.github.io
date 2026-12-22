// C12：樹幹就是 DNA 雙螺旋，橫桿只有三種規則；枝葉自己長，長歪的那一枝被規則閘擋下
export default function dnaTree(a) {
  const cx = 424, top = 176, bot = 368, A = 40, turns = 1.5;
  const at = (y, s) => cx + s * A * Math.cos(((y - top) / (bot - top)) * turns * 2 * Math.PI);
  const strand = (s) => { let d = ''; for (let y = top; y <= bot; y += 4) d += `${d ? 'L' : 'M'}${at(y, s).toFixed(1)} ${y}`; return d; };
  const kinds = ['#ffe27a', '#7fb0ec', '#1f2328'], ys = [190, 226, 254, 290, 318, 354];
  let out = '';
  ys.forEach((y, i) => { out += `<path d="M${at(y, -1)} ${y}H${at(y, 1)}" style="stroke:${kinds[i >> 1]};stroke-width:10;stroke-linecap:butt"/>`; });
  out += `<path class="blue thick" d="${strand(1)}"/><path class="ink thick" d="${strand(-1)}"/>`;
  a.rules.forEach((t, i) => {
    const y = 208 + i * 64;
    out += `<rect x="0" y="${y - 13}" width="26" height="26" rx="5" style="fill:${kinds[i]};stroke:#1f2328;stroke-width:3"/><text class="lab strong" style="font-size:36px" x="42" y="${y + 13}">${t}</text>`;
    out += `<path class="dim" stroke-dasharray="3 9" d="M${a.leadX[i]} ${y}H372"/>`;
  });
  // 枝葉
  const leaf = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C8-20 32-20 44 0 32 20 8 20 0 0Z" style="fill:${c === 'pen' ? '#fff1ec' : '#e3eefc'};stroke:${c === 'pen' ? '#d1401f' : '#0b5fd0'};stroke-width:4"/>`;
  out += '<g transform="translate(24 0)">';
  out += `<path class="ink" d="M360 176C350 130 300 120 236 112M345 148C326 112 306 76 300 42M440 176C436 120 420 90 408 48M427 107C450 84 470 66 492 46"/>`;
  out += [[236, 112, 190], [268, 114, 120], [300, 42, 250], [310, 80, 185], [313, 86, 320], [408, 48, 275], [417, 74, 205], [492, 46, 320], [466, 66, 20], [456, 74, 275]].map((l) => leaf(...l)).join('');
  // 長歪的一枝與規則閘
  out += `<path class="pen" d="M440 176C480 150 520 196 566 186S626 150 662 152"/>` + [[506, 172, 300], [556, 187, 60], [606, 170, 280]].map((l) => leaf(...l, 'pen')).join('');
  out += `<path d="M682 52h34v226h-34z" style="fill:#fff"/><path class="hlf" d="${[0, 1, 2, 3].map((i) => `M682 ${80 + i * 56}l34-28v28l-34 28z`).join('')}"/><path class="ink" d="M682 52h34v226h-34zM656 280h86"/>`;
  out += `<path class="pen thin" d="M660 128l-14-12M656 176l-12 14"/>`;
  out += '</g>';
  out += `<text class="lab strong" x="${a.gateX}" y="326" text-anchor="middle">${a.gate}</text><text class="lab strong" x="580" y="270" text-anchor="middle" style="fill:#d1401f">${a.drift}</text>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

// C1：冰山。水面上只有你說的那一句，水面下整塊（購物車、付款、出貨、退款、會員、庫存）都沒說，AI 只能猜
export default function iceberg(a) {
  const W = 112;
  const at = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
  const pics = {
    cart: '<path class="blue thin" d="M0 4h9l8 28h24l7-20H12"/><circle class="bluef" cx="20" cy="42" r="4"/><circle class="bluef" cx="38" cy="42" r="4"/>',
    card: '<path class="blue thin" d="M0 6h50v34H0zM0 18h50M8 31h12"/>',
    box: '<path class="blue thin" d="M2 14 25 3l23 11v24L25 48 2 38zM2 14l23 11 23-11M25 25v23"/>',
    back: '<path class="blue thin" d="M14 4 3 15l11 11M3 15h28a13 13 0 0 1 0 27H12"/>',
    user: '<circle class="blue thin" cx="24" cy="13" r="10"/><path class="blue thin" d="M4 46c0-14 8-19 20-19s20 5 20 19"/>',
    shelf: '<path class="blue thin" d="M2 2v46M48 2v46M2 24h46M2 46h46M10 10h13v14M28 32h13v14"/>',
  };
  const spots = [['cart', 78, 150], ['card', 214, 142], ['user', 346, 146], ['box', 150, 232], ['back', 288, 226], ['shelf', 410, 208]];
  const wave = (x, n) => `M${x} ${W}q14-12 28 0${'t28 0'.repeat(n - 1)}`;
  let out = `<path d="${wave(4, 2)}${wave(294, 20)}" style="stroke:#7fb0ec;stroke-width:5"/>`;
  // 水面下：大、尖底、有稜面
  out += `<path d="M66 ${W} 24 176 52 246 116 300 178 326 262 370 330 338 424 300 512 262 548 190 470 134 286 ${W}Z" style="fill:#e6f0fd;stroke:#0b5fd0;stroke-width:5"/>`;
  out += `<path d="M24 176 66 208 52 246M116 300 134 292M178 326 262 292 330 338M262 292V370M512 262 486 280M548 190 508 196 470 134" style="stroke:#a9c9f2;stroke-width:4"/>`;
  out += `<path class="ink" d="M96 ${W} 116 66 150 50 184 8 214 40 226 74 252 ${W}Z" style="fill:#fff"/><path class="soft" d="M184 8l-10 56 24 48M150 50l24 14M226 74l-36 14"/>`;
  for (const [k, x, y] of spots) out += at(x, y, `${pics[k]}<text class="num q" x="60" y="42">?</text>`);
  out += `<text class="lab strong" x="300" y="72" style="font-size:36px">${a.said}</text>`;
  a.unsaid.forEach((t, i) => { out += `<text class="lab strong" x="604" y="${226 + i * 52}"${i ? ' style="fill:#d1401f"' : ''}>${t}</text>`; });
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

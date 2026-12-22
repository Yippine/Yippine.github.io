// C6：四組比賽、四條跑道，每一組都在半路爆掉，終點線沒有人到
const star = (cx, cy, R, r, n = 11) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (Math.PI * i) / n - Math.PI / 2, d = i % 2 ? r : R;
  return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
}).join(' ');
const racers = [
  // 越疊越高的規格
  '<path class="sheet" style="stroke:#1f2328" d="M-19 14h38v6h-38zM-16 6h38v6h-38zM-21-2h38v6h-38zM-17-10h38v6h-38zM-20-18h38v6h-38z"/>',
  // 基因雙股
  '<path class="ink thin" d="M-20-16C-4-16 4 16 20 16M-20 16C-4 16 4-16 20-16M-15-13v26M15-13v26"/>',
  // 一小張規格，後面拖著時鐘（歷史）
  '<path class="ink thin" d="M-22-18h20v28h-20zM-17-9h10M-17 0h10"/><circle class="ink thin" cx="11" cy="6" r="13" style="fill:#fff"/><path class="ink thin" d="M11-1v8l5 3"/>',
  // 原子
  '<circle class="inkf" r="5"/><g class="ink" style="stroke-width:3"><path d="M-23 0a23 9 0 1 0 46 0a23 9 0 1 0-46 0"/><path transform="rotate(60)" d="M-23 0a23 9 0 1 0 46 0a23 9 0 1 0-46 0"/><path transform="rotate(120)" d="M-23 0a23 9 0 1 0 46 0a23 9 0 1 0-46 0"/></g>',
];
export default function race(a) {
  const F = 820, xs = [424, 380, 434, 402];
  let out = '';
  a.lanes.forEach(([name, why], i) => {
    const y = 74 + i * 92, x = xs[i];
    out += `<path class="blue" d="M4 ${y}H${x - 44}"/><path class="soft" stroke-dasharray="4 14" d="M${x + 48} ${y}H${F - 12}"/>`;
    out += `<polygon points="${star(x, y - 26, 44, 32)}" class="hot" style="stroke-width:4"/><g transform="translate(${x} ${y - 26})">${racers[i]}</g>`;
    out += `<text class="lab strong" x="4" y="${y - 18}">${name}</text>`;
    out += `<text class="lab strong" x="486" y="${y - 18}" style="fill:#d1401f">${why}</text>`;
  });
  for (let r = 0; r < 22; r++) for (let c = 0; c < 2; c++) if ((r + c) % 2) out += `<rect class="inkf" x="${F + c * 16}" y="${8 + r * 16}" width="16" height="16"/>`;
  out += `<rect class="ink" x="${F}" y="8" width="32" height="352" style="stroke-width:3"/>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

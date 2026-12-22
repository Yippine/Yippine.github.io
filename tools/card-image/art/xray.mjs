// C8：四種寫法各照一張 X 光掛在燈箱上，外形都不同，紅圈圈到的病灶一模一樣：一條一條列
const shapes = [
  '<path d="M26 34h144a10 10 0 0 1 10 10v116a10 10 0 0 1-10 10H78l-28 26v-26H26a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10Z"/>',
  '<path d="M30 22h100l36 36v142H30zM130 22v36h36"/>',
  '<path d="M70 18h56v24H70zM98 42v16M98 170v10M42 186v-6h112v6M20 186h44v20H20zM132 186h44v20h-44z"/>',
  '<path d="M64 24q-24 0-24 24v38q0 24-20 26 20 2 20 26v38q0 24 24 24M132 24q24 0 24 24v38q0 24 20 26-20 2-20 26v38q0 24-24 24"/>',
];
export default function xray(a) {
  const w = 196, gap = (854 - w * 4) / 3, H = 222, top = 26;
  let out = '<path class="soft thick" d="M4 12H850"/>';
  shapes.forEach((s, i) => {
    const x = i * (w + gap);
    out += `<g transform="translate(${x.toFixed(1)} ${top})"><path class="ink" d="M50-20v24M146-20v24"/><rect class="inkf" width="${w}" height="${H}" rx="10"/>`;
    out += `<g style="stroke:#7fb0ec;stroke-width:5">${s}</g><circle cx="98" cy="112" r="47" style="fill:#1f2328;stroke:#ff6a45;stroke-width:7"/>`;
    out += [86, 103, 120, 137].map((y) => `<path d="M74 ${y}h1M86 ${y}h36" style="stroke:#fff;stroke-width:6"/>`).join('');
    out += `</g><text class="lab strong" x="${(x + w / 2).toFixed(1)}" y="290" text-anchor="middle">${a.names[i]}</text>`;
  });
  out += `<path class="pen" d="M98 304v8q0 8 8 8H748q8 0 8-8v-8"/>`;
  out += `<text class="lab strong" x="427" y="366" text-anchor="middle" style="fill:#d1401f">${a.cause}</text>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

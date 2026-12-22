// C2：左邊的對話視窗一關就碎成粉飛走（連同糾正過的每一句），右邊下次打開是空的
export default function crumble(a) {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const top = 6, bot = 350;
  // 視窗：左、上、下框是實線，越靠右越斷
  let out = `<path class="ink" d="M330 ${top}H20a14 14 0 0 0-14 14V${bot - 14}a14 14 0 0 0 14 14H270M6 62H350"/>`;
  out += `<path class="ink" stroke-dasharray="16 14" d="M346 ${top}h84M290 ${bot}h110M366 62h66"/>`;
  out += `<circle class="inkf" cx="32" cy="34" r="6"/><circle class="inkf" cx="54" cy="34" r="6"/>`;
  out += '<path class="pen" d="m394 24 20 20M414 24l-20 20"/>';
  a.fixes.forEach((t, i) => {
    const y = 82 + i * 88;
    out += `<path d="M${330 - i * 14} ${y}H42a12 12 0 0 0-12 12v44a12 12 0 0 0 12 12H${316 - i * 14}" style="fill:#fff;stroke:#0b5fd0;stroke-width:4"/>`;
    out += `<path class="blue thin" stroke-dasharray="10 12" d="M${342 - i * 14} ${y}h44M${328 - i * 14} ${y + 68}h50"/>`;
    out += `<text class="lab" x="50" y="${y + 47}">${t}</text>`;
  });
  // 碎片：越往右越小越疏
  for (let i = 0; i < 120; i++) {
    const t = rnd() ** 1.25, x = 356 + rnd() * 26 + t * 176, y = 74 + rnd() * 264 - t * 50, s = 15 - t * 10;
    const c = ['#0b5fd0', '#1f2328', '#9cc0ee', '#a9b1ba'][Math.floor(rnd() * 4)];
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" transform="rotate(${Math.floor(rnd() * 60 * t)} ${x.toFixed(1)} ${y.toFixed(1)})" style="fill:${c};opacity:${(1 - t * 0.6).toFixed(2)}"/>`;
  }
  // 下次：空白的新對話
  out += `<rect class="ink" x="592" y="${top}" width="256" height="${bot - top}" rx="14" style="fill:#fff"/><path class="ink" d="M592 62h256"/><circle class="inkf" cx="618" cy="34" r="6"/><circle class="inkf" cx="640" cy="34" r="6"/>`;
  out += `<text class="lab strong" x="720" y="188" text-anchor="middle">${a.again[0]}</text><text class="lab strong" x="720" y="238" text-anchor="middle" style="fill:#d1401f">${a.again[1]}</text>`;
  out += `<path class="soft" d="M614 282h212v48H614z"/><path class="blue" d="M632 294v24"/>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

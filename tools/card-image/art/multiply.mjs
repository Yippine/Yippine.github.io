// C3：10 張（功能）× 每張 4×5 格（角色×狀態）＝真的畫出 200 格的紙堆，右邊是直式乘法
export default function multiply(a) {
  const hw = 40, hh = 20, gap = 18, sheets = 10, m = 4, n = 5;
  const ox = 240, top = 12; // 最上面那張紙的頂點
  const p = (i, j, s) => [ox + (j - i) * hw, top + (i + j) * hh + s * gap];
  const pt = (...q) => q.map((v) => v.join(',')).join(' ');
  let out = '';
  for (let s = sheets - 1; s >= 0; s--) {
    const paper = s === 0 ? 'sheet top' : 'sheet';
    out += `<polygon class="${paper}" points="${pt(p(0, 0, s), p(0, n, s), p(m, n, s), p(m, 0, s))}"/>`;
    if (s === 0) out += `<polygon class="hlf" points="${pt(p(2, 2, 0), p(2, 3, 0), p(3, 3, 0), p(3, 2, 0))}"/>`;
    let grid = '';
    for (let i = 1; i < m; i++) grid += `M${p(i, 0, s)}L${p(i, n, s)}`;
    for (let j = 1; j < n; j++) grid += `M${p(0, j, s)}L${p(m, j, s)}`;
    out += `<path class="cells" d="${grid}"/>`;
  }
  // 尺寸線：左＝張數（10），左下＝4，右下＝5
  const [lx, ly] = p(m, 0, 0), [, lb] = p(m, 0, sheets - 1);
  out += `<path class="dim" d="M${lx - 20} ${ly}v${lb - ly}M${lx - 30} ${ly}h20M${lx - 30} ${lb}h20"/>`;
  out += `<text class="num dimt" x="${lx - 36}" y="${(ly + lb) / 2 + 13}" text-anchor="end">10</text>`;
  const [bx, by] = p(m, n, sheets - 1), [rx, ry] = p(0, n, sheets - 1);
  out += `<text class="num dimt" x="${(bx + rx) / 2 + 26}" y="${(by + ry) / 2 + 38}">4</text>`;
  out += `<text class="num dimt" x="${(lx + bx) / 2 - 26}" y="${(lb + by) / 2 + 38}" text-anchor="end">5</text>`;
  // 直式乘法
  const X = 640;
  a.rows.forEach(([v, label], i) => {
    const y = 52 + i * 62;
    if (i) out += `<text class="num op" x="526" y="${y}">×</text>`;
    out += `<text class="num big" x="${X}" y="${y}" text-anchor="end">${v}</text><text class="lab" x="${X + 24}" y="${y - 4}">${label}</text>`;
  });
  out += `<path class="ink" d="M520 202H842"/>`;
  out += `<text class="num total" x="${X + 26}" y="314" text-anchor="end">${a.total}</text>`;
  out += `<text class="lab strong" x="${X + 48}" y="262">${a.unit}</text><text class="lab muted" x="${X + 48}" y="308">${a.note}</text>`;
  out += `<path class="pen" d="M500 338c60 14 190 8 346-6"/>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

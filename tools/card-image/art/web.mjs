// C5：程式與契約互相牽連的線網；動一段程式（紅），牽動的線跟契約一起變紅，右邊是要回答的四個問題
export default function web(a) {
  const ys = [92, 164, 236, 308], L = 70, R = 350, hot = 1;
  const links = [[0, 0], [0, 1], [0, 3], [1, 0], [1, 2], [1, 3], [2, 1], [2, 2], [2, 0], [3, 3], [3, 1], [3, 2]];
  const line = ([i, j], c) => `<path class="${c}" d="M${L + 42} ${ys[i]}C${L + 140} ${ys[i]} ${R - 130} ${ys[j]} ${R - 32} ${ys[j]}"/>`;
  let out = `<text class="lab strong" x="${L}" y="36" text-anchor="middle">${a.left}</text><text class="lab strong" x="${R}" y="36" text-anchor="middle">${a.right}</text>`;
  out += links.filter(([i]) => i !== hot).map((l) => line(l, 'wire')).join('');
  out += links.filter(([i]) => i === hot).map((l) => line(l, 'pen')).join('');
  const hit = new Set(links.filter(([i]) => i === hot).map(([, j]) => j));
  ys.forEach((y, i) => {
    const h = i === hot;
    out += `<rect class="tile ${h ? 'hot' : ''}" x="${L - 40}" y="${y - 28}" width="80" height="56" rx="10"/>`;
    out += `<path class="${h ? 'pen' : 'ink'}" d="M${L - 10} ${y - 14}q-8 0-8 7t-7 7q7 0 7 7t8 7M${L + 10} ${y - 14}q8 0 8 7t7 7q-7 0-7 7t-8 7"/>`;
    const r = hit.has(i);
    out += `<path class="tile ${r ? 'hot' : ''}" d="M${R - 30} ${y - 29}h42l18 17v41h-60z"/><path class="${r ? 'pen' : 'blue'} thin" d="M${R - 18} ${y - 8}h26M${R - 18} ${y + 4}h36M${R - 18} ${y + 16}h22"/>`;
  });
  out += `<path class="pen thin" d="M20 ${ys[hot]}H2M22 ${ys[hot] - 20}l-15-9M22 ${ys[hot] + 20}l-15 9"/>`; // 「改了這裡」的記號
  a.asks.forEach((q, i) => {
    out += `<circle class="hlf" cx="468" cy="${ys[i]}" r="25"/><text class="num q" x="468" y="${ys[i] + 14}" text-anchor="middle">?</text><text class="lab ask" x="508" y="${ys[i] + 14}">${q}</text>`;
  });
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

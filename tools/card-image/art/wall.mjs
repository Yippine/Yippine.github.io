// C4：左邊一張全局圖很好懂；細節補回來，變成 20×10＝真的畫出 200 張小圖的一面牆，人站在牆前仰頭
const mini = [
  '<path d="M9 3h10v5H9zM2 16h9v5H2zM17 16h9v5h-9zM14 8v4M6 16v-4h16v4"/>', // 架構圖
  '<path d="M14 3l7 5-7 5-7-5zM14 13v3M9 16h10v5H9z"/>', // 流程圖
  '<path d="M3 5h10M8 10h12M5 15h8M14 20h11"/>', // 甘特圖
  '<path d="M3 6h7M3 17h7M10 3h4a8.500 8.500 0 0 1 0 17h-4zM22 11.500h4"/>', // 邏輯圖
];
export default function wall(a) {
  const X = 232, px = 31.2, py = 29;
  let out = '';
  for (let r = 0; r < 10; r++) for (let c = 0; c < 20; c++) {
    const hot = r === 6 && c === 13;
    out += `<g transform="translate(${(X + c * px).toFixed(1)} ${2 + r * py})"><rect width="28" height="25" style="fill:${hot ? '#ffe27a' : '#fff'};stroke:#0b5fd0;stroke-width:2"/><g style="stroke:${hot ? '#1f2328' : '#6fa3e4'};stroke-width:1.800">${mini[(c * 7 + r * 5 + ((c * r) % 3)) % 4]}</g></g>`;
  }
  // 全局圖
  out += '<rect x="2" y="2" width="172" height="118" style="fill:#fff;stroke:#0b5fd0;stroke-width:4"/>';
  out += '<path class="hlf" d="M62 16h52v28H62z"/><path class="ink" d="M62 16h52v28H62zM16 78h42v26H16zM118 78h42v26h-42zM67 78h42v26H67z" style="stroke-width:4"/><path class="blue thin" d="M88 44v34M37 78V61h102v17"/>';
  out += `<text class="lab strong" x="88" y="166" text-anchor="middle">${a.overview}</text>`;
  // 仰頭看牆的人
  out += '<g transform="translate(160 249) scale(.74)"><circle class="inkf" cx="30" cy="22" r="19"/><path class="inkf" d="M8 50q18-10 38 0l8 50H44l-3 58H29l-3-42-3 42H11L10 100H0z"/></g>';
  out += '<path class="ink" d="M4 367H850"/>';
  out += `<text x="${X}" y="345"><tspan class="lab strong">${a.back}</tspan></text>`;
  out += `<text x="852" y="345" text-anchor="end" class="lab"><tspan style="font-family:'JetBrains Mono Variable';font-size:58px;font-weight:800;fill:#d1401f">200</tspan><tspan dx="14" style="font-weight:700">${a.unit}</tspan><tspan dx="14" style="font-size:34px;fill:#5c6570">${a.note}</tspan></text>`;
  return `<svg class="art" viewBox="0 0 854 372">${out}</svg>`;
}

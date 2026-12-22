// C9–C13 的小圖示（120×120），寫法同 icons.mjs
const svg = (body) => `<svg viewBox="0 0 120 120" aria-hidden="true">${body}</svg>`;
export const icons = {
  // 清單長到紙外面，還在往下列
  'endless-list': svg(`
    <path class="ink" d="M20 84V10h80v74"/>
    <path class="soft" d="M50 30h34M50 50h34M50 70h34"/><path class="blue" d="M34 30h2M34 50h2M34 70h2"/>
    <path class="ink" stroke-dasharray="7 10" d="M20 94v16M100 94v16"/><path class="pen" d="M60 84v26M48 99l12 12 12-12"/>`),
  // 一疊標籤
  tags: svg(`
    <path class="soft" d="M52 14h42l16 18v50"/>
    <path class="hlf" d="M12 34h52l34 34-38 38-48-48z"/><path class="ink" d="M12 34h48l38 38-34 34-52-52z"/>
    <circle class="paper ink" cx="32" cy="52" r="7"/><path class="blue" d="M54 56l22 22M44 68l18 18"/>`),
  // 分格的櫃子被劃掉，旁邊是疊起來的積木
  'build-not-sort': svg(`
    <path class="soft" d="M8 12h44v44H8zM30 12v44M8 34h44"/><path class="pen" d="M4 60 56 8"/>
    <path class="ink" d="M24 82h40v28H24zM64 82h40v28H64z"/><path class="hlf" d="M46 54h40v28H46z"/><path class="ink" d="M46 54h40v28H46z"/>
    <path class="blue" d="M66 14v24M56 28l10 11 10-11"/>`),
  // 四種不同的單位，中間用加號接起來
  'units-ops': svg(`
    <circle class="ink" cx="28" cy="28" r="18"/><path class="ink" d="M75 11h34v34H75zM28 74l20 34H8z"/><path class="ink" d="m92 71 20 20-20 20-20-20z"/>
    <path class="hlf" d="M44 44h32v32H44z"/><path class="blue thick" d="M60 48v24M48 60h24"/>`),
  // 紙塞爆箱子
  overflow: svg(`
    <path class="soft" d="M30 58 20 18l30-8 12 48M58 58l6-50 32 4-6 46"/>
    <path class="blue" d="M32 28l16-4M36 40l15-4M72 22l14 2M71 35l14 2"/>
    <path class="ink" d="M16 60h88l-8 50H24z"/><path class="pen" d="M8 44 2 34M112 44l6-10M108 74l10 4M12 74 2 78"/>`),
  // 八份規則，只挑其中四份
  'pick-four': svg([0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const x = 5 + (i % 4) * 29, y = 18 + (i >> 2) * 46, on = [0, 1, 4, 6].includes(i);
    return `${on ? `<path class="hlf" d="M${x} ${y}h23v36h-23z"/>` : ''}<path class="${on ? 'blue' : 'soft'}" d="M${x} ${y}h23v36h-23z"/>`;
  }).join('')),
  // 條文越疊越高
  'rules-pile': svg(`
    <path class="ink" d="M10 92h66v18H10zM14 70h66v18H14zM8 48h66v18H8z"/><path class="hlf" d="M16 26h66v18H16z"/><path class="ink" d="M16 26h66v18H16z"/>
    <path class="soft" stroke-dasharray="8 9" d="M12 20V6h64"/><path class="pen" d="M102 108V22M90 36l12-14 12 14"/>`),
  // 一顆種子發芽
  sprout: svg(`
    <path class="ink" d="M6 84h34M80 84h34"/><ellipse cx="60" cy="92" rx="20" ry="16" style="fill:#ffe27a;stroke:#1f2328;stroke-width:5"/>
    <path class="blue" d="M60 76V38M60 52C40 54 26 42 24 20c22 0 36 10 36 32ZM60 40c0-20 14-30 36-30-2 20-16 32-36 30Z"/>`),
  // 模型能力一階一階往上，後面是問號
  'stronger-ask': svg(`
    <path class="ink" d="M8 84h18v26H8zM36 62h18v48H36zM64 38h18v72H64z"/><path class="blue" d="M8 56 58 14M40 12h20v19"/>
    <path class="pen thick" d="M92 62c0-18 24-17 22-1-1 10-11 10-11 23"/><path class="pen thick" d="M103 103v1"/>`),
  // 長文件壓成 0.40 倍高的短文件（照比例畫）
  compress: svg(`
    <path class="ink" d="M8 10h38v100H8z"/><path class="soft" d="M18 26h18M18 42h18M18 58h18M18 74h18M18 90h18"/>
    <path class="blue" d="M56 60h12M62 52l8 8-8 8"/>
    <path class="hlf" d="M78 40h38v40H78z"/><path class="ink" d="M78 40h38v40H78z"/><path class="blue" d="M88 54h18M88 67h18"/>`),
};

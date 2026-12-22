// 小圖示（120×120）：ink＝主線、blue＝重點、pen＝紅筆批改、hl＝螢光筆
const svg = (body) => `<svg viewBox="0 0 120 120" aria-hidden="true">${body}</svg>`;
export const icons = {
  // 對話框正在消失，裡面的字被劃掉
  'chat-gone': svg(`
    <path class="ink" stroke-dasharray="9 10" d="M22 18h76a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H56L34 106V86H22a12 12 0 0 1-12-12V30a12 12 0 0 1 12-12Z"/>
    <path class="soft" d="M30 42h58M30 60h38"/>
    <path class="pen" d="M26 68 94 34"/>`),
  // 一頁規格，旁邊打勾
  'spec-check': svg(`
    <path class="hlf" d="M30 45h48v13H30z"/>
    <path class="ink" d="M18 10h52l22 22v78H18z"/><path class="ink" d="M70 10v22h22"/>
    <path class="blue" d="M34 51h40M34 69h34M34 87h20"/>
    <circle class="paper" cx="88" cy="86" r="24"/><path class="blue thick" d="m77 87 8 9 16-19"/>`),
  // 機器人用掃描線在讀
  robot: svg(`
    <path class="ink" d="M60 24V10M24 24h72a10 10 0 0 1 10 10v42a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10V34a10 10 0 0 1 10-10Z"/>
    <circle class="inkf" cx="60" cy="9" r="6"/>
    <circle class="bluef" cx="42" cy="50" r="9"/><circle class="bluef" cx="78" cy="50" r="9"/>
    <path class="ink" d="M44 71h32"/>
    <path class="hlf" d="M10 97h100v14H10z"/><path class="blue" d="M10 104h100"/>`),
  // 程式前後各一道關卡，通過才放行
  gates: svg(`
    <path class="ink" d="M44 46h32v34H44z"/><path class="blue" d="M14 34v58M106 34v58"/>
    <path class="ink" d="M20 63h18M82 63h18"/>
    <path class="blue thick" d="m3 17 8 9 15-18M95 17l8 9 15-18"/>`),
};

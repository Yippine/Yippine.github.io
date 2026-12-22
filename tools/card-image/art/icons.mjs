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
  // 只說一句：一個對話框，裡面只有一行
  'one-line': svg(`
    <path class="ink" d="M22 20h76a12 12 0 0 1 12 12v42a12 12 0 0 1-12 12H56L34 106V86H22a12 12 0 0 1-12-12V32a12 12 0 0 1 12-12Z"/>
    <path class="hlf" d="M26 47h68v14H26z"/><path class="blue" d="M30 53h60"/>`),
  // 做好的網站，旁邊閃一下
  'site-done': svg(`
    <path class="ink" d="M8 30h88v76H8zM8 50h88"/><circle class="inkf" cx="20" cy="40" r="4"/><circle class="inkf" cx="33" cy="40" r="4"/>
    <path class="blue" d="M22 64h26v28H22zM60 66h22M60 78h22M60 90h12"/>
    <path class="hlf" d="M98 2l6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/>`),
  // 用白話開口：嘴邊的聲音變成程式
  'talk-code': svg(`
    <circle class="ink" cx="32" cy="38" r="20"/><path class="ink" d="M4 106c0-26 12-38 28-38s28 12 28 38"/>
    <path class="hlf" d="M66 14h50v44H66z"/><path class="blue" d="m82 24-10 12 10 12M100 24l10 12-10 12"/>`),
  // 一來一往：兩個對話框互相接話
  'back-forth': svg(`
    <path class="ink" d="M8 10h62v34H30L18 56V44H8z"/><path class="soft" d="M20 27h36"/>
    <path class="blue" d="M112 62H46v36h42l12 13V98h12z"/><path class="blue" d="M58 80h26"/><path class="pen" d="m90 74 10 12M100 74 90 86"/>`),
  // 整頁都是字，要的關係散在裡面
  'text-page': svg(`
    <path class="ink" d="M16 8h88v104H16z"/>
    <path class="hlf" d="M28 38h26v12H28zM66 80h26v12H66z"/>
    <path class="soft" d="M28 26h64M28 44h64M28 58h64M28 72h64M28 86h64M28 100h40"/>`),
  // 流程圖：一眼看到先後與分支
  flow: svg(`
    <path class="ink" d="M40 6h40v24H40z"/><path class="hlf" d="m60 42 22 18-22 18-22-18z"/><path class="blue" d="m60 42 22 18-22 18-22-18zM60 30v12M38 60H22v28M82 60h16v28"/>
    <path class="ink" d="M4 88h36v24H4zM80 88h36v24H80z"/>`),
  // 四條路，每條盡頭都爆
  'four-dead': svg(`
    <path class="ink" d="M8 18h62M8 46h62M8 74h62M8 102h62"/>
    <path class="pen" d="m88 10 16 16M104 10 88 26M88 38l16 16M104 38 88 54M88 66l16 16M104 66 88 82M88 94l16 16M104 94l-16 16"/>`),
  // 比賽：獎盃裡是一個機器人
  contest: svg(`
    <path class="ink" d="M30 10h60v34a30 30 0 0 1-60 0zM30 20H10c0 22 8 30 22 32M90 20h20c0 22-8 30-22 32M60 74v20"/>
    <path class="hlf" d="M34 96h52v14H34z"/><path class="ink" d="M34 96h52v14H34z"/>
    <circle class="bluef" cx="48" cy="34" r="6"/><circle class="bluef" cx="72" cy="34" r="6"/><path class="blue" d="M50 52h20"/>`),
  // 量表：到底要知道多少
  'how-much': svg(`
    <path class="ink" d="M10 88a50 50 0 0 1 100 0z"/><path class="soft" d="M26 74l8 4M39 52l6 8M94 74l-8 4M81 52l-6 8M60 46v9"/>
    <path class="blue thick" d="M60 86 76 62"/><circle class="bluef" cx="60" cy="87" r="8"/>
    <text class="num q" x="60" y="31" text-anchor="middle">?</text>`),
  // 岔路：一大疊，或一小張
  'all-or-part': svg(`
    <path class="ink" d="M8 34h44v62H8zM14 34V24h44v62h-6M20 24V14h44v62h-6"/><path class="soft" d="M18 50h24M18 64h24M18 78h24"/>
    <path class="hlf" d="M84 66h28v30H84z"/><path class="blue" d="M84 66h28v30H84zM91 78h14"/>`),
  // 越爬越高，最後還是爆
  'steps-burst': svg(`
    <path class="ink" d="M6 108h24V86h24V64h24V42h24"/><path class="soft" d="M102 42v66H30"/>
    <path class="hot" d="m92 0 5 11 11-5-4 11 12 4-12 5 4 11-11-4-5 11-5-11-11 4 4-11-12-5 12-4-4-11 11 5z" stroke-width="4"/>`),
  // 四張並排，用放大鏡看
  'side-by-side': svg(`
    <path class="ink" d="M4 16h22v66H4zM34 16h22v66H34zM64 16h22v66H64zM94 16h22v66H94z"/>
    <circle class="hlf" cx="60" cy="58" r="27"/><path class="ink" d="M34 36v44M56 34v48M64 34v48M86 36v44"/><circle class="blue thick" cx="60" cy="58" r="27"/><path class="blue thick" d="m80 78 26 30"/>`),
};

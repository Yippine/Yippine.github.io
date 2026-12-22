// 概念卡頁：把「欄｜內容｜出處」三欄表格改成一欄一塊，閱讀體驗比照總覽文
// 冒號：有粗體小標的長文格（完整內容）照文章的排版——中文遇冒號換行，英文只在粗體小標後換行；其他短欄位不換，免得一行被拆成兩行
// 每列 → <section class="card-row">：欄名（小標）→ 內容（一句一段，像 text-to-readable 的輸出）→ 出處（灰色小字，分號處換行）
// 只處理 content/cards*/card-*.md 裡表頭第一格是「欄」或「Field」的表格；卡庫總表（index.md）不動
import { visit } from 'unist-util-visit';

const ZH_END = /([。！？；])/; // 中文句尾：切開後標點留在前一句
const EN_END = /(?<=[.!?;])\s+(?=[A-Z0-9"“(\[*→])/; // 英文句尾：標點後空白，下一句大寫開頭
const ZH_COLON = /([。！？；：])/;
const EN_LABEL = /^:\s+/; // 英文粗體小標後的冒號
const GAP = /\u3000+/; // 全形空格＝原稿裡「完整內容」各小段的分隔

function cellText(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(cellText).join('');
}

// 把一格的行內節點切成多段：遇到句尾標點或全形空格就收一段
function splitSentences(children, en) {
  const paras = [];
  const long = children.some((n) => n.tagName === 'strong'); // 有粗體小標＝多段長文
  const zhEnd = long ? ZH_COLON : ZH_END;
  let cur = [];
  const flush = () => {
    const trimmed = cur.filter((n) => !(n.type === 'text' && !n.value.trim()));
    if (trimmed.length) {
      const first = trimmed[0];
      if (first.type === 'text') first.value = first.value.replace(/^\s+/, '');
      paras.push({ type: 'element', tagName: 'p', properties: {}, children: trimmed });
    }
    cur = [];
  };
  for (const node of children) {
    if (node.type === 'element' && node.tagName === 'br') { flush(); continue; }
    if (node.type !== 'text') {
      // 粗體小標緊接在句尾之後（英文稿沒有全形空格分隔）→ 另起一段
      const last = cur[cur.length - 1];
      if (node.tagName === 'strong' && last && last.type === 'text' && /[.!?;。！？；]\s*$/.test(last.value)) flush();
      cur.push(node);
      continue;
    }
    // 先依全形空格切小段，再依句尾切句
    const chunks = node.value.split(GAP);
    chunks.forEach((chunk, ci) => {
      if (ci > 0) flush();
      if (en) {
        const prev = cur[cur.length - 1];
        if (prev && prev.tagName === 'strong' && EN_LABEL.test(chunk)) {
          cur.push({ type: 'text', value: ':' });
          flush();
          chunk = chunk.replace(EN_LABEL, '');
        }
        const parts = chunk.split(EN_END);
        parts.forEach((p, pi) => {
          if (pi > 0) flush();
          if (p) cur.push({ type: 'text', value: p });
        });
      } else {
        const parts = chunk.split(zhEnd);
        for (let i = 0; i < parts.length; i++) {
          let p = parts[i];
          if (!p) continue;
          if (zhEnd.test(p) && p.length === 1) {
            // 句尾後緊接的收尾引號、括號留在本句
            const m = (parts[i + 1] || '').match(/^[」』）〉》"”]+/);
            if (m) { p += m[0]; parts[i + 1] = parts[i + 1].slice(m[0].length); }
            cur.push({ type: 'text', value: p });
            flush();
          } else cur.push({ type: 'text', value: p });
        }
      }
    });
  }
  flush();
  return paras;
}

function splitSources(children) {
  // 出處：多個來源以「；」或「; 」分隔，各佔一行
  const out = [];
  for (const node of children) {
    if (node.type !== 'text') { out.push(node); continue; }
    const parts = node.value.split(/(；|;\s)/);
    parts.forEach((p) => {
      if (p === '；' || /^;\s$/.test(p)) out.push({ type: 'element', tagName: 'br', properties: {}, children: [] });
      else if (p) out.push({ type: 'text', value: p });
    });
  }
  return out;
}

export default function cardBlocks() {
  return (tree, file) => {
    const path = (file.history && file.history[0]) || file.path || '';
    if (!/content\/cards(-en)?\/card-[^/]+\.md$/.test(path)) return;
    const en = /content\/cards-en\//.test(path);
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent) return;
      const thead = node.children.find((c) => c.tagName === 'thead');
      const tbody = node.children.find((c) => c.tagName === 'tbody');
      if (!thead || !tbody) return;
      const headCells = [];
      visit(thead, 'element', (n) => { if (n.tagName === 'th') headCells.push(cellText(n).trim()); });
      if (!['欄', 'Field'].includes(headCells[0])) return;
      const srcLabel = headCells[2] || (en ? 'Source' : '出處');
      const rows = tbody.children.filter((r) => r.tagName === 'tr');
      const sections = rows.map((tr) => {
        const tds = tr.children.filter((c) => c.tagName === 'td');
        const [k, v, s] = tds;
        const kids = [
          { type: 'element', tagName: 'h3', properties: { className: ['card-k'] }, children: k ? k.children : [] },
          { type: 'element', tagName: 'div', properties: { className: ['card-v'] }, children: v ? splitSentences(v.children, en) : [] },
        ];
        if (s && cellText(s).trim()) {
          kids.push({
            type: 'element', tagName: 'p', properties: { className: ['card-src'] },
            children: [
              { type: 'element', tagName: 'span', properties: { className: ['card-src-label'] }, children: [{ type: 'text', value: srcLabel }] },
              ...splitSources(s.children),
            ],
          });
        }
        return { type: 'element', tagName: 'section', properties: { className: ['card-row'] }, children: kids };
      });
      parent.children.splice(index, 1, {
        type: 'element', tagName: 'div', properties: { className: ['card-rows'] }, children: sections,
      });
      return index + 1;
    });
  };
}

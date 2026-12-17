// 把段落內的換行渲染成實際換行（讓「句尾斷行」的原稿在網頁上也斷行）
import { visit } from 'unist-util-visit';
export default function softBreaks() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || !node.value.includes('\n') || parent.type === 'inlineCode') return;
      const parts = node.value.split('\n');
      const out = [];
      parts.forEach((p, i) => {
        if (i > 0) out.push({ type: 'break' });
        if (p) out.push({ type: 'text', value: p });
      });
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}

// 中文標題按分句斷行：把「，：；」前後切成一段一段，放不下就整段換到下一行，不把詞拆開
import { visit } from 'unist-util-visit';
const CJK = /[\u4e00-\u9fff]/;
export default function headingPhrases() {
  return (tree) => {
    visit(tree, 'element', (h) => {
      if (!/^h[1-3]$/.test(h.tagName)) return;
      h.children = h.children.flatMap((n) => {
        if (n.type !== 'text' || !CJK.test(n.value)) return [n];
        const parts = n.value.split(/(?<=[，：；])/);
        if (parts.length < 2) return [n];
        return parts.map((value) => ({ type: 'element', tagName: 'span', properties: { className: ['phrase'] }, children: [{ type: 'text', value }] }));
      });
    });
  };
}

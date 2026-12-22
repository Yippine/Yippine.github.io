// 內文圖：把站內圖（/ 開頭的 <img> 或 <picture>）包成 <a class="zoom">，並寫入檔案的實際寬高，給燈箱用（src/scripts/lightbox.ts）
// <picture> 的每個 <source> 也寫入各自的寬高，燈箱會開畫面上實際顯示的那一版
import { visit, SKIP } from 'unist-util-visit';
import { imageSize } from './image-size.mjs';

const local = (src) => typeof src === 'string' && /^\/(?!\/)/.test(src);
const firstUrl = (srcset) => String(Array.isArray(srcset) ? srcset[0] : srcset || '').trim().split(/[\s,]/)[0];

export default function zoomImages() {
  return async (tree, file) => {
    const path = (file.history && file.history[0]) || file.path || '';
    const en = /content\/[^/]+-en\//.test(path);
    const jobs = [];
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'a') return SKIP; // 已經有連結的圖不改
      if (!parent || (node.tagName !== 'img' && node.tagName !== 'picture')) return;
      const img = node.tagName === 'img' ? node : node.children.find((c) => c.tagName === 'img');
      if (!img || !local(img.properties.src)) return SKIP;
      jobs.push({ node, index, parent, img });
      return SKIP;
    });
    for (const { node, index, parent, img } of jobs) {
      const { width, height } = await imageSize(img.properties.src);
      Object.assign(img.properties, { width, height });
      for (const s of node.children?.filter((c) => c.tagName === 'source') ?? []) {
        const size = await imageSize(firstUrl(s.properties.srcSet));
        Object.assign(s.properties, { width: size.width, height: size.height });
      }
      const alt = img.properties.alt || '';
      parent.children[index] = {
        type: 'element', tagName: 'a',
        properties: { className: ['zoom'], href: img.properties.src, ariaLabel: `${en ? 'Enlarge image' : '放大圖片'}${alt ? (en ? ': ' : '：') + alt : ''}` },
        children: [node],
      };
    }
  };
}

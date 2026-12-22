// 燈箱：點 a.zoom 才載入 PhotoSwipe。同一個 [data-zoom-group] 裡的圖為一組（巢狀時算最近的那層）
// 沒有 JS 或載入失敗時，連結照樣直接開原圖
import cssUrl from 'photoswipe/style.css?url';

const LABELS = {
  zh: { dialog: '圖片檢視', close: '關閉', zoom: '放大或縮小', prev: '上一張', next: '下一張', error: '圖片載入失敗' },
  en: { dialog: 'Image viewer', close: 'Close', zoom: 'Zoom in or out', prev: 'Previous image', next: 'Next image', error: 'The image could not be loaded' },
};

// 跟瀏覽器挑 <source> 的規則一樣：第一個 media 符合的；都不符合就用 <img>
function shown(link: HTMLAnchorElement) {
  const img = link.querySelector('img')!;
  const source = [...link.querySelectorAll('source')].find((s) => !s.media || matchMedia(s.media).matches);
  const el = source ?? img;
  return {
    src: source ? new URL(source.srcset.trim().split(/[\s,]/)[0], location.href).href : img.src,
    width: Number(el.getAttribute('width')),
    height: Number(el.getAttribute('height')),
    alt: img.alt,
    element: link,
    thumbCropped: true, // 站上的圖以 object-fit: cover 裁邊，展開動畫要從裁過的樣子開始
  };
}

// 樣式也等點了圖才載入（直接 import CSS 會被 Astro 併進每一頁的 <head>）
let css: Promise<void> | undefined;
const loadCss = () => (css ??= new Promise<void>((resolve, reject) => {
  const el = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: cssUrl });
  el.onload = () => resolve();
  el.onerror = () => { css = undefined; el.remove(); reject(new Error('photoswipe css')); };
  document.head.prepend(el);
}));

let busy = false;
async function open(link: HTMLAnchorElement) {
  if (busy) return;
  busy = true;
  try {
    const [{ default: PhotoSwipe }] = await Promise.all([import('photoswipe'), loadCss()]);
    const group = link.closest('[data-zoom-group]');
    const links = group
      ? [...group.querySelectorAll<HTMLAnchorElement>('a.zoom')].filter((a) => a.closest('[data-zoom-group]') === group)
      : [link];
    const t = LABELS[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'];
    const pswp = new PhotoSwipe({
      dataSource: links.map(shown),
      index: links.indexOf(link),
      mainClass: 'lightbox',
      bgOpacity: 0.92,
      loop: links.length > 2,
      closeTitle: t.close, zoomTitle: t.zoom, arrowPrevTitle: t.prev, arrowNextTitle: t.next, errorMsg: t.error,
      returnFocus: false, // 自己處理：不管翻到第幾張，焦點都回到原本點的那張
      showHideAnimationType: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : 'zoom',
      // 直立窄螢幕：上下留給工具列與左右按鈕，不蓋住圖
      paddingFn: (v) => (v.x < 700 && v.y > v.x ? { top: 60, bottom: 76, left: 0, right: 0 } : { top: 24, bottom: 24, left: 0, right: 0 }),
    });
    pswp.addFilter('thumbEl', (el, data) => (data.element as HTMLElement | undefined)?.querySelector('img') ?? (el as HTMLElement));
    pswp.addFilter('placeholderSrc', (_, slide) => slide.data.src!);
    pswp.on('initialLayout', () => pswp.element?.setAttribute('aria-label', t.dialog));
    // Tab 在燈箱的按鈕之間循環，不跑到後面的頁面
    pswp.on('keydown', ({ originalEvent: e }) => {
      if (e.key !== 'Tab') return;
      const btns = [...pswp.element!.querySelectorAll<HTMLElement>('button')].filter((b) => b.offsetParent);
      const at = btns.indexOf(document.activeElement as HTMLElement);
      btns[e.shiftKey ? (at <= 0 ? btns.length - 1 : at - 1) : (at + 1) % btns.length]?.focus();
      e.preventDefault();
    });
    pswp.on('destroy', () => { busy = false; link.focus({ preventScroll: true }); });
    pswp.init();
  } catch {
    busy = false;
    location.href = link.href;
  }
}

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>('a.zoom');
  if (!link) return;
  e.preventDefault();
  open(link);
});

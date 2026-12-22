// 讀 public/ 裡圖檔的實際寬高（build 時讀檔，不手填）；檔案不存在就讓 build 失敗
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

const cache = new Map();
export function imageSize(src) {
  if (!cache.has(src)) {
    cache.set(src, readFile(join(process.cwd(), 'public', decodeURI(src))).then((buf) => imageMetadata(buf, src)));
  }
  return cache.get(src);
}

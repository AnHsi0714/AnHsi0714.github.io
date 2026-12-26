// 展牆和關係圖的縮圖都很小，不需要載入原圖；轉檔腳本（scripts/optimize-gallery-images.mjs）
// 會為每張 .webp 另外產生 .thumb.webp。不是 .webp 的路徑（理論上不會有）原樣回傳。
export function toThumbSrc(src: string) {
  return src.endsWith(".webp") ? src.replace(/\.webp$/, ".thumb.webp") : src;
}

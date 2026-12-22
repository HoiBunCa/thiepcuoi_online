export const LIGHTBOX_EVENT = "lightbox:open";

/** Mở trình xem ảnh với danh sách ảnh `{ src, alt }`, bắt đầu từ ảnh thứ `index`. */
export function openLightbox(items, index = 0) {
  window.dispatchEvent(new CustomEvent(LIGHTBOX_EVENT, { detail: { items, index } }));
}

function toItem(el) {
  const img = el.matches("img") ? el : el.querySelector("img");
  return { src: el.dataset.zoomSrc || img?.currentSrc || img?.src, alt: img?.alt ?? "" };
}

/**
 * Mở ảnh từ phần tử có `data-zoom="<nhóm>"`; các phần tử cùng nhóm
 * (theo thứ tự trên trang) được duyệt bằng nút trước/sau.
 */
export function openLightboxFromElement(el) {
  const group = [...document.querySelectorAll(`[data-zoom="${el.dataset.zoom}"]`)];
  openLightbox(group.map(toItem), Math.max(0, group.indexOf(el)));
}

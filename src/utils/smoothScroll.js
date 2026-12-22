import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Khoảng chừa cho thanh nav dính ở đầu trang khi cuộn tới một mục. */
const NAV_OFFSET = -64;

let lenis = null;
let lockCount = 0;

function onAnchorClick(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
  const link = event.target.closest?.('a[href^="#"]');
  if (!link || link.classList.contains("skip-link")) return;
  const hash = link.getAttribute("href");
  const target = hash.length > 1 && document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  // Đợi một frame để menu/modal kịp đóng và mở khoá cuộn trước khi cuộn tới mục.
  requestAnimationFrame(() => scrollToTarget(target));
}

/** Bật cuộn mượt cho cả trang; trả về hàm dọn dẹp. Lenis tự tắt khi máy bật "giảm chuyển động". */
export function initSmoothScroll() {
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085,
    wheelMultiplier: 0.95,
    allowNestedScroll: true,
  });
  if (lockCount > 0) lenis.stop();
  document.addEventListener("click", onAnchorClick);
  return () => {
    document.removeEventListener("click", onAnchorClick);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToTarget(target) {
  const offset = typeof target === "number" ? 0 : NAV_OFFSET;
  if (lenis) {
    lenis.scrollTo(target, { offset });
    return;
  }
  const top =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "smooth" });
}

/** Khoá cuộn trang khi mở modal/menu/lightbox; đếm số lớp đang mở để mở khoá đúng lúc. */
export function setScrollLocked(locked) {
  lockCount = Math.max(0, lockCount + (locked ? 1 : -1));
  const isLocked = lockCount > 0;
  document.body.style.overflow = isLocked ? "hidden" : "";
  if (lenis) {
    if (isLocked) lenis.stop();
    else lenis.start();
  }
}

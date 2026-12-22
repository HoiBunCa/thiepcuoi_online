const SELECTOR = [
  ".section-header",
  ".lineage-plaque",
  ".portrait-card",
  ".quick-item",
  ".story-item",
  ".album-filters",
  ".album-grid",
  ".album-footer",
  ".calendar-card",
  ".event-card",
  ".guest-shell",
  ".wishes-block",
  ".gift-cta",
  ".footer-inner",
].join(",");

const STAGGER_MS = 110;
const DURATION_MS = 1000;

/** Các khối nội dung hiện dần khi cuộn tới; trả về hàm dọn dẹp. */
export function initReveal() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return () => {};

  const timers = [];
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          const el = entry.target;
          const delay = i * STAGGER_MS;
          observer.unobserve(el);
          el.style.setProperty("--reveal-delay", `${delay}ms`);
          el.classList.add("is-revealed");
          // Gỡ class sau khi hiện xong để không đè transition/hover sẵn có của phần tử.
          timers.push(
            setTimeout(() => {
              el.classList.remove("reveal", "is-revealed");
              el.style.removeProperty("--reveal-delay");
            }, delay + DURATION_MS + 100),
          );
        });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  const elements = [...document.querySelectorAll(SELECTOR)].filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  );
  elements.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

  return () => {
    observer.disconnect();
    timers.forEach(clearTimeout);
    elements.forEach((el) => {
      el.classList.remove("reveal", "is-revealed");
      el.style.removeProperty("--reveal-delay");
    });
  };
}

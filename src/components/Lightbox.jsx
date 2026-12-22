import { useCallback, useEffect, useRef, useState } from "react";
import useScrollLock from "../hooks/useScrollLock";
import { LIGHTBOX_EVENT, openLightboxFromElement } from "../utils/lightbox";
import { IconChevron, IconClose } from "./Icons";

const SWIPE_PX = 50;

export default function Lightbox() {
  const [view, setView] = useState(null);
  const closeRef = useRef(null);
  const returnFocusRef = useRef(null);
  const touchXRef = useRef(null);
  const open = Boolean(view);
  useScrollLock(open);

  const close = useCallback(() => setView(null), []);
  const go = useCallback((step) => {
    setView((v) => v && { ...v, index: (v.index + step + v.items.length) % v.items.length });
  }, []);

  useEffect(() => {
    const onOpen = (e) => {
      if (!e.detail?.items?.length) return;
      returnFocusRef.current = document.activeElement;
      setView(e.detail);
    };
    const onClick = (e) => {
      const el = e.target.closest?.("[data-zoom]");
      if (!el) return;
      e.preventDefault();
      openLightboxFromElement(el);
    };
    const onKey = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (!e.target.matches?.("[data-zoom]:not(button, a)")) return;
      e.preventDefault();
      openLightboxFromElement(e.target);
    };
    // Pha capture: modal quà mừng chặn click lan ra ngoài, nhưng ảnh QR bên trong vẫn cần mở được.
    window.addEventListener(LIGHTBOX_EVENT, onOpen);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener(LIGHTBOX_EVENT, onOpen);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    // Bắt ở pha capture để Esc chỉ đóng ảnh, không đóng luôn modal đang mở bên dưới.
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      returnFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, close, go]);

  useEffect(() => {
    if (!view || view.items.length < 2) return;
    const { items, index } = view;
    [index + 1, index - 1].forEach((i) => {
      new Image().src = items[(i + items.length) % items.length].src;
    });
  }, [view]);

  if (!view) return null;

  const { items, index } = view;
  const item = items[index];
  const many = items.length > 1;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt || "Xem ảnh"}
      data-lenis-prevent
      onClick={close}
      onTouchStart={(e) => {
        touchXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchXRef.current == null || !many) return;
        const dx = e.changedTouches[0].clientX - touchXRef.current;
        touchXRef.current = null;
        if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox-close"
        aria-label="Đóng"
        onClick={close}
      >
        <IconClose />
      </button>

      {many && (
        <button
          type="button"
          className="lightbox-nav is-prev"
          aria-label="Ảnh trước"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
        >
          <IconChevron direction="left" />
        </button>
      )}

      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <img key={item.src} src={item.src} alt={item.alt} />
        {(item.alt || many) && (
          <figcaption>
            {item.alt && <span>{item.alt}</span>}
            {many && (
              <span className="lightbox-count">
                {index + 1} / {items.length}
              </span>
            )}
          </figcaption>
        )}
      </figure>

      {many && (
        <button
          type="button"
          className="lightbox-nav is-next"
          aria-label="Ảnh sau"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
        >
          <IconChevron />
        </button>
      )}
    </div>
  );
}

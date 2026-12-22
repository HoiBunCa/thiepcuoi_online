import { useEffect, useState } from "react";
import { scrollToTarget } from "../utils/smoothScroll";
import { IconGift, IconMusic, IconUp } from "./Icons";

export default function FloatingDock({ musicOn, onToggleMusic, onOpenGift }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-dock" aria-label="Thao tác nhanh">
      <button
        type="button"
        className="icon-btn"
        aria-label="Phát/Tắt nhạc"
        aria-pressed={musicOn}
        data-music-toggle
        onClick={onToggleMusic}
      >
        <IconMusic />
      </button>
      <button
        type="button"
        className="icon-btn"
        aria-label="Mở hộp mừng cưới"
        onClick={onOpenGift}
      >
        <IconGift />
      </button>
      {showTop && (
        <button
          type="button"
          className="icon-btn"
          aria-label="Lên đầu trang"
          onClick={() => scrollToTarget(0)}
        >
          <IconUp />
        </button>
      )}
    </div>
  );
}

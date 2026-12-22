import { site } from "../data/content";
import { IconGift } from "./Icons";

function GiftBoxArt() {
  return (
    <svg className="gift-art" viewBox="0 0 120 120" aria-hidden>
      <defs>
        <linearGradient id="gift-box-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c0613f" />
          <stop offset="1" stopColor="#8f3f28" />
        </linearGradient>
        <linearGradient id="gift-lid-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d27350" />
          <stop offset="1" stopColor="#a94e33" />
        </linearGradient>
      </defs>

      <ellipse className="gift-shadow" cx="60" cy="110" rx="38" ry="5" />

      <rect x="22" y="54" width="76" height="52" rx="6" fill="url(#gift-box-fill)" />
      <rect x="53" y="54" width="14" height="52" fill="#e8cfa3" />

      <g className="gift-lid">
        <rect x="16" y="40" width="88" height="17" rx="5" fill="url(#gift-lid-fill)" />
        <rect x="53" y="40" width="14" height="17" fill="#f1dcb4" />
        <path
          d="M60 40C49 22 30 24 35 35c3 6 15 7 25 5Z"
          fill="#e3c79a"
          stroke="#c4a47c"
          strokeWidth="1.5"
        />
        <path
          d="M60 40c11-18 30-16 25-5-3 6-15 7-25 5Z"
          fill="#e3c79a"
          stroke="#c4a47c"
          strokeWidth="1.5"
        />
        <circle cx="60" cy="39" r="5" fill="#c4a47c" />
      </g>

      <g className="gift-sparks" fill="#d9b25f">
        <path d="M14 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" />
        <path d="M104 14l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5Z" />
        <path d="M108 60l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2Z" />
      </g>
    </svg>
  );
}

export default function GiftCta({ onOpen }) {
  return (
    <button type="button" className="gift-cta" id="gift-cta" onClick={onOpen}>
      <span className="gift-cta-art">
        <GiftBoxArt />
      </span>
      <span className="gift-cta-body">
        <span className="gift-cta-eyebrow">Gửi lời chúc phúc</span>
        <span className="gift-cta-title">Hộp Mừng Cưới</span>
        <span className="gift-cta-text">
          Nếu không thể đến chung vui, bạn vẫn có thể gửi quà mừng tới{" "}
          {site.coupleDisplay} tại đây.
        </span>
        <span className="gift-cta-btn">
          <IconGift size={18} />
          Mở hộp quà
        </span>
      </span>
    </button>
  );
}

import { useEffect, useState } from "react";
import { giftBoxes } from "../data/content";
import useScrollLock from "../hooks/useScrollLock";
import { IconClose } from "./Icons";

export default function GiftModal({ open, onClose }) {
  const [copied, setCopied] = useState("");

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useScrollLock(open);

  async function copyNumber(number) {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  }

  if (!open) return null;

  return (
    <div
      className="modal-backdrop open"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="modal"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby="gift-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2 id="gift-modal-title">Hộp Mừng Cưới</h2>
          <button type="button" className="icon-btn" aria-label="Đóng" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <p className="modal-intro">
          Sự hiện diện và lời chúc phúc của bạn là món quà quý giá nhất đối với
          chúng mình. Nếu bạn ở xa muốn gửi gắm chút tấm lòng, chúng mình xin
          trân trọng đón nhận.
        </p>
        <div className="gift-grid">
          {giftBoxes.map((box) => (
            <div className="gift-card" key={box.accountNumber}>
              <p className="label">{box.label}</p>
              {box.qr && (
                <figure className="gift-qr">
                  <img
                    src={box.qr}
                    alt={`Mã QR chuyển khoản ${box.bank} – ${box.accountName}`}
                    width="200"
                    height="200"
                    data-zoom="qr"
                    tabIndex={0}
                    role="button"
                  />
                  <a className="gift-qr-download" href={box.qr} download>
                    Tải mã QR
                  </a>
                </figure>
              )}
              <p className="bank">Ngân hàng: {box.bank}</p>
              <p className="name">{box.accountName}</p>
              <div className="number-row">
                <span className="number">{box.accountNumber}</span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyNumber(box.accountNumber)}
                >
                  {copied === box.accountNumber ? "Đã copy" : "Sao chép"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

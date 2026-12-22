import { useEffect, useState } from "react";
import { images, site } from "../data/content";
import { openLightbox } from "../utils/lightbox";
import { IconPause, IconPlay } from "./Icons";
import Monogram from "./Monogram";

function useCountdown(targetIso) {
  const [left, setLeft] = useState(() => calc(targetIso));

  useEffect(() => {
    const id = setInterval(() => setLeft(calc(targetIso)), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return left;
}

function calc(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds, done: false };
}

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const cd = useCountdown(site.countdownTarget);
  const slides = images.hero;

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 4200);
    return () => clearInterval(id);
  }, [playing, slides.length]);

  function zoomSlide() {
    openLightbox(
      slides.map((src, i) => ({ src, alt: `Ảnh mở đầu ${i + 1}` })),
      slide,
    );
  }

  return (
    <section className="hero" id="hero" aria-label="Giới thiệu lễ cưới">
      <div className="hero-shell">
        <div className="hero-copy">
          <div className="hero-mono" aria-hidden>
            <Monogram text={site.monogram} size={56} />
          </div>
          <p className="hero-preamble" id="hero-preamble">
            {site.preamble}
          </p>
          <h1 className="hero-names" id="hero-names">
            <span id="hero-groom">{site.groomName}</span>
            <span className="amp">&amp;</span>
            <span id="hero-bride">{site.brideName}</span>
          </h1>
          <p className="hero-date" id="hero-date">
            {site.dateDisplay}
          </p>
          <p className="hero-locale" id="hero-locale">
            {site.locale}
          </p>

          <div className="countdown-block" id="countdown-block" aria-live="polite">
            {cd.done ? (
              <p id="countdown-done" style={{ marginTop: "1.2rem", color: "var(--brand-blue)" }}>
                Ngày vui đã đến!
              </p>
            ) : (
              <div className="countdown-grid" id="countdown-grid">
                {[
                  ["Ngày", cd.days],
                  ["Giờ", cd.hours],
                  ["Phút", cd.minutes],
                  ["Giây", cd.seconds],
                ].map(([label, value]) => (
                  <div className="countdown-cell" key={label}>
                    <span className="countdown-value">
                      {String(value).padStart(2, "0")}
                    </span>
                    <span className="countdown-label">{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="hero-ctas">
            <a className="btn btn-primary" href="#guestbook">
              Xác nhận tham dự
            </a>
            <a className="btn btn-outline" href="#events">
              Xem lịch lễ cưới
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div
            className="arch-frame"
            id="hero-slides"
            role="button"
            tabIndex={0}
            aria-label="Phóng to ảnh"
            onClick={zoomSlide}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                zoomSlide();
              }
            }}
          >
            {slides.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Ảnh mở đầu ${i + 1}`}
                className={i === slide ? "active" : ""}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
          <div className="hero-controls" id="hero-controls">
            <div
              className="hero-indicators"
              id="hero-indicators"
              role="tablist"
              aria-label="Chọn ảnh mở đầu"
            >
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-label={`Ảnh mở đầu ${i + 1}`}
                  aria-selected={i === slide}
                  className={i === slide ? "active" : ""}
                  onClick={() => setSlide(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero-play-btn"
              id="hero-play-toggle"
              aria-label={playing ? "Tạm dừng chuyển ảnh" : "Tiếp tục chuyển ảnh"}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <IconPause /> : <IconPlay />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

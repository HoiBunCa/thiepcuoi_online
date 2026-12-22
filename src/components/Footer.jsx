import { footer, images, site } from "../data/content";
import { FloralGarland, Wildflowers } from "./Flora";

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-bg" aria-hidden>
        <img id="footer-photo" src={images.footer} alt="" loading="lazy" />
      </div>
      <Wildflowers className="footer-flora is-left" />
      <Wildflowers className="footer-flora is-right" />
      <div className="footer-inner">
        <FloralGarland className="footer-garland" />
        <p className="footer-quote" id="footer-quote">
          {footer.quote}
        </p>
        <p className="footer-names" id="footer-names">
          {site.coupleDisplay}
        </p>
        <p className="footer-date" id="footer-date">
          {site.dateDisplay}
        </p>
        <nav className="footer-nav" aria-label="Liên kết chân trang">
          <a href="#couple">Cặp đôi</a>
          <a href="#album">Album ảnh</a>
          <a href="#events">Sự kiện cưới</a>
          <a href="#guestbook">Sổ lưu bút</a>
        </nav>
      </div>
    </footer>
  );
}

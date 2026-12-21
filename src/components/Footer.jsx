import { footer, images, site } from "../data/content";

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-bg" aria-hidden>
        <img id="footer-photo" src={images.footer} alt="" loading="lazy" />
      </div>
      <div className="footer-inner">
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

import { useEffect, useState } from "react";
import { site } from "../data/content";
import { IconClose, IconGift, IconMenu, IconMusic } from "./Icons";
import Monogram from "./Monogram";

const links = [
  { href: "#couple", label: "Cặp đôi" },
  { href: "#story", label: "Chuyện tình" },
  { href: "#album", label: "Album" },
  { href: "#events", label: "Sự kiện" },
  { href: "#guestbook", label: "Sổ lưu bút" },
];

export default function Nav({
  musicOn,
  onToggleMusic,
  onOpenGift,
  menuOpen,
  setMenuOpen,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-nav${scrolled ? " is-scrolled" : ""}`}
        id="site-nav"
      >
        <a
          className="nav-brand"
          href="#hero"
          aria-label={`${site.coupleDisplay} — Về đầu trang`}
        >
          <Monogram text={site.monogram} size={42} />
          <span className="nav-brand-text" id="nav-brand-text">
            {site.coupleDisplay}
          </span>
        </a>

        <nav className="nav-links" aria-label="Điều hướng chính">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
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
          <button
            type="button"
            className="icon-btn nav-burger"
            aria-label="Mở thực đơn điều hướng"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <IconMenu />
          </button>
        </div>
      </header>

      <div
        className={`drawer-backdrop${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside
        className={`mobile-drawer${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
        id="mobile-drawer"
      >
        <div className="drawer-head">
          <Monogram text={site.monogram} size={48} />
          <button
            type="button"
            className="icon-btn"
            aria-label="Đóng menu"
            onClick={() => setMenuOpen(false)}
          >
            <IconClose />
          </button>
        </div>
        <nav className="drawer-nav" aria-label="Liên kết di động">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#guestbook"
            onClick={() => {
              setMenuOpen(false);
              setTimeout(() => document.getElementById("tab-rsvp")?.click(), 80);
            }}
          >
            Xác nhận tham dự
          </a>
        </nav>
        <p className="drawer-date">{site.dateDisplay}</p>
      </aside>
    </>
  );
}

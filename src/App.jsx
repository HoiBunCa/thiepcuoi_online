import { useEffect, useRef, useState } from "react";
import Album from "./components/Album";
import Couple from "./components/Couple";
import Events from "./components/Events";
import FloatingDock from "./components/FloatingDock";
import Footer from "./components/Footer";
import GiftModal from "./components/GiftModal";
import Guestbook from "./components/Guestbook";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import QuickActions from "./components/QuickActions";
import Story from "./components/Story";
import { site } from "./data/content";

export default function App() {
  const [giftOpen, setGiftOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.title = site.title;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !site.musicUrl) return;
    if (musicOn) {
      audio.play().catch(() => setMusicOn(false));
    } else {
      audio.pause();
    }
  }, [musicOn]);

  function toggleMusic() {
    if (!site.musicUrl) {
      setMusicOn((v) => !v);
      return;
    }
    setMusicOn((v) => !v);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Chuyển tới nội dung chính
      </a>

      <Nav
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
        onOpenGift={() => setGiftOpen(true)}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main id="main-content">
        <Hero />
        <Couple />
        <QuickActions onOpenGift={() => setGiftOpen(true)} />
        <Story />
        <Album />
        <Events />
        <Guestbook />
      </main>

      <Footer />

      <FloatingDock
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
        onOpenGift={() => setGiftOpen(true)}
      />

      <GiftModal open={giftOpen} onClose={() => setGiftOpen(false)} />

      {site.musicUrl ? (
        <audio ref={audioRef} src={site.musicUrl} loop preload="none" />
      ) : null}
    </>
  );
}

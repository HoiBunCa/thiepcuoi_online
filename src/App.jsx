import { useEffect, useRef, useState } from "react";
import Album from "./components/Album";
import Couple from "./components/Couple";
import CursorEffects from "./components/CursorEffects";
import Events from "./components/Events";
import FloatingDock from "./components/FloatingDock";
import Footer from "./components/Footer";
import GiftModal from "./components/GiftModal";
import Guestbook from "./components/Guestbook";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Lightbox from "./components/Lightbox";
import Nav from "./components/Nav";
import QuickActions from "./components/QuickActions";
import Story from "./components/Story";
import { site } from "./data/content";
import { initReveal } from "./utils/reveal";
import { initSmoothScroll } from "./utils/smoothScroll";

export default function App() {
  const [giftOpen, setGiftOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.title = site.title;
  }, []);

  useEffect(() => {
    const stopSmoothScroll = initSmoothScroll();
    const stopReveal = initReveal();
    return () => {
      stopReveal();
      stopSmoothScroll();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onPlay = () => setMusicOn(true);
    const onPause = () => setMusicOn(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // Browsers block audible autoplay until the first user gesture.
    audio.play().catch(() => {});
    const events = ["pointerdown", "keydown", "touchend"];
    const startOnGesture = (e) => {
      events.forEach((name) => window.removeEventListener(name, startOnGesture));
      if (e.target.closest?.("[data-music-toggle]")) return;
      if (audio.paused) audio.play().catch(() => {});
    };
    events.forEach((name) => window.addEventListener(name, startOnGesture));

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      events.forEach((name) => window.removeEventListener(name, startOnGesture));
    };
  }, []);

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) {
      setMusicOn((v) => !v);
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => setMusicOn(false));
    } else {
      audio.pause();
    }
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
        <Guestbook onOpenGift={() => setGiftOpen(true)} />
      </main>

      <Footer />

      <FloatingDock
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
        onOpenGift={() => setGiftOpen(true)}
      />

      <GiftModal open={giftOpen} onClose={() => setGiftOpen(false)} />

      <Lightbox />
      <Intro onOpen={() => audioRef.current?.play().catch(() => {})} />
      <CursorEffects />

      {site.musicUrl ? (
        <audio ref={audioRef} src={site.musicUrl} loop preload="auto" />
      ) : null}
    </>
  );
}

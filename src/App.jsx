import { useEffect, useRef, useState } from "react";
import Album from "./components/Album";
import Couple from "./components/Couple";
import CursorEffects from "./components/CursorEffects";
import Events from "./components/Events";
import FloatingDock from "./components/FloatingDock";
import { CornerBloom, FallingBlossoms, FloralVine, SideBouquet } from "./components/Flora";
import Footer from "./components/Footer";
import GiftModal from "./components/GiftModal";
import Guestbook from "./components/Guestbook";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Lightbox from "./components/Lightbox";
import Nav from "./components/Nav";
import QuickActions from "./components/QuickActions";
import Snowfall from "./components/Snowfall";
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

{/*       <div className="side-flora" aria-hidden> */}
{/*         <FloralVine className="side-flora-vine is-left" /> */}
{/*         <FloralVine className="side-flora-vine is-right" /> */}
{/*         <FloralVine className="side-flora-vine is-left-alt" /> */}
{/*         <FloralVine className="side-flora-vine is-right-alt" /> */}
{/*         <FallingBlossoms className="blossom-lane is-left" seed={7} /> */}
{/*         <FallingBlossoms className="blossom-lane is-right" seed={23} /> */}
{/*         <SideBouquet className="side-bouquet is-left" /> */}
{/*         <SideBouquet className="side-bouquet is-right" /> */}
{/*         {["tl", "tr", "bl", "br"].map((corner) => ( */}
{/*           <CornerBloom key={corner} className={`corner-bloom is-${corner}`} /> */}
{/*         ))} */}
{/*       </div> */}

      <Snowfall />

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

import { useEffect, useRef, useState } from "react";
import { fetchInvitation, hasApi } from "../api";
import { images, intro, site } from "../data/content";
import useScrollLock from "../hooks/useScrollLock";
import { Daisy, Leaf, Wildflowers } from "./Flora";

const OPEN_MS = 1900;

function Rings() {
  return (
    <svg className="env-rings" viewBox="0 0 90 50" aria-hidden>
      <Leaf at={[16, 30]} rot={-60} size={0.75} />
      <Leaf at={[22, 20]} rot={-25} size={0.65} />
      <Leaf at={[74, 30]} rot={60} size={0.75} />
      <Leaf at={[68, 20]} rot={25} size={0.65} />
      <Daisy at={[12, 22]} r={5} petals={8} />
      <Daisy at={[78, 22]} r={5} petals={8} />
      <circle cx="38" cy="30" r="11" fill="none" stroke="#c9a24a" strokeWidth="2.6" />
      <circle cx="52" cy="30" r="11" fill="none" stroke="#dcb85f" strokeWidth="2.6" />
      <path d="M52 15.5l3-3.5 3 3.5-3 3z" fill="#f4ecd8" stroke="#c9a24a" strokeWidth=".8" />
    </svg>
  );
}

const params = new URLSearchParams(window.location.search);
const inviteCode = hasApi ? params.get("code")?.trim() : "";
const fallbackGuest = params.get("to")?.trim() || intro.defaultGuest;

/** `null` khi đang tra mã mời; mã sai hoặc lỗi mạng thì dùng lời mời mặc định. */
function useGuestName() {
  const [guest, setGuest] = useState(inviteCode ? null : fallbackGuest);

  useEffect(() => {
    if (!inviteCode) return undefined;
    const controller = new AbortController();
    fetchInvitation(inviteCode, { signal: controller.signal })
      .then((data) => setGuest(data?.display_name?.trim() || fallbackGuest))
      .catch((err) => {
        if (err.name !== "AbortError") setGuest(fallbackGuest);
      });
    return () => controller.abort();
  }, []);

  return guest;
}

export default function Intro({ onOpen }) {
  const [phase, setPhase] = useState("closed");
  const buttonRef = useRef(null);
  const guest = useGuestName();
  useScrollLock(phase !== "done");

  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (phase !== "opening") return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setPhase("done"), reduce ? 0 : OPEN_MS);
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`intro${phase === "opening" ? " is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      aria-label={`Thiệp mời cưới ${site.coupleDisplay}`}
    >
      <Wildflowers className="intro-flora is-bottom" />
      <Wildflowers className="intro-flora is-top" />

      <p className="intro-kicker">{intro.kicker}</p>

      <div className="intro-stage">
        <div className="envelope">
          <div className="env-back" />

          <div className="env-card">
            <p className="env-card-kicker">{intro.cardKicker}</p>
            <p className="env-names">
              <span>{site.groomName}</span>
              <span className="env-amp">&amp;</span>
              <span>{site.brideName}</span>
            </p>
            <Rings />
            <p className="env-date">{intro.cardDate}</p>
          </div>

          <div className="env-front-wrap">
            <div className="env-front" />
          </div>

          <span className="env-string" aria-hidden />

          <div className="env-invite">
            <p className="env-invite-label">{intro.inviteLabel}</p>
            <p className={`env-guest${guest === null ? " is-loading" : ""}`} aria-busy={guest === null}>
              {guest ?? "\u00a0"}
            </p>
            <p className="env-invite-note">{intro.inviteNote}</p>
          </div>

          <div className="env-stamp" aria-hidden>
            <img src={images.hero[0]} alt="" />
            <span>{intro.stampLabel}</span>
          </div>

          <span className="env-seal" aria-hidden>
            <svg viewBox="0 0 24 24" width="46%" height="46%">
              <path
                d="M12 20s-7-4.4-7-9.4A3.9 3.9 0 0 1 12 8.3a3.9 3.9 0 0 1 7 2.3c0 5-7 9.4-7 9.4Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>

      <button
        ref={buttonRef}
        type="button"
        className="intro-btn"
        onClick={() => {
          if (phase !== "closed") return;
          setPhase("opening");
          onOpen?.();
        }}
      >
        {intro.button}
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
          <path
            d="M7 17 17 7M9 7h8v8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <p className="intro-footnote">{intro.footnote}</p>
    </div>
  );
}

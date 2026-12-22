import { useEffect, useMemo, useRef, useState } from "react";
import { images, intro, site } from "../data/content";
import useScrollLock from "../hooks/useScrollLock";

const OPEN_MS = 1900;

function quad(p0, c, p1, t) {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0],
    u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1],
  ];
}

function angle(p0, c, p1, t) {
  const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
  const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

function Stem({ p0, c, p1 }) {
  return (
    <path
      d={`M${p0} Q${c} ${p1}`}
      fill="none"
      stroke="#93a886"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  );
}

function Wheat({ p0, c, p1 }) {
  const grains = [];
  for (let i = 0; i < 9; i++) {
    const t = 0.58 + i * 0.05;
    const [x, y] = quad(p0, c, p1, t);
    const a = angle(p0, c, p1, t) + 90;
    const side = i % 2 ? 28 : -28;
    grains.push(
      <ellipse
        key={i}
        cx={x}
        cy={y}
        rx="2.3"
        ry="5.6"
        fill="#d9c08a"
        stroke="#bfa36a"
        strokeWidth=".5"
        transform={`rotate(${a + side} ${x} ${y})`}
      />,
    );
  }
  return (
    <g>
      <Stem p0={p0} c={c} p1={p1} />
      {grains}
    </g>
  );
}

function Daisy({ at, r, petals = 12 }) {
  return (
    <g transform={`translate(${at})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse
          key={i}
          cy={-r * 0.6}
          rx={r * 0.2}
          ry={r * 0.48}
          fill="#fffdf7"
          stroke="#e4dccb"
          strokeWidth=".6"
          transform={`rotate(${(360 / petals) * i})`}
        />
      ))}
      <circle r={r * 0.3} fill="#e8b84a" />
      <circle r={r * 0.3} fill="none" stroke="#c99a2e" strokeWidth=".6" />
    </g>
  );
}

function Leaf({ at, rot, size = 1 }) {
  return (
    <ellipse
      cx={at[0]}
      cy={at[1]}
      rx={3.2 * size}
      ry={9 * size}
      fill="#a9bc9a"
      opacity=".9"
      transform={`rotate(${rot} ${at[0]} ${at[1]})`}
    />
  );
}

const FLORA = {
  wheat: [
    [[30, 300], [42, 200], [96, 92]],
    [[18, 300], [6, 190], [40, 66]],
    [[46, 300], [92, 232], [162, 150]],
  ],
  daisies: [
    [[14, 300], [30, 250], [70, 200], 12],
    [[6, 300], [0, 262], [22, 236], 10],
    [[40, 300], [82, 280], [122, 246], 13],
    [[26, 300], [58, 236], [64, 146], 9],
    [[52, 300], [120, 286], [190, 262], 8],
  ],
  leaves: [
    [[34, 268], -35],
    [[20, 255], 25, 0.8],
    [[58, 262], -55],
    [[90, 272], -70, 0.8],
    [[46, 224], -20, 0.7],
  ],
  buds: [[52, 178], [104, 218], [140, 196], [28, 210]],
};

function Wildflowers({ className }) {
  return (
    <svg className={className} viewBox="0 0 240 300" aria-hidden>
      {FLORA.wheat.map(([p0, c, p1], i) => (
        <Wheat key={`w${i}`} p0={p0} c={c} p1={p1} />
      ))}
      {FLORA.leaves.map(([at, rot, size], i) => (
        <Leaf key={`l${i}`} at={at} rot={rot} size={size} />
      ))}
      {FLORA.daisies.map(([p0, c, p1], i) => (
        <Stem key={`s${i}`} p0={p0} c={c} p1={p1} />
      ))}
      {FLORA.buds.map((at, i) => (
        <circle key={`b${i}`} cx={at[0]} cy={at[1]} r="3" fill="#ecc768" />
      ))}
      {FLORA.daisies.map(([, , p1, r], i) => (
        <Daisy key={`d${i}`} at={p1} r={r} />
      ))}
    </svg>
  );
}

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

export default function Intro({ onOpen }) {
  const [phase, setPhase] = useState("closed");
  const buttonRef = useRef(null);
  const guest = useMemo(
    () => new URLSearchParams(window.location.search).get("to")?.trim() || intro.defaultGuest,
    [],
  );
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
            <p className="env-guest">{guest}</p>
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

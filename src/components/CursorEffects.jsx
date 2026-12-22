import { useEffect, useRef } from "react";

const STAR_COLORS = ["#c4a47c", "#d9b25f", "#e0a96d", "#5b9fd0", "#89bfe2"];
const RIPPLE_COLOR = "22, 91, 137";
const MAX_STARS = 160;
const GRAVITY = 0.06;

function drawStar(ctx, x, y, r, rotation) {
  const inner = r * 0.45;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? r : inner;
    const angle = rotation + (Math.PI / 5) * i - Math.PI / 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export default function CursorEffects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const stars = [];
    const ripples = [];
    let rafId = 0;
    let last = null;
    let spawnBudget = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = stars.length - 1; i >= 0; i -= 1) {
        const s = stars[i];
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + GRAVITY;
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.spin;
        s.life -= s.decay;
        if (s.life <= 0) {
          stars.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        drawStar(ctx, s.x, s.y, s.size * (0.5 + s.life * 0.5), s.rotation);
      }
      ctx.shadowBlur = 0;

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.age += 1;
        const t = r.age / r.duration;
        if (t >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const ease = 1 - (1 - t) ** 3;
        for (let ring = 0; ring < 3; ring += 1) {
          const rt = ease - ring * 0.18;
          if (rt <= 0) continue;
          ctx.globalAlpha = (1 - t) * (0.55 - ring * 0.15);
          ctx.strokeStyle = `rgb(${RIPPLE_COLOR})`;
          ctx.lineWidth = 2 - ring * 0.5;
          ctx.beginPath();
          ctx.arc(r.x, r.y, rt * r.maxRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = (1 - t) * 0.12;
        ctx.fillStyle = `rgb(${RIPPLE_COLOR})`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, ease * r.maxRadius * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = stars.length || ripples.length ? requestAnimationFrame(tick) : 0;
    }

    function ensureRunning() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function onMove(e) {
      if (e.pointerType !== "mouse") return;
      if (!last) {
        last = { x: e.clientX, y: e.clientY };
        return;
      }
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const dist = Math.hypot(dx, dy);
      last = { x: e.clientX, y: e.clientY };

      spawnBudget += dist / 14;
      while (spawnBudget >= 1 && stars.length < MAX_STARS) {
        spawnBudget -= 1;
        stars.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: dx * 0.08 + (Math.random() - 0.5) * 1.2,
          vy: dy * 0.08 + (Math.random() - 0.5) * 1.2 + 0.4,
          size: 4 + Math.random() * 5,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.15,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        });
      }
      spawnBudget = Math.min(spawnBudget, 1);
      ensureRunning();
    }

    function onDown(e) {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        duration: 55,
        maxRadius: 70,
      });
      ensureRunning();
    }

    function onLeave() {
      last = null;
    }

    resize();
    window.addEventListener("resize", resize);
    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-effects" aria-hidden />;
}

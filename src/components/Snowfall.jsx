import { useEffect, useRef } from "react";

const AREA_PER_FLAKE = 16000;
const MIN_FLAKES = 28;
const MAX_FLAKES = 110;
const CRYSTAL_RATIO = 0.14;
const SPRITE_PX = 64;

/* Nền trang rất sáng nên bông tuyết có viền xanh nhạt để không bị chìm. */
function makeDotSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE_PX;
  const ctx = c.getContext("2d");
  const h = SPRITE_PX / 2;
  const g = ctx.createRadialGradient(h, h, 0, h, h, h);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.5, "rgba(255,255,255,0.95)");
  g.addColorStop(0.72, "rgba(176,200,224,0.55)");
  g.addColorStop(1, "rgba(176,200,224,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SPRITE_PX, SPRITE_PX);
  return c;
}

function makeCrystalSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE_PX;
  const ctx = c.getContext("2d");
  const h = SPRITE_PX / 2;
  const arm = h * 0.86;
  ctx.translate(h, h);
  ctx.lineCap = "round";

  const drawArms = () => {
    for (let i = 0; i < 6; i += 1) {
      ctx.save();
      ctx.rotate((Math.PI / 3) * i);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -arm);
      for (const [at, len] of [[0.45, 0.26], [0.7, 0.18]]) {
        ctx.moveTo(0, -arm * at);
        ctx.lineTo(-arm * len, -arm * (at + len));
        ctx.moveTo(0, -arm * at);
        ctx.lineTo(arm * len, -arm * (at + len));
      }
      ctx.stroke();
      ctx.restore();
    }
  };

  ctx.strokeStyle = "rgba(120,155,190,0.55)";
  ctx.lineWidth = 6;
  drawArms();
  ctx.strokeStyle = "rgba(255,255,255,0.98)";
  ctx.lineWidth = 3;
  drawArms();
  return c;
}

const rand = (min, max) => min + Math.random() * (max - min);

function createFlake(width, height, anywhere) {
  const crystal = Math.random() < CRYSTAL_RATIO;
  const size = crystal ? rand(9, 16) : rand(2.5, 7);
  return {
    crystal,
    size,
    x: rand(0, width),
    y: anywhere ? rand(-height * 0.1, height) : rand(-40, -size),
    vy: (crystal ? rand(22, 36) : rand(18, 30)) + size * 2.2,
    sway: rand(8, 26),
    phase: rand(0, Math.PI * 2),
    phaseSpeed: rand(0.4, 1.1),
    rotation: rand(0, Math.PI * 2),
    spin: rand(-0.6, 0.6),
    alpha: crystal ? rand(0.75, 0.95) : rand(0.6, 0.95),
  };
}

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dot = makeDotSprite();
    const crystal = makeCrystalSprite();
    let flakes = [];
    let width = 0;
    let height = 0;
    let rafId = 0;
    let last = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(
        Math.min(MAX_FLAKES, Math.max(MIN_FLAKES, (width * height) / AREA_PER_FLAKE)),
      );
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(createFlake(width, height, true));
    }

    function tick(now) {
      // Giới hạn dt để khi quay lại tab, tuyết không "nhảy" một quãng dài.
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const wind = Math.sin(now / 6000) * 10;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.phase += f.phaseSpeed * dt;
        f.rotation += f.spin * dt;
        f.y += f.vy * dt;
        f.x += (wind + Math.cos(f.phase) * f.sway) * dt;

        if (f.y - f.size > height || f.x < -40 || f.x > width + 40) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }

        ctx.globalAlpha = f.alpha;
        if (f.crystal) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.drawImage(crystal, -f.size, -f.size, f.size * 2, f.size * 2);
          ctx.restore();
        } else {
          ctx.drawImage(dot, f.x - f.size, f.y - f.size, f.size * 2, f.size * 2);
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    }

    resize();
    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden />;
}

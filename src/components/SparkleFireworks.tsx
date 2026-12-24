import { useEffect, useRef } from "react";

export type FireworkMode = "celebration" | "sparkle";

interface SparkleFireworksProps {
  /** Incremented each time a new burst should trigger */
  triggerKey: number;
  mode?: FireworkMode;
  /** Maximum firework duration in ms before gently clearing (default: 2000ms) */
  durationMs?: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  shape: "dot" | "star" | "ring";
  gravity: number;
  drag: number;
  twinklePhase: number;
  twinkleSpeed: number;
  rotation: number;
  vRot: number;
}

interface AmbientBling {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
}

const CELEBRATION_PALETTES = [
  ["#FFE57F", "#FFD166", "#FFF8D6", "#FF9EC4"],
  ["#F9A8D4", "#F472B6", "#FFFFFF", "#FDE68A"],
  ["#C4B5FD", "#A78BFA", "#FFF3B0", "#FFFFFF"],
  ["#99F6E4", "#6EE7B7", "#FDE68A", "#FFFFFF"],
  ["#BAE6FD", "#7DD3FC", "#FFE4E6", "#FFF9DB"],
];

function pickPalette() {
  return CELEBRATION_PALETTES[Math.floor(Math.random() * CELEBRATION_PALETTES.length)];
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rotation: number,
  color: string,
  alpha: number
) {
  const innerR = outerR * 0.28;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = outerR * 1.2;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 4) * i;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function SparkleFireworks({
  triggerKey,
  mode = "sparkle",
  durationMs = 2000,
}: SparkleFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<FireworkRocket[]>([]);
  const particlesRef = useRef<BurstParticle[]>([]);
  const blingsRef = useRef<AmbientBling[]>([]);
  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(false);
  const endTimeRef = useRef<number>(0);
  const modeRef = useRef<FireworkMode>(mode);
  const spawnBurstRef = useRef<((count?: number) => void) | null>(null);

  modeRef.current = mode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const explodeAt = (cx: number, cy: number, isBig: boolean) => {
      const palette = pickPalette();
      const particleCount = isBig ? 22 : 14;
      const starCount = isBig ? 5 : 4;

      // Soft glowing expansion ring
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: 0,
        vy: 0,
        life: 0.42,
        maxLife: 0.42,
        size: isBig ? 68 : 44,
        color: palette[0],
        shape: "ring",
        gravity: 0,
        drag: 1,
        twinklePhase: 0,
        twinkleSpeed: 0,
        rotation: 0,
        vRot: 0,
      });

      // Gentle radial firework sparks
      for (let i = 0; i < particleCount; i += 1) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.16;
        const speed = (isBig ? 72 : 52) + Math.random() * (isBig ? 120 : 82);
        const maxLife = 0.62 + Math.random() * 0.34;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: maxLife,
          maxLife,
          size: (isBig ? 2.2 : 1.8) + Math.random() * 1.8,
          color: palette[i % palette.length],
          shape: "dot",
          gravity: 110 + Math.random() * 35,
          drag: 0.965,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 10 + Math.random() * 12,
          rotation: 0,
          vRot: 0,
        });
      }

      // Soft 4-point bling stars
      for (let s = 0; s < starCount; s += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (isBig ? 48 : 34) + Math.random() * (isBig ? 90 : 62);
        const maxLife = 0.68 + Math.random() * 0.32;
        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 14,
          life: maxLife,
          maxLife,
          size: (isBig ? 7.5 : 6) + Math.random() * 4.5,
          color: s % 2 === 0 ? "#FFFFFF" : palette[s % palette.length],
          shape: "star",
          gravity: 50,
          drag: 0.962,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 9 + Math.random() * 8,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 3,
        });
      }

      // A few floating ambient glints
      const blingCount = isBig ? 4 : 3;
      for (let b = 0; b < blingCount; b += 1) {
        const spread = isBig ? 115 : 80;
        const maxLife = 0.62 + Math.random() * 0.35;
        blingsRef.current.push({
          x: cx + (Math.random() - 0.5) * spread * 2,
          y: cy + (Math.random() - 0.5) * spread * 1.3,
          life: maxLife,
          maxLife,
          size: 6 + Math.random() * 6,
          color: b % 2 === 0 ? "#FFF7CC" : "#FFFFFF",
          rotation: Math.random() * Math.PI * 0.5,
          vRot: (Math.random() - 0.5) * 1.5,
        });
      }
    };

    const launchRocket = (w: number, h: number) => {
      const palette = pickPalette();
      const startX = w * (0.18 + Math.random() * 0.64);
      const targetY = h * (0.18 + Math.random() * 0.28);
      rocketsRef.current.push({
        x: startX,
        y: h * (0.7 + Math.random() * 0.16),
        vx: (Math.random() - 0.5) * 40,
        vy: -(520 + Math.random() * 140),
        targetY,
        color: palette[0],
        trail: [],
      });
    };

    const spawnBurst = (count = 1) => {
      resize();
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isBig = modeRef.current === "celebration";

      if (isBig) {
        for (let i = 0; i < count; i += 1) {
          if (i % 2 === 0) {
            const x = w * (0.2 + Math.random() * 0.6);
            const y = h * (0.18 + Math.random() * 0.32);
            explodeAt(x, y, true);
          } else {
            launchRocket(w, h);
          }
        }
      } else {
        const anchors = [
          { x: w * (0.24 + Math.random() * 0.14), y: h * (0.24 + Math.random() * 0.18) },
          { x: w * (0.62 + Math.random() * 0.14), y: h * (0.22 + Math.random() * 0.18) },
        ];
        anchors.slice(0, Math.max(1, Math.min(2, count))).forEach((pt) => {
          explodeAt(pt.x, pt.y, false);
        });
      }

      if (!runningRef.current) {
        runningRef.current = true;
        let lastTime = performance.now();

        const tick = (now: number) => {
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          const cw = window.innerWidth;
          const ch = window.innerHeight;
          ctx.clearRect(0, 0, cw, ch);

          // Hard stop and smooth clear at durationMs (default 2s)
          const remainingMs = endTimeRef.current - now;
          if (remainingMs <= 0) {
            rocketsRef.current = [];
            particlesRef.current = [];
            blingsRef.current = [];
            ctx.clearRect(0, 0, cw, ch);
            runningRef.current = false;
            rafRef.current = null;
            return;
          }
          const globalFade = remainingMs < 400 ? Math.max(0, remainingMs / 400) : 1;

          // Rockets rising up
          for (let i = rocketsRef.current.length - 1; i >= 0; i -= 1) {
            const r = rocketsRef.current[i];
            r.trail.push({ x: r.x, y: r.y });
            if (r.trail.length > 6) r.trail.shift();

            r.x += r.vx * dt;
            r.y += r.vy * dt;
            r.vy += 180 * dt;

            for (let t = 0; t < r.trail.length; t += 1) {
              const pt = r.trail[t];
              const a = ((t + 1) / r.trail.length) * globalFade;
              ctx.save();
              ctx.globalAlpha = a * 0.6;
              ctx.fillStyle = r.color;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 1.4 + a * 1.6, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }

            if (r.y <= r.targetY || r.vy >= -40) {
              explodeAt(r.x, r.y, true);
              rocketsRef.current.splice(i, 1);
            }
          }

          // Burst particles (dots, rings, 4-point bling stars)
          for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
            const p = particlesRef.current[i];
            p.life -= dt;
            if (p.life <= 0) {
              particlesRef.current.splice(i, 1);
              continue;
            }
            const progress = 1 - p.life / p.maxLife;
            const fade = Math.max(0, 1 - progress) * globalFade;

            if (p.shape === "ring") {
              ctx.save();
              ctx.globalAlpha = fade * 0.4;
              ctx.strokeStyle = p.color;
              ctx.lineWidth = 2 * fade + 0.4;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * (0.2 + 0.8 * progress), 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
              continue;
            }

            const dragFactor = Math.pow(p.drag, dt * 60);
            p.vx *= dragFactor;
            p.vy = p.vy * dragFactor + p.gravity * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.twinklePhase += p.twinkleSpeed * dt;
            p.rotation += p.vRot * dt;

            const twinkle = 0.58 + 0.42 * Math.sin(p.twinklePhase);
            const alpha = fade * (p.shape === "star" ? 0.92 : 0.86) * twinkle;

            if (p.shape === "star") {
              drawFourPointStar(
                ctx,
                p.x,
                p.y,
                p.size * (0.45 + 0.65 * Math.sin(progress * Math.PI)),
                p.rotation,
                p.color,
                alpha
              );
            } else {
              ctx.save();
              ctx.globalAlpha = Math.max(0, alpha);
              ctx.fillStyle = p.color;
              ctx.shadowColor = p.color;
              ctx.shadowBlur = 8;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * (0.45 + 0.55 * fade), 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // Ambient pulsing bling diamond glints
          for (let i = blingsRef.current.length - 1; i >= 0; i -= 1) {
            const b = blingsRef.current[i];
            b.life -= dt;
            if (b.life <= 0) {
              blingsRef.current.splice(i, 1);
              continue;
            }
            const progress = 1 - b.life / b.maxLife;
            const pulse = Math.sin(progress * Math.PI) * globalFade;
            b.rotation += b.vRot * dt;
            drawFourPointStar(ctx, b.x, b.y, b.size * pulse, b.rotation, b.color, pulse * 0.9);
          }

          if (
            rocketsRef.current.length > 0 ||
            particlesRef.current.length > 0 ||
            blingsRef.current.length > 0
          ) {
            rafRef.current = window.requestAnimationFrame(tick);
          } else {
            ctx.clearRect(0, 0, cw, ch);
            runningRef.current = false;
            rafRef.current = null;
          }
        };

        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    spawnBurstRef.current = spawnBurst;
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      runningRef.current = false;
    };
  }, []);

  // Trigger a light, tasteful firework burst strictly limited to durationMs (default 2s)
  useEffect(() => {
    if (triggerKey <= 0) return;
    endTimeRef.current = performance.now() + durationMs;
    const isBig = mode === "celebration";

    spawnBurstRef.current?.(isBig ? 2 : 1);
    if (isBig) {
      const t1 = window.setTimeout(() => spawnBurstRef.current?.(1), Math.min(550, durationMs * 0.3));
      const t2 = window.setTimeout(() => spawnBurstRef.current?.(1), Math.min(1050, durationMs * 0.55));
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [triggerKey, mode, durationMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[70]"
    />
  );
}

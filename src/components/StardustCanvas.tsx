import React, { useEffect, useRef } from 'react';

interface AmbientParticle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  color: string;
  isStar: boolean;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  rot: number;
  vRot: number;
  color: string;
  isStar: boolean;
}

const PALETTE = ['#FFFFFF', '#FFF4C2', '#FFE699', '#FFD1E3', '#D4F0E2'];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.28;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const StardustCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastSpawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const ambientCount = Math.max(26, Math.min(54, Math.floor((width * height) / 28000)));
    const ambient: AmbientParticle[] = Array.from({ length: ambientCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      isStar: Math.random() < 0.38,
    }));

    const trail: TrailParticle[] = [];

    const spawnBurst = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (trail.length > 90) trail.shift();
        const angle = Math.random() * Math.PI * 2;
        const spd = 0.25 + Math.random() * 1.1;
        trail.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * spd * 0.6,
          vy: Math.sin(angle) * spd * 0.5 - 0.35,
          size: 2.0 + Math.random() * 4.2,
          alpha: 0.78 + Math.random() * 0.22,
          decay: 0.016 + Math.random() * 0.014,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.08,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          isStar: Math.random() < 0.55,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 28) return;
      lastSpawn = now;
      spawnBurst(e.clientX, e.clientY, 2);
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY, 7);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting stardust
      for (const p of ambient) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.shadowColor = '#FFD76A';
        ctx.shadowBlur = p.r * 3;
        ctx.fillStyle = p.color;
        if (p.isStar) {
          drawFourPointStar(ctx, p.x, p.y, p.r * 1.9, p.phase * 0.25);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Interactive cursor/click stardust trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.vy -= 0.012;
        t.rot += t.vRot;
        t.alpha -= t.decay;
        if (t.alpha <= 0.01) {
          trail.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = t.alpha;
        ctx.shadowColor = '#FFD76A';
        ctx.shadowBlur = 8;
        ctx.fillStyle = t.color;
        if (t.isStar) {
          drawFourPointStar(ctx, t.x, t.y, t.size * 1.35, t.rot);
        } else {
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-30"
    />
  );
};

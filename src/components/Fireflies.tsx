"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient "morning light motes" — soft glowing particles that drift slowly
 * upward with a gentle sway and a slow twinkle. Calming, on-brand (warm gold +
 * coral + a touch of sage on cream), and deliberately subtle.
 *
 * Craft notes:
 * - Canvas + offscreen glow sprites (drawn once, reused) for smooth, cheap frames.
 * - Particle count scales with area but is capped low so it stays a whisper.
 * - Honors prefers-reduced-motion (renders one static frame, no animation).
 * - Pauses when the tab is hidden to save battery.
 * - Purely decorative: pointer-events-none + aria-hidden.
 */

// Warm glow colors sampled from the brand palette. Deep enough to read as soft
// motes against the light cream canvas (gold-weighted for a morning-light feel).
const COLORS: Array<[number, number, number]> = [
  [233, 182, 81], // gold-400
  [206, 154, 56], // gold-500
  [236, 128, 94], // blush-500 (coral)
  [118, 156, 137], // sage-400
];

interface FirefliesProps {
  className?: string;
  /** Particles per pixel of area. Higher = more motes. Kept tiny on purpose. */
  density?: number;
}

export default function Fireflies({ className = "", density = 0.0001 }: FirefliesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement ?? canvas;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    // Pre-render a soft radial-glow sprite for each color once.
    const SPRITE = 64;
    const sprites = COLORS.map(([r, g, b]) => {
      const s = document.createElement("canvas");
      s.width = s.height = SPRITE;
      const sctx = s.getContext("2d");
      if (sctx) {
        const grd = sctx.createRadialGradient(SPRITE / 2, SPRITE / 2, 0, SPRITE / 2, SPRITE / 2, SPRITE / 2);
        grd.addColorStop(0, `rgba(${r},${g},${b},0.95)`);
        grd.addColorStop(0.22, `rgba(${r},${g},${b},0.5)`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        sctx.fillStyle = grd;
        sctx.fillRect(0, 0, SPRITE, SPRITE);
      }
      return s;
    });

    interface Mote {
      x: number;
      y: number;
      size: number; // drawn glow diameter in px
      sprite: HTMLCanvasElement;
      vx: number;
      vy: number;
      swayAmp: number;
      swayFreq: number;
      swayPhase: number;
      baseAlpha: number;
      twFreq: number;
      twPhase: number;
    }

    let motes: Mote[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const build = () => {
      const count = Math.max(12, Math.min(38, Math.round(width * height * density)));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: rand(18, 46),
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
        vx: rand(-7, 7), // px/sec lateral drift
        vy: rand(-13, -4), // gentle upward rise
        swayAmp: rand(6, 18),
        swayFreq: rand(0.04, 0.16),
        swayPhase: rand(0, Math.PI * 2),
        baseAlpha: rand(0.45, 0.85),
        twFreq: rand(0.3, 0.8),
        twPhase: rand(0, Math.PI * 2),
      }));
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduced) drawStatic();
    };

    const draw = (m: Mote, alpha: number, x: number, y: number) => {
      ctx.globalAlpha = alpha;
      ctx.drawImage(m.sprite, x - m.size / 2, y - m.size / 2, m.size, m.size);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) draw(m, m.baseAlpha, m.x, m.y);
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -m.size) {
          m.y = height + m.size;
          m.x = Math.random() * width;
        }
        if (m.x < -m.size) m.x = width + m.size;
        else if (m.x > width + m.size) m.x = -m.size;

        const sway = Math.sin(t * m.swayFreq * Math.PI * 2 + m.swayPhase) * m.swayAmp;
        const twinkle = 0.5 + 0.5 * Math.sin(t * m.twFreq * Math.PI * 2 + m.twPhase);
        draw(m, m.baseAlpha * (0.4 + 0.6 * twinkle), m.x + sway, m.y);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduced || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    if (!reduced) start();

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block ${className}`}
    />
  );
}

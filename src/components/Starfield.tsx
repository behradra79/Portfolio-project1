"use client";

import { useEffect, useRef } from "react";
import styles from "./Starfield.module.css";

export type StarfieldIntensity = "full" | "calm";

type Settings = {
  /** CSS px² of viewport per star. Lower is denser. */
  areaPerStar: number;
  maxStars: number;
  brightness: number;
  /** Drift speed in CSS px per second for the nearest layer (touch only). */
  drift: number;
  /** Max parallax shift in CSS px for the nearest layer (fine pointer only). */
  parallax: number;
  linkRadius: number;
  linkAlpha: number;
};

const SETTINGS: Record<StarfieldIntensity, Settings> = {
  full: {
    areaPerStar: 2600,
    maxStars: 520,
    brightness: 1,
    drift: 6,
    parallax: 14,
    linkRadius: 150,
    linkAlpha: 0.32,
  },
  calm: {
    areaPerStar: 6000,
    maxStars: 240,
    brightness: 0.65,
    drift: 3,
    parallax: 6,
    linkRadius: 120,
    linkAlpha: 0.16,
  },
};

const LAYER_DEPTH = [0.35, 0.65, 1];
const MAX_LINKED = 10;
const MAX_LINK_DISTANCE = 110;

type Star = {
  x: number;
  y: number;
  layer: number;
  radius: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  tint: string;
};

const TINTS = ["255 255 255", "255 255 255", "220 228 255", "255 214 240"];

function createStars(width: number, height: number, s: Settings): Star[] {
  const count = Math.min(s.maxStars, Math.round((width * height) / s.areaPerStar));
  return Array.from({ length: count }, () => {
    const layer = Math.random() < 0.6 ? 0 : Math.random() < 0.7 ? 1 : 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      layer,
      radius: 0.35 + layer * 0.35 + Math.random() * 0.5,
      alpha: (0.35 + Math.random() * 0.65) * s.brightness,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.6 + Math.random() * 1.6,
      tint: TINTS[Math.floor(Math.random() * TINTS.length)],
    };
  });
}

/**
 * Decorative canvas starfield fixed behind the page. One per page; the page
 * picks the intensity. Hidden from assistive technology and never receives
 * pointer events.
 */
export function Starfield({ intensity = "full" }: { intensity?: StarfieldIntensity }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const s = SETTINGS[intensity];
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let last = 0;
    let time = 0;
    let onScreen = true;
    let pointer: { x: number; y: number } | null = null;
    // Smoothed parallax target, -1..1 on each axis.
    let px = 0;
    let py = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height, s);
    };

    const draw = (animate: boolean, dt = 0) => {
      const fine = fineQuery.matches;
      ctx.clearRect(0, 0, width, height);

      const targetX = fine && pointer ? (pointer.x / width) * 2 - 1 : 0;
      const targetY = fine && pointer ? (pointer.y / height) * 2 - 1 : 0;
      px += (targetX - px) * 0.06;
      py += (targetY - py) * 0.06;

      const near: { x: number; y: number }[] = [];
      for (const star of stars) {
        const depth = LAYER_DEPTH[star.layer];
        let x = star.x - px * s.parallax * depth;
        let y = star.y - py * s.parallax * depth;
        if (animate && !fine) {
          // Wrap drifting stars around the viewport edges.
          star.y = (star.y - s.drift * depth * dt + height) % height;
          x = star.x;
          y = star.y;
        }
        const twinkle = animate
          ? 0.7 + 0.3 * Math.sin(time * star.twinkleSpeed + star.phase)
          : 1;
        ctx.fillStyle = `rgb(${star.tint} / ${star.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (fine && pointer && near.length < MAX_LINKED) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          if (dx * dx + dy * dy < s.linkRadius * s.linkRadius) near.push({ x, y });
        }
      }

      if (near.length > 1) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < near.length; i++) {
          for (let j = i + 1; j < near.length; j++) {
            const dx = near[i].x - near[j].x;
            const dy = near[i].y - near[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > MAX_LINK_DISTANCE) continue;
            const alpha = s.linkAlpha * (1 - dist / MAX_LINK_DISTANCE);
            ctx.strokeStyle = `rgb(200 210 255 / ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(near[i].x, near[i].y);
            ctx.lineTo(near[j].x, near[j].y);
            ctx.stroke();
          }
        }
      }
      canvas.dataset.ready = "true";
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 100) / 1000 : 0;
      last = now;
      time += dt;
      draw(true, dt);
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    // Start or stop the loop to match the current conditions.
    const sync = () => {
      const shouldRun =
        onScreen && document.visibilityState === "visible" && !reducedQuery.matches;
      if (shouldRun && !frame) {
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && frame) {
        stop();
      }
      if (reducedQuery.matches) {
        pointer = null;
        px = 0;
        py = 0;
        draw(false);
      }
    };

    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        // Mobile browsers fire resize when the toolbar hides; ignore
        // height-only nudges so the field doesn't reshuffle on scroll.
        if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 120) return;
        resize();
        if (!frame) draw(!reducedQuery.matches);
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") pointer = { x: event.clientX, y: event.clientY };
    };
    const onPointerLeave = () => {
      pointer = null;
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });

    const start = () => {
      resize();
      draw(false);
      observer.observe(canvas);
      reducedQuery.addEventListener("change", sync);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("resize", onResize);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      sync();
    };

    // Purely decorative: wait until the main thread is idle so the starfield
    // never competes with first paint or hydration.
    const idle = "requestIdleCallback" in window;
    const startHandle = idle
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 200);

    return () => {
      if (idle) window.cancelIdleCallback(startHandle);
      else window.clearTimeout(startHandle);
      stop();
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      reducedQuery.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [intensity]);

  return (
    <div className={styles.backdrop} data-intensity={intensity} aria-hidden="true">
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        data-starfield=""
        data-intensity={intensity}
        aria-hidden="true"
      />
    </div>
  );
}

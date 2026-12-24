"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Light holiday snowfall over the public site (not the /admin pages, which use their own layout).
 *
 * Shown from December 15 to January 14 on the visitor's own calendar: through Christmas on
 * Dec 25, New Year, Georgian Orthodox Christmas on Jan 7 and the "Old New Year" on Jan 13–14.
 * Outside that window the component renders nothing, so no code change is needed to switch it off
 * each year.
 *
 * Kept cheap on purpose:
 * - nothing is rendered on the server and nothing starts until the browser is idle after load,
 *   so it can't delay the first paint or shift the layout;
 * - one fixed <canvas> with `pointer-events: none`, so it never blocks a tap or a click;
 * - few flakes (fewer on phones), the device pixel ratio capped at 2, and the loop pauses while
 *   the tab is hidden;
 * - off entirely when the visitor asks for reduced motion.
 */

const SEASON_START = { month: 12, day: 15 };
const SEASON_END = { month: 1, day: 14 };

function isSnowSeason(date: Date): boolean {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month === SEASON_START.month) return day >= SEASON_START.day;
  if (month === SEASON_END.month) return day <= SEASON_END.day;
  return false;
}

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
};

function makeFlake(width: number, height: number, anywhere: boolean): Flake {
  const r = 1.2 + Math.random() * 2.6;
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -r * 2,
    r,
    // Bigger flakes look closer, so they fall a little faster.
    speed: 18 + r * 9 + Math.random() * 12,
    drift: 8 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.55 + Math.random() * 0.35,
  };
}

export default function Snowfall() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Decide on the client only, after load and idle, so the server HTML stays the same all year.
  useEffect(() => {
    if (!isSnowSeason(new Date())) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const start = () => setEnabled(!motionQuery.matches);
    if ("requestIdleCallback" in window) {
      idleHandle = window.requestIdleCallback(start, { timeout: 3000 });
    } else {
      timeoutHandle = setTimeout(start, 1500);
    }

    const onMotionChange = () => setEnabled(!motionQuery.matches);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== undefined) clearTimeout(timeoutHandle);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // About one flake per 14,000 px²: ~25 on a phone, ~70 on a laptop, never more than 90.
      const target = Math.min(90, Math.max(18, Math.round((width * height) / 14000)));
      if (flakes.length > target) flakes = flakes.slice(0, target);
      while (flakes.length < target) flakes.push(makeFlake(width, height, true));
    };

    const draw = (now: number) => {
      // Clamp the step so a long pause (tab switch, slow phone) doesn't make flakes jump.
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speed * dt;
        f.phase += dt * 0.8;
        f.x += Math.sin(f.phase) * f.drift * dt;

        if (f.y - f.r > height) flakes[i] = makeFlake(width, height, false);
        else if (f.x < -f.r) f.x = width + f.r;
        else if (f.x > width + f.r) f.x = -f.r;

        // The site is mostly white, so plain white flakes would vanish. A pale blue-grey body
        // with a white core reads on white sections and on the darker photos alike.
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(150, 185, 212, ${f.alpha})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (document.visibilityState === "visible") {
        last = 0;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      // Above the page and the mobile-menu backdrop (z-40), below the header (z-50), so the logo,
      // menu and call buttons always stay clear.
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
    />
  );
}

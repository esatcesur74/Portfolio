"use client";

import { useEffect, useMemo, useRef } from "react";
import { beep } from "./sound";
import { useScanOnView } from "./Receipt";

const NAME = "ESAT CESUR";

function makeBars(seed: number, n: number) {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < n; i++) {
    const w = [1, 1, 2, 3, 1, 4][Math.floor(r() * 6)];
    if (r() > 0.42) bars.push({ x, w });
    x += w + 1.2;
  }
  return { bars, width: x };
}

function useBars(seed: number, n = 120) {
  return useMemo(() => makeBars(seed, n), [seed, n]);
}

export function Barcode({ seed = 7, height = 40, className = "" }: { seed?: number; height?: number; className?: string }) {
  const { bars, width } = useBars(seed, 60);
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" height={height} aria-hidden>
      {bars.map((b, i) => <rect key={i} x={b.x} y={0} width={b.w} height={height} fill="currentColor" />)}
    </svg>
  );
}

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const lastLetter = useRef(-1);
  const auto = useRef(true);
  const { bars, width } = useBars(11, 150);
  const setX = (f: number) => wrap.current?.style.setProperty("--x", `${(f * 100).toFixed(2)}%`);
  const ref = useScanOnView<HTMLElement>({ id: "name", label: "ESAT CESUR™", value: "×1" });

  useEffect(() => {
    // idle auto-scan until the user moves the laser
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      if (auto.current) setX(0.5 + Math.sin((t - t0) / 1400) * 0.42);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    auto.current = false;
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setX(f);
    const li = Math.floor(f * NAME.length);
    if (li !== lastLetter.current) {
      lastLetter.current = li;
      if (NAME[li] && NAME[li] !== " ") beep(1700 + li * 40, 0.04, 0.025);
    }
  };

  return (
    <section id="top" className="scr hero" ref={ref} onPointerMove={onMove} onPointerLeave={() => (auto.current = true)}>
      <div className="hero-name" ref={wrap}>
        <div className="hero-letters">{NAME}</div>
        <svg className="hero-bars" viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" aria-hidden>
          {bars.map((b, i) => <rect key={i} x={b.x} y={0} width={b.w} height={100} fill="currentColor" />)}
        </svg>
        <div className="hero-laser"><span className="mono">♪ BEEP</span></div>
      </div>
      <div className="mono hero-digits">7 042026 001337 5</div>
      <div className="mono hero-role">FRONTEND-HEAVY<br />FULLSTACK DEVELOPER</div>
      <div className="mono hero-cue">SCROLL ↓ TO SCAN</div>
    </section>
  );
}

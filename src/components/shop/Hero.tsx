"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { chime } from "./sound";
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
  const letters = useRef<HTMLDivElement>(null);
  const barsRef = useRef<SVGSVGElement>(null);
  const chimed = useRef(false);
  const [idle, setIdle] = useState(true);
  const [done, setDone] = useState(false);
  const { bars, width } = useBars(11, 120);
  const ref = useScanOnView<HTMLElement>({ id: "name", label: "ESAT CESUR™", value: "×1" });

  // Fit the name to 80% of the viewport and lay the bars exactly over the cap height.
  useEffect(() => {
    const L = letters.current, B = barsRef.current;
    if (!L || !B) return;
    const fit = () => {
      L.style.fontSize = "";
      const cs = getComputedStyle(L);
      const fs = (parseFloat(cs.fontSize) * window.innerWidth * 0.8) / L.scrollWidth;
      L.style.fontSize = `${fs}px`;
      const c = document.createElement("canvas").getContext("2d");
      if (!c) return;
      c.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
      const cap = c.measureText("E").actualBoundingBoxAscent;
      const probe = document.createElement("span");
      probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      L.appendChild(probe);
      const baseline = probe.getBoundingClientRect().top - L.getBoundingClientRect().top;
      probe.remove();
      B.style.top = `${baseline - cap}px`;
      B.style.height = `${cap}px`;
    };
    void document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (chimed.current) return;
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    wrap.current?.style.setProperty("--x", `${(f * 100).toFixed(2)}%`);
    if (f > 0.97 && !chimed.current) {
      chimed.current = true;
      setDone(true); // fully scanned: the name stays
      chime();
    }
  };

  const onLeave = () => setIdle(true);

  return (
    <section id="top" className="scr hero" ref={ref}>
      <div className="mono hero-role">FRONTEND-HEAVY FULLSTACK DEVELOPER</div>
      <div
        className={`hero-name${done ? " is-done" : idle ? " is-idle" : ""}`}
        ref={wrap}
        data-cursor={done ? undefined : "SCAN"}
        onPointerEnter={() => setIdle(false)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="hero-letters" ref={letters} aria-label={NAME}>{NAME}</div>
        <svg className="hero-bars" ref={barsRef} viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" aria-hidden>
          {bars.map((b, i) => <rect key={i} x={b.x} y={0} width={b.w} height={100} fill="currentColor" />)}
        </svg>
        <div className="hero-laser" />
      </div>
      <div className="mono hero-digits">7 042026 001337 5</div>
      <div className="mono hero-cue">{done ? "SCROLL ↓" : "HOVER TO SCAN"}</div>
    </section>
  );
}

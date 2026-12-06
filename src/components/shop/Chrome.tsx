"use client";

import { useEffect, useRef, useState } from "react";
import { useReceipt } from "./Receipt";

export function useOsloTime() {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Oslo", hour: "2-digit", minute: "2-digit" }).format(new Date()));
    f();
    const id = setInterval(f, 20_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Nav() {
  const { items, setOpen, open } = useReceipt();
  const time = useOsloTime();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const f = () => {
      let d = false;
      document.querySelectorAll<HTMLElement>(".dark").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 35 && r.bottom >= 35) d = true;
      });
      setDark(d);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`nav ${dark ? "is-dark" : ""}`}>
      <a href="#top" data-cursor="TOP">ESAT CESUR™</a>
      <span className="nav-c">CESUR® WEB GOODS · OSLO</span>
      <span className="nav-r">
        <span className="hide-sm">● {time} CET</span>
        <button className="pill" data-cursor="RECEIPT" onClick={() => setOpen(!open)}>
          RECEIPT<b>{items.length}</b>
        </button>
      </span>
    </header>
  );
}

const LAYERS = 8; // coin thickness

/**
 * One real coin toss: it launches, flips slowly enough to read HEADS / TAILS,
 * and the bar fills during the flight. On the way down the loader fades away
 * and the coin keeps falling onto the site, bounces once and disappears.
 */
export function Loader() {
  const coin = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [side, setSide] = useState<"HEADS" | "TAILS">("HEADS");
  const [phase, setPhase] = useState<"load" | "reveal" | "done">("load");

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LAUNCH = 0.35, FLIGHT = reduce ? 0.6 : 2.6, BOUNCE = 0.35, FADE = 0.35;
    const HALF_TURNS = 6; // even = lands on HEADS
    const t0 = performance.now();
    let raf = 0, revealed = false, lastPct = -1, lastSide = "";
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const vh = innerHeight / 100;
      const el = coin.current;
      let y = 0, rot = 0, sc = 1, op = 1, sy = 1;
      if (t < LAUNCH) {
        sy = 1 - 0.12 * Math.sin((t / LAUNCH) * Math.PI); // crouch before the throw
      } else if (t < LAUNCH + FLIGHT) {
        const u = (t - LAUNCH) / FLIGHT;
        y = u * 34 * vh - 4 * 38 * vh * u * (1 - u); // up 38vh, lands 34vh lower
        rot = HALF_TURNS * 180 * (1 - Math.pow(1 - u, 1.35));
        sc = 1 + 0.18 * Math.sin(u * Math.PI);
        const p = Math.min(100, Math.round((u / 0.62) * 100));
        if (p !== lastPct) { lastPct = p; setPct(p); }
        const s = Math.cos((rot * Math.PI) / 180) >= 0 ? "HEADS" : "TAILS";
        if (s !== lastSide) { lastSide = s; setSide(s); }
        if (!revealed && u > 0.62) { revealed = true; setPhase("reveal"); }
      } else {
        const b = t - LAUNCH - FLIGHT;
        y = 34 * vh - Math.max(0, Math.sin((b / BOUNCE) * Math.PI)) * 3 * vh * (b < BOUNCE ? 1 : 0);
        rot = HALF_TURNS * 180;
        if (b > BOUNCE) op = Math.max(0, 1 - (b - BOUNCE) / FADE);
        if (b > BOUNCE + FADE) { setPhase("done"); return; }
      }
      if (el) {
        el.style.transform = `translate3d(0, ${y}px, 0) scale(${sc}) scaleY(${sy}) rotateX(${rot}deg)`;
        el.style.opacity = String(op);
      }
      if (shadow.current) {
        const land = Math.min(1, Math.max(0, y / (34 * vh)));
        shadow.current.style.opacity = String(revealed ? land * op * 0.9 : 0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (phase === "done") return null;
  return (
    <>
      <div className={`loader ${phase !== "load" ? "is-gone" : ""}`} aria-hidden>
        <div className="mono loader-side">{side}</div>
        <div className="loader-meta">
          <div className="mono loader-pct">LOADING · {pct}%</div>
          <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="mono loader-foot">HEADS = ENTER · TAILS = HIRE</div>
      </div>
      <div className="toss" aria-hidden>
        <div className="toss-shadow" ref={shadow} />
        <div className="coin" ref={coin}>
          {Array.from({ length: LAYERS }, (_, i) => (
            <i key={i} className="coin-edge" style={{ transform: `translateZ(${(i - (LAYERS - 1) / 2) * 1.6}px)` }} />
          ))}
          <div className="coin-face"><b>C®</b><small>HEADS · ENTER</small></div>
          <div className="coin-face back"><b>HIRE</b><small>TAILS</small></div>
        </div>
      </div>
    </>
  );
}

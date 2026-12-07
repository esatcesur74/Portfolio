"use client";

import { useEffect, useRef, useState } from "react";
import { beep } from "./sound";

/**
 * Laser cursor.
 * idle: red dot with a faint ring.
 * over [data-cursor]: stretches into a vertical laser with a label.
 * click: turns 90° into a horizontal sweep, with a beep.
 * Disabled on touch / coarse pointers.
 */
export default function LaserCursor() {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [press, setPress] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const upd = () => setEnabled(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-laser");
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const probe = () => {
      const hit = document.elementFromPoint(tx, ty) as HTMLElement | null;
      const t = hit?.closest?.("[data-cursor]") as HTMLElement | null;
      setActive(!!t);
      setLabel(t?.dataset.cursor ?? "");
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      probe();
    };
    const onScroll = () => probe();
    const down = () => {
      setPress(true);
      beep();
    };
    const up = () => setTimeout(() => setPress(false), 260);
    const tick = () => {
      x += (tx - x) * 0.35;
      y += (ty - y) * 0.35;
      if (el.current) el.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("has-laser");
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={el} className={`laser-cursor ${active ? "is-active" : ""} ${press ? "is-press" : ""}`} aria-hidden>
      <span className="lc-ring" />
      <span className="lc-beam" />
      {active && label && <span className="lc-label">{label}</span>}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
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

export function Loader() {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + 7 + Math.random() * 12);
      setPct(Math.round(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setGone(true), 450);
      }
    }, 90);
    return () => clearInterval(id);
  }, []);
  return (
    <div className={`loader ${gone ? "is-gone" : ""}`} aria-hidden={gone}>
      <div className="coin-wrap">
        <div className="coin">
          <div className="coin-face">C®</div>
          <div className="coin-face back">HIRE</div>
        </div>
        <div className="coin-shadow" />
      </div>
      <div className="mono loader-pct">LOADING · {pct}%</div>
      <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
      <div className="mono loader-foot">HEADS = ENTER · TAILS = HIRE</div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "./data";
import { Barcode } from "./Hero";
import { useReceipt, useScanOnView } from "./Receipt";
import { beep } from "./sound";

type Term = {
  go: (t: number) => void;
  tilt: (x: number, y: number) => void;
  resize: () => void;
  render: () => void;
  dispose: () => void;
};

const END = 3.7;

export default function Checkout() {
  const host = useRef<HTMLDivElement>(null);
  const term = useRef<Term | null>(null);
  const [phase, setPhase] = useState<"idle" | "tapping" | "approved">("idle");
  const playing = useRef(false);
  const ref = useScanOnView<HTMLElement>({ id: "checkout", label: "CHECKOUT", value: "→" });
  const { items, scan } = useReceipt();

  // lazy-create the 3D scene when the section gets close to the viewport
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting || term.current) return;
        io.disconnect();
        const cs = getComputedStyle(document.body);
        const sans = cs.getPropertyValue("--font-sans").trim() || "Inter, sans-serif";
        const mono = cs.getPropertyValue("--font-mono").trim() || "monospace";
        await document.fonts.ready;
        const { createTerminal } = await import("./terminal-scene.js");
        if (disposed) return;
        term.current = createTerminal(el, { sans, mono }) as Term;
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    const onR = () => term.current?.resize();
    addEventListener("resize", onR);
    return () => {
      disposed = true;
      io.disconnect();
      removeEventListener("resize", onR);
      term.current?.dispose();
      term.current = null;
    };
  }, []);

  const play = () => {
    if (playing.current || !term.current || phase === "approved") return;
    playing.current = true;
    setPhase("tapping");
    term.current.tilt(0, 0);
    const t0 = performance.now();
    let beeped1 = false, beeped2 = false;
    const step = (now: number) => {
      const t = 0.2 + (now - t0) / 1000;
      term.current?.go(Math.min(t, END));
      if (!beeped1 && t > 0.95) { beeped1 = true; beep(1900, 0.08, 0.05); }
      if (!beeped2 && t > 2.45) { beeped2 = true; beep(2400, 0.12, 0.05); setTimeout(() => beep(2400, 0.12, 0.05), 140); }
      if (t < END) requestAnimationFrame(step);
      else {
        playing.current = false;
        setPhase("approved");
        scan({ id: "hired", label: "PAYMENT", value: "APPROVED" });
      }
    };
    requestAnimationFrame(step);
  };

  const onMove = (e: React.PointerEvent) => {
    if (playing.current || phase !== "idle" || !term.current || !host.current) return;
    const r = host.current.getBoundingClientRect();
    term.current.tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    term.current.go(0);
  };

  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message") ?? ""}\n\n— ${f.get("name") ?? ""}`;
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Hire · via CESUR® checkout")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="hire" className="scr checkout" ref={ref}>
      <div className="mono sec-label">08 · CHECKOUT</div>
      <h2 className="co-title">Tap<br />to hire.</h2>
      <div className="mono co-sub">AVAILABLE FOR SELECTED PROJECTS</div>
      <div
        className={`co-stage ${phase}`}
        ref={host}
        onPointerMove={onMove}
        onClick={play}
        data-cursor={phase === "approved" ? "APPROVED" : "TAP"}
        role="button"
        aria-label="Tap the card to hire"
      />
      {phase === "idle" && <button className="mono co-tap" onClick={play} data-cursor="TAP">TAP CARD ◎</button>}
      <div className={`rcpt co-rcpt ${phase === "approved" ? "printing" : ""}`}>
        <div className="ctr co-h">CESUR® WEB GOODS</div>
        <div className="ctr muted">OSLO · ESAT CESUR</div>
        <hr />
        {items.filter((i) => i.id !== "hired").map((i) => <div className="row" key={i.id}><span>{i.label}</span><span>{i.value}</span></div>)}
        <hr />
        <div className="row co-total"><b>TOTAL</b><b>1 DEVELOPER</b></div>
        <div className="row"><span>CARD ••3705</span><span>{phase === "approved" ? "APPROVED" : "PENDING"}</span></div>
        <hr />
        {phase === "approved" ? (
          sent ? (
            <div className="co-thanks">TAKK! YOUR MAIL APP IS OPEN. I&apos;LL GET BACK WITHIN 24H.</div>
          ) : (
            <form className="co-form" onSubmit={submit}>
              <input name="name" placeholder="YOUR NAME" required />
              <textarea name="message" placeholder="WHAT ARE WE BUILDING?" rows={3} required />
              <button type="submit" data-cursor="SEND">SEND ORDER →</button>
            </form>
          )
        ) : (
          <>
            <a href={`mailto:${CONTACT.email}`} data-cursor="MAIL">{CONTACT.email}</a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" data-cursor="GITHUB">github.com/esatcesur74</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" data-cursor="LINKEDIN">linkedin · esat cesur</a>
          </>
        )}
        <hr />
        <div className="co-code"><Barcode seed={99} height={40} /></div>
        <div className="ctr">TAKK · THANK YOU</div>
      </div>
    </section>
  );
}

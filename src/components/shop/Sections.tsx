"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT, COURSES, STACK } from "./data";
import { Barcode } from "./Hero";
import { useScanOnView } from "./Receipt";
import { useOsloTime } from "./Chrome";
import { FLAGS, FLAG_ROWS } from "./flags";

export function Ekip() {
  const ref = useScanOnView<HTMLElement>({ id: "ekip", label: "EKIP", value: "3+ YRS" });
  return (
    <section className="scr dark ekip" ref={ref}>
      <div className="ekip-copy">
        <div className="mono ekip-lab">06 · <b>EKIP</b> · OSLO</div>
        <h2 className="ekip-title">EKIP</h2>
        <div className="mono ekip-role">CO-FOUNDER &amp; ENTREPRENEUR</div>
        <p>An Oslo-based clothing brand I built with a close team. From first sketch to sold-out drop: campaigns, production, finance and the digital presence.</p>
        <div className="ekip-spec mono">
          {[["ROLE", "CO-FOUNDER · COO & CFO"], ["SINCE", "2022"], ["CAMPAIGNS", "OSLO · AMSTERDAM · NICE"]].map(([k, v]) => (
            <div key={k}><span>{k}</span><span>{v}</span></div>
          ))}
        </div>
      </div>
      <figure className="ekip-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/case/ekip-collab.jpg" alt="EKIP campaign portrait" loading="lazy" />
        <div className="ekip-collab mono">
          <span>COLLAB</span>
          <b>AKIF AKGUN</b>
          <i>×</i>
          <b>BASHIR MOHAMMED</b>
        </div>
      </figure>
      <div className="ekip-list">
        <div className="mono ekip-lab">SELECTED PROJECTS</div>
        {[["Karpe World", "COLLAB"], ["Munch Ung", "EXHIBITION"], ["Pop-up Kunsthall", "SOLD OUT"], ["Social media", "100K+ VIEWS"]].map(([a, b], i) => (
          <div className="ekip-row" key={a}><span className="mono">{String(i + 1).padStart(2, "0")}</span><span>{a}</span><span className="mono">{b}</span></div>
        ))}
        <div className="ekip-stats">
          {[["3+", "YEARS"], ["80K+", "VISITS"], ["100K+", "VIEWS"]].map(([a, b]) => <div key={b}><b>{a}</b><span className="mono">{b}</span></div>)}
        </div>
        <a className="pill" href="https://ekipeu.com/" target="_blank" rel="noreferrer" data-cursor="VISIT">VISIT EKIPEU.COM ↗</a>
      </div>
    </section>
  );
}

export function Academic() {
  const ref = useScanOnView<HTMLElement>({ id: "academic", label: "ACADEMIC LAB", value: "×4" });
  return (
    <section className="scr academic" ref={ref}>
      <div className="mono sec-label">05 · ACADEMIC LAB</div>
      <h2 className="big">OsloMet<br /><span className="muted">Bachelor in IT · Grade A</span></h2>
      <div className="slips">
        {COURSES.map((c, i) => (
          <article className="slip" key={c.code} style={{ ["--r" as string]: `${[-1.2, 0.8, -0.5, 1.1][i]}deg` }} data-cursor="SCAN">
            <div className="row"><b>OSLOMET</b><span>0{i + 1}</span></div>
            <hr />
            <div className="muted">{c.code}</div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <hr />
            <div>{c.tags}</div>
            <Barcode seed={40 + i * 13} height={36} className="slip-code" />
          </article>
        ))}
      </div>
    </section>
  );
}

function Shelf({ name, items, i }: { name: string; items: string[]; i: number }) {
  const [n, setN] = useState(items.length);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const enter = () => {
    let k = 0;
    setN(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      k++;
      setN(k);
      if (k >= items.length && timer.current) clearInterval(timer.current);
    }, 70);
  };
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  return (
    <article className="shelf" onPointerEnter={enter} data-cursor="SCAN">
      <div className="shelf-top mono"><span>AISLE 0{i + 1}</span><span>IN STOCK ●</span></div>
      <h3>{name}</h3>
      <ul className="mono">{items.map((x) => <li key={x}>{x}</li>)}</ul>
      <div className="shelf-bot">
        <span className="shelf-code"><Barcode seed={70 + i * 9} height={34} /><i className="laser-h" /></span>
        <span className="price">{String(n).padStart(2, "0")}<small className="mono">PCS</small></span>
      </div>
    </article>
  );
}

export function Stack() {
  const ref = useScanOnView<HTMLElement>({ id: "stack", label: "STACK", value: `×${STACK.reduce((a, s) => a + s[1].length, 0)}` });
  return (
    <section className="scr stack" ref={ref}>
      <div className="mono sec-label">07 · STACK</div>
      <h2 className="big">In stock.</h2>
      <div className="shelves">{STACK.map(([n, it], i) => <Shelf key={n} name={n} items={it} i={i} />)}</div>
    </section>
  );
}

export function SignOff() {
  const ref = useScanOnView<HTMLElement>({ id: "about", label: "ABOUT", value: "NO" });
  const time = useOsloTime();
  return (
    <section className="scr dark signoff" ref={ref}>
      <div className="mono sec-label">09 · ABOUT · SIGN-OFF</div>
      <div className="flags">
        {FLAG_ROWS.map((r, ri) => (
          <div className="flag-row" key={ri}>
            {r.map((k) => (
              <div className={`flag ${k === "NO" ? "is-home" : ""}`} key={k} data-cursor={FLAGS[k].note}>
                <span dangerouslySetInnerHTML={{ __html: FLAGS[k].svg }} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <h2 className="sign-name">Siar Esat Cesur</h2>
      <div className="mono sign-meta"><span>FRONTEND-HEAVY FULLSTACK</span><span>BASED IN OSLO</span><span><b>●</b> {time} CET</span></div>
      <p className="sign-copy">I turn ambitious ideas into fast, expressive digital products, working across design, motion and engineering.</p>
      <footer className="mono sign-foot">
        <a href={`mailto:${CONTACT.email}`} data-cursor="MAIL">{CONTACT.email.toUpperCase()}</a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer" data-cursor="GITHUB">GITHUB ↗</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" data-cursor="LINKEDIN">LINKEDIN ↗</a>
        <a href={CONTACT.resume} download="Esat_Cesur_CV.pdf" data-cursor="DOWNLOAD">RESUME.PDF ↓</a>
        <span>© {new Date().getFullYear()} CESUR® WEB GOODS</span>
      </footer>
    </section>
  );
}

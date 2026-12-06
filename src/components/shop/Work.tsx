"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "./data";
import { thermal } from "./dither";
import { Barcode } from "./Hero";
import { useReceipt, useScanOnView } from "./Receipt";
import { beep } from "./sound";

/** Image that is colour above the scan line and thermal-dithered below it. The line keeps scanning. */
export function ScanImage({ src, w = 640, h = 400, className = "" }: { src: string; w?: number; h?: number; className?: string }) {
  const [dt, setDt] = useState<string>("");
  useEffect(() => {
    let live = true;
    thermal(src, w, h).then((u) => live && setDt(u)).catch(() => {});
    return () => {
      live = false;
    };
  }, [src, w, h]);
  return (
    <div className={`scan-img ${className}`} style={{ aspectRatio: `${w}/${h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {dt && <img src={dt} alt="" className="scan-dither" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="scan-color" />
      <i className="scan-line" />
    </div>
  );
}

function Preview({ project, innerRef }: { project: Project | null; innerRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={innerRef} className={`work-preview ${project ? "is-on" : ""}`} aria-hidden>
      {project && <ScanImage key={project.id} src={project.image} w={480} h={300} />}
    </div>
  );
}

export function ProjectReceipt({ project, onClose, onStep }: { project: Project; onClose: () => void; onStep: (d: number) => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose, onStep]);
  return (
    <div className="pr-backdrop" onClick={onClose}>
      <div className="pr" onClick={(e) => e.stopPropagation()}>
        <div className="pr-copy">
          <div className="mono sec-label">{project.no} · {project.meta.toUpperCase()}</div>
          <h2 className="pr-title">{project.title}</h2>
          <p className="pr-lead">{project.lead}</p>
          <p className="pr-body">{project.body}</p>
          {project.quote && (
            <>
              <blockquote className="pr-quote">{project.quote}</blockquote>
              <div className="mono muted small">— MESTA EMPLOYEE, FEEDBACK SESSION</div>
            </>
          )}
          {project.sub && (
            <div className="pr-sub">
              {project.sub.map((s) => (
                <a key={s.title} href={s.url} target="_blank" rel="noreferrer" data-cursor={s.label.toUpperCase()}>
                  <b>{s.title} ↗</b>
                  <span>{s.text}</span>
                </a>
              ))}
            </div>
          )}
          <div className="chips">{project.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        </div>
        <div className="rcpt pr-rcpt printing" key={project.id}>
          <div className="row"><b>CESUR®</b><span>CASE {project.no} / {String(PROJECTS.length).padStart(2, "0")}</span></div>
          <hr />
          <div className="pr-name">{project.title.toUpperCase()}</div>
          {project.id === "ekip" ? (
            <video className="pr-video" src="/images/vid4.mp4" autoPlay muted loop playsInline />
          ) : (
            <ScanImage src={project.image} w={640} h={400} />
          )}
          <div className="pr-rows">
            {project.rows.map(([k, v]) => <div className="row" key={k}><span>{k.toUpperCase()}</span><span>{v.toUpperCase()}</span></div>)}
          </div>
          <hr />
          <div className="pr-code"><Barcode seed={project.no.charCodeAt(1) * 31} height={46} /><i className="laser-h" /></div>
          {project.url ? (
            <a className="ctr pr-cta" href={project.url} target="_blank" rel="noreferrer" data-cursor="OPEN SITE">SCANNED · OPEN LIVE ↗</a>
          ) : (
            <div className="ctr pr-cta">SCANNED · THANK YOU</div>
          )}
        </div>
        <div className="pr-nav mono">
          <button onClick={() => onStep(-1)} data-cursor="PREV">← PREV</button>
          <button onClick={onClose} data-cursor="CLOSE">✕ CLOSE</button>
          <button onClick={() => onStep(1)} data-cursor="NEXT">NEXT →</button>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [hover, setHover] = useState<Project | null>(null);
  const pv = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const ref = useScanOnView<HTMLElement>({ id: "work", label: "SELECTED WORK", value: "×6" });
  const { scan } = useReceipt();

  useEffect(() => {
    document.body.style.overflow = open === null ? "" : "hidden";
  }, [open]);

  const openAt = (i: number) => {
    setOpen(i);
    beep(1500, 0.09, 0.04);
    scan({ id: `p-${PROJECTS[i].id}`, label: PROJECTS[i].title.toUpperCase(), value: "✓" });
  };

  return (
    <section id="work" className="scr work" ref={ref}>
      <div className="mono sec-label">SELECTED WORK · 2022–2026</div>
      <h2 className="work-lead">Products, platforms and identities built from idea to release.</h2>
      <div
        className={`work-list ${hover ? "has-hover" : ""}`}
        onPointerMove={(e) => pv.current && (pv.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 120}px, 0) rotate(-3deg)`)}
        onPointerLeave={() => setHover(null)}
      >
        {PROJECTS.map((p, i) => (
          <button
            key={p.id}
            className={`work-row ${hover?.id === p.id ? "is-on" : ""}`}
            onPointerEnter={() => setHover(p)}
            onClick={() => openAt(i)}
            data-cursor="TAP TO PRINT"
          >
            <span className="mono n">{p.no}</span>
            <span className="t">{p.title}</span>
            <span className="mono m">{p.meta.toUpperCase()}</span>
            <span className="mono y">{p.year.toUpperCase()}</span>
          </button>
        ))}
      </div>
      <Preview project={hover} innerRef={pv} />
      {open !== null && (
        <ProjectReceipt
          project={PROJECTS[open]}
          onClose={() => setOpen(null)}
          onStep={(d) => openAt((open + d + PROJECTS.length) % PROJECTS.length)}
        />
      )}
    </section>
  );
}

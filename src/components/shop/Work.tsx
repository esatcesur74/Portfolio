"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Media, type Project } from "./data";
import { thermal } from "./dither";
import { Barcode } from "./Hero";
import { useReceipt, useScanOnView } from "./Receipt";
import { beep, chime } from "./sound";

/** Image that scans once from thermal dither to colour, then stays in colour. */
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

function ScanCode({ seed, onScanned }: { seed: number; onScanned: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [x, setX] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const move = (e: React.PointerEvent) => {
    if (done || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setX(f);
    if (f > 0.97) {
      setDone(true);
      chime();
      onScanned();
    }
  };
  return (
    <div className={`cs-code ${done ? "is-done" : ""}`} ref={box} onPointerMove={move} onPointerLeave={() => setX(null)} data-cursor={done ? undefined : "SCAN"}>
      <Barcode seed={seed} height={38} />
      {x !== null && !done && <i className="cs-laser" style={{ left: `${x * 100}%` }} />}
      <small className="mono">{done ? "SCANNED ✓" : "HOVER TO SCAN"}</small>
    </div>
  );
}

function Stage({ m, title }: { m: Media; title: string }) {
  if (m.video)
    return (
      <div className={`cs-stage ${m.portrait ? "is-portrait" : ""}`}>
        <video key={m.src} src={m.src} poster={m.poster} autoPlay muted loop playsInline />
      </div>
    );
  return (
    <div className="cs-stage">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={m.src} src={m.src} alt={title} />
    </div>
  );
}

/** Case page: media left, spec sheet right, navigation fixed at the top. No looping animation. */
export function CasePage({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const [sel, setSel] = useState(0);
  const [scanned, setScanned] = useState(false);
  const total = String(PROJECTS.length).padStart(2, "0");
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose, onStep]);
  const media = project.gallery[sel] ?? project.gallery[0];
  return (
    <div className="cs" role="dialog" aria-label={project.title} data-lenis-prevent>
      <header className="cs-bar mono">
        <button className="cs-back" onClick={onClose} data-cursor="BACK"><i>←</i>BACK TO WORK</button>
        <span className="cs-mid">CASE {project.no} / {total} · {project.title.toUpperCase()}</span>
        <span className="cs-arrows">
          <span className="cs-next">{next.title.toUpperCase()}</span>
          <button onClick={() => onStep(-1)} data-cursor="PREV" aria-label="Previous case">←</button>
          <button onClick={() => onStep(1)} data-cursor="NEXT" aria-label="Next case">→</button>
        </span>
        <i className="cs-prog"><b style={{ width: `${((index + 1) / PROJECTS.length) * 100}%` }} /></i>
      </header>
      <div className="cs-wrap" key={project.id}>
        <div className="cs-media">
          <Stage m={media} title={project.title} />
          {project.gallery.length > 1 && (
            <div className="cs-thumbs">
              {project.gallery.map((g, i) => (
                <button key={g.src} className={i === sel ? "is-on" : ""} onClick={() => setSel(i)} data-cursor={g.video ? "PLAY" : "VIEW"}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.video ? g.poster ?? project.gallery[1]?.src : g.src} alt="" />
                  {g.video && <span>▶</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="cs-info">
          <div className="mono cs-meta">{project.no} · {project.meta.toUpperCase()} · {project.year.toUpperCase()}</div>
          <h2 className="cs-title" style={{ fontSize: project.title.length <= 5 ? 86 : project.title.length <= 9 ? 64 : 54 }}>{project.title.toUpperCase()}</h2>
          <p className="cs-lead">{project.lead}</p>
          <p className="cs-body">{project.body}</p>
          <div className="cs-spec mono">
            {project.rows.map(([k, v]) => <div key={k}><span>{k.toUpperCase()}</span><span>{v.toUpperCase()}</span></div>)}
          </div>
          {project.quote && (
            <p className="cs-quote">{project.quote}{project.quoteBy && <small className="mono">{project.quoteBy.toUpperCase()}</small>}</p>
          )}
          <div className="cs-foot">
            <ScanCode key={project.id} seed={project.no.charCodeAt(1) * 31} onScanned={() => setScanned(true)} />
            {project.url && (
              <a className={`cs-cta mono ${scanned ? "is-lit" : ""}`} href={project.url} target="_blank" rel="noreferrer" data-cursor="OPEN">
                {(project.cta ?? "Open").toUpperCase()} ↗
              </a>
            )}
          </div>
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
        <CasePage
          key={open}
          index={open}
          onClose={() => setOpen(null)}
          onStep={(d) => openAt((open + d + PROJECTS.length) % PROJECTS.length)}
        />
      )}
    </section>
  );
}

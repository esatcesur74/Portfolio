"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { beep } from "./sound";

type Item = { id: string; label: string; value: string };
type Ctx = { items: Item[]; scan: (item: Item) => void; open: boolean; setOpen: (v: boolean) => void };

const ReceiptCtx = createContext<Ctx | null>(null);

export function useReceipt() {
  const c = useContext(ReceiptCtx);
  if (!c) throw new Error("ReceiptProvider missing");
  return c;
}

export function ReceiptProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);
  const seen = useRef(new Set<string>());
  const scan = useCallback((item: Item) => {
    if (seen.current.has(item.id)) return;
    seen.current.add(item.id);
    setItems((prev) => [...prev, item]);
    beep(2100, 0.05, 0.03);
  }, []);
  return <ReceiptCtx.Provider value={{ items, scan, open, setOpen }}>{children}</ReceiptCtx.Provider>;
}

/** Adds an item to the receipt the first time the element scrolls into view. */
export function useScanOnView<T extends HTMLElement>(item: Item) {
  const ref = useRef<T>(null);
  const { scan } = useReceipt();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          scan(item);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [item, scan]);
  return ref;
}

export function MiniReceipt() {
  const { items, open, setOpen } = useReceipt();
  const [now, setNow] = useState("");
  useEffect(() => {
    const f = () => setNow(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Oslo", day: "2-digit", month: "2-digit", year: "2-digit" }).format(new Date()));
    f();
  }, []);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const els = document.querySelectorAll("#hire, .signoff");
    const vis = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
      setHidden(vis.size > 0);
    }, { threshold: 0.25 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  if (!items.length) return null;
  const shown = items;
  if (!open)
    return (
      <aside className={`mini-receipt is-mini ${hidden ? "is-hidden" : ""}`} data-cursor="RECEIPT" onClick={() => setOpen(true)} role="button" aria-label="Open receipt">
        <div className="row"><b>CESUR®</b><span>{items.length} {items.length === 1 ? "ITEM" : "ITEMS"} ↑</span></div>
      </aside>
    );
  return (
    <aside className="mini-receipt is-open" data-cursor="RECEIPT" onClick={() => setOpen(false)}>
      <div className="row"><b>CESUR®</b><span>{now}</span></div>
      <hr />
      {shown.map((it, i) => (
        <div className="row print" key={it.id}>
          <span>{String(items.indexOf(it) + 1).padStart(2, "0")} {it.label}</span>
          <span>{it.value}</span>
          {i === shown.length - 1 && <i className="print-line" />}
        </div>
      ))}
      <hr />
      <div className="row"><b>ITEMS</b><b>{items.length}</b></div>
    </aside>
  );
}

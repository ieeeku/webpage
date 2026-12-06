"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";

export type Slide = {
  title: string;
  section?: string;
  steps?: number; // number of extra build steps after the slide first appears
  content: ReactNode;
};

const W = 1280;
const H = 720;

const StepContext = createContext(0);
export const useStep = () => useContext(StepContext);

/** Revealed once the slide reaches build step `n`. */
export function Step({ n, children, className = "" }: { n: number; children: ReactNode; className?: string }) {
  const on = useStep() >= n;
  return (
    <div
      aria-hidden={!on}
      className={`transition-all duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

/** Staggered entrance animation, replayed each time the slide is shown. */
export function In({ d = 0, children, className = "" }: { d?: number; children?: ReactNode; className?: string }) {
  return (
    <div className={`deck-in ${className}`} style={{ "--d": d } as React.CSSProperties}>
      {children}
    </div>
  );
}

function Watermark({ text }: { text: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden">
      <div className="absolute -inset-1/4 grid -rotate-[24deg] grid-cols-4 content-around justify-items-center gap-y-16">
        {Array.from({ length: 36 }, (_, k) => (
          <span key={k} className="whitespace-nowrap text-[26px] font-semibold tracking-[0.04em] text-primary/[0.07]">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

function Canvas({ slide, step, index, total, watermark }: { slide: Slide; step: number; index: number; total: number; watermark?: string }) {
  return (
    <StepContext.Provider value={step}>
      <div className="relative flex h-full w-full flex-col overflow-hidden bg-white px-16 pb-12 pt-11 text-primary">
        {slide.content}
        {watermark && <Watermark text={watermark} />}
        <div className="pointer-events-none absolute inset-x-16 bottom-4 flex justify-between font-mono text-[13px] uppercase tracking-[0.04em] text-secondary/70">
          <span>{slide.section ?? "Quantum Computing · Max Hays, MIT"}</span>
          <span>
            {index + 1} / {total}
          </span>
        </div>
      </div>
    </StepContext.Provider>
  );
}

export default function SlideDeck({ slides, watermark }: { slides: Slide[]; watermark?: string }) {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [overview, setOverview] = useState(false);
  const [full, setFull] = useState(false);
  const [scale, setScale] = useState(0.5);
  const frameRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const total = slides.length;
  const maxStep = (k: number) => slides[k]?.steps ?? 0;

  const go = useCallback(
    (k: number, atEnd = false) => {
      const n = Math.max(0, Math.min(total - 1, k));
      setI(n);
      setStep(atEnd ? maxStep(n) : 0);
      window.history.replaceState(null, "", `#${n + 1}`);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [total],
  );

  const next = useCallback(() => {
    if (step < maxStep(i)) setStep(step + 1);
    else if (i < total - 1) go(i + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, step, total, go]);

  const prev = useCallback(() => {
    if (step > 0) setStep(step - 1);
    else if (i > 0) go(i - 1, true);
  }, [i, step, go]);

  const toggleFull = useCallback(() => {
    const el = shellRef.current;
    if (!full) {
      setFull(true);
      el?.requestFullscreen?.().catch(() => {});
    } else {
      setFull(false);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }
  }, [full]);

  // Deep link: /slides#7 opens slide 7.
  useEffect(() => {
    const n = parseInt(window.location.hash.slice(1), 10);
    if (n >= 1 && n <= total) go(n - 1);
  }, [go, total]);

  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "PageDown" || k === " ") next();
      else if (k === "ArrowLeft" || k === "PageUp") prev();
      else if (k === "Home") go(0);
      else if (k === "End") go(total - 1);
      else if (k === "f" || k === "F") toggleFull();
      else if (k === "o" || k === "O") setOverview((v) => !v);
      else if (k === "Escape") {
        if (overview) setOverview(false);
        else if (full) toggleFull();
        return;
      } else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, total, toggleFull, overview, full]);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / W, height / H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [full]);

  const slide = slides[i];
  const steps = maxStep(i);

  return (
    <div
      ref={shellRef}
      className={full ? "fixed inset-0 z-50 flex flex-col bg-primary" : "flex flex-col"}
    >
      <div
        ref={frameRef}
        className={`relative w-full overflow-hidden ${full ? "flex-1" : "aspect-video rounded-lg border border-secondary/25 shadow-[0_1px_0_rgba(0,0,0,0.04),0_12px_40px_-20px_rgba(18,24,31,0.35)]"}`}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        }}
      >
        <div
          className="absolute left-1/2 top-1/2"
          style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          <div key={i} className="h-full w-full">
            <Canvas slide={slide} step={step} index={i} total={total} watermark={watermark} />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-secondary/10">
          <div
            className="h-full bg-tertiary transition-[width] duration-500"
            style={{ width: `${((i + (steps ? step / (steps + 1) : 0) + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <div
        className={`flex flex-wrap items-center gap-2 py-3 font-mono text-label uppercase ${full ? "justify-center bg-primary px-4 text-on-primary/80" : "text-secondary"}`}
      >
        <button onClick={prev} disabled={i === 0 && step === 0} className="rounded-md border border-secondary/50 px-4 py-2 transition-colors hover:text-tertiary disabled:opacity-30" aria-label="Previous">
          ← Prev
        </button>
        <button onClick={next} disabled={i === total - 1 && step === steps} className="rounded-md bg-tertiary px-4 py-2 text-on-primary transition-opacity hover:opacity-90 disabled:opacity-30" aria-label="Next">
          Next →
        </button>
        <span className="px-2 tabular-nums">
          {i + 1} / {total}
          {steps > 0 && (
            <span className="ml-2 inline-flex gap-1 align-middle">
              {Array.from({ length: steps + 1 }, (_, s) => (
                <span key={s} className={`inline-block h-1.5 w-1.5 rounded-full ${s <= step ? "bg-tertiary" : "bg-current opacity-30"}`} />
              ))}
            </span>
          )}
        </span>
        <span className={`hidden flex-1 truncate normal-case tracking-normal md:block ${full ? "text-center" : ""}`}>{slide.title}</span>
        <button onClick={() => setOverview(true)} className="rounded-md border border-secondary/50 px-3 py-2 transition-colors hover:text-tertiary">
          All slides
        </button>
        <button onClick={toggleFull} className="rounded-md border border-secondary/50 px-3 py-2 transition-colors hover:text-tertiary">
          {full ? "Exit" : "Fullscreen"}
        </button>
      </div>

      {overview && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-primary/95 p-4 backdrop-blur-sm sm:p-8" onClick={() => setOverview(false)}>
          <div className="mx-auto flex max-w-6xl items-center justify-between pb-4 font-mono text-label uppercase text-on-primary/80">
            <span>All slides · click to jump</span>
            <button className="rounded-md border border-secondary/50 px-3 py-2 hover:text-white">Close (Esc)</button>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {slides.map((s, k) => (
              <button
                key={k}
                onClick={(e) => {
                  e.stopPropagation();
                  go(k);
                  setOverview(false);
                }}
                className={`group text-left ${k === i ? "ring-2 ring-tertiary ring-offset-2 ring-offset-primary" : ""} rounded-md`}
              >
                <Thumb slide={s} index={k} total={total} watermark={watermark} />
                <p className="mt-1.5 truncate font-mono text-[0.68rem] uppercase text-on-primary/70 group-hover:text-white">
                  {k + 1}. {s.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Thumb({ slide, index, total, watermark }: { slide: Slide; index: number; total: number; watermark?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.2);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="pointer-events-none relative aspect-video w-full overflow-hidden rounded-md bg-white">
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${s})` }}>
        <Canvas slide={slide} step={99} index={index} total={total} watermark={watermark} />
      </div>
    </div>
  );
}

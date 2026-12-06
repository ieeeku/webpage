"use client";

import { useState, ReactNode } from "react";
import SlideDeck, { In, Step, useStep, type Slide } from "./SlideDeck";

export default function QuantumDeck() {
  return <SlideDeck slides={quantumSlides} watermark="© Max Hays, MIT" />;
}

const P = "/events/2026/quantum/slides/";
const UP = "#D63AF0";
const DOWN = "#7A2FF2";
const SC = "#0E9AA7";

/* ---------- shared building blocks ---------- */

function Title({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <In>
      <h2 className="text-[44px] font-medium leading-[1.1] tracking-[-0.02em] text-primary">{children}</h2>
      {sub && <p className="mt-2 text-[28px] font-medium text-tertiary">{sub}</p>}
    </In>
  );
}

function Img({ src, alt, credit, className = "", fit = "cover" }: { src: string; alt: string; credit?: string; className?: string; fit?: "cover" | "contain" }) {
  return (
    <figure className={`relative overflow-hidden rounded-xl bg-surface ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={P + src} alt={alt} className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`} />
      {credit && (
        <figcaption className="absolute bottom-1.5 right-1.5 rounded bg-black/55 px-1.5 py-0.5 text-[12px] text-white">{credit}</figcaption>
      )}
    </figure>
  );
}

/** An electron spin drawn as a shaded sphere with its spin arrow. */
function Spin({ state, size = 80 }: { state: "up" | "down" | "both"; size?: number }) {
  const fill = state === "up" ? "url(#spin-up)" : state === "down" ? "url(#spin-down)" : "url(#spin-both)";
  return (
    <svg viewBox="0 0 100 130" width={size} height={size * 1.3} aria-label={`spin ${state}`} role="img">
      <defs>
        <radialGradient id="spin-up" cx="35%" cy="35%" r="70%">
          <stop offset="0" stopColor="#FBD3FF" />
          <stop offset="0.45" stopColor={UP} />
          <stop offset="1" stopColor="#8E1AA6" />
        </radialGradient>
        <radialGradient id="spin-down" cx="35%" cy="35%" r="70%">
          <stop offset="0" stopColor="#DCCBFF" />
          <stop offset="0.45" stopColor={DOWN} />
          <stop offset="1" stopColor="#3F1592" />
        </radialGradient>
        <linearGradient id="spin-both" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.48" stopColor={UP} />
          <stop offset="0.52" stopColor={DOWN} />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="65" rx="44" ry="11" fill="none" stroke="#12181F" strokeWidth="2.5" strokeDasharray="0 0" />
      <circle cx="50" cy="65" r="30" fill={fill} />
      <path d="M50 65 m-44 0 a44 11 0 0 0 88 0" fill="none" stroke="#12181F" strokeWidth="2.5" />
      {(state === "up" || state === "both") && <path d="M50 66 V12 M41 24 L50 10 L59 24" fill="none" stroke="#12181F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      {(state === "down" || state === "both") && <path d="M50 64 V118 M41 106 L50 120 L59 106" fill="none" stroke="#12181F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

function Photon({ size = 44, color = DOWN }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      <path d="M4 24 c3 -10 6 -10 8 0 s5 10 8 0 s5 -10 8 0 s5 10 8 0" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M38 17 L45 24 L38 31" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bullets({ items, className = "", start = 0 }: { items: ReactNode[]; className?: string; start?: number }) {
  return (
    <ul className={`space-y-3 text-[24px] leading-snug text-primary ${className}`}>
      {items.map((it, k) => (
        <In key={k} d={start + k}>
          <li className="flex gap-3">
            <span className="mt-[13px] h-2 w-2 shrink-0 rounded-full bg-tertiary" />
            <span>{it}</span>
          </li>
        </In>
      ))}
    </ul>
  );
}

function Cite({ children }: { children: ReactNode }) {
  return <p className="absolute bottom-10 left-16 text-[14px] text-secondary">{children}</p>;
}

function Monitor({ quantum }: { quantum: boolean }) {
  return (
    <svg viewBox="0 0 200 170" width={170} aria-hidden>
      <rect x="10" y="10" width="180" height="118" rx="12" fill="white" stroke="#12181F" strokeWidth="6" />
      <circle cx="76" cy="58" r="7" fill="#12181F" />
      <circle cx="124" cy="58" r="7" fill="#12181F" />
      <path d={quantum ? "M66 84 Q100 120 134 84" : "M70 88 Q100 108 130 88"} fill="none" stroke="#12181F" strokeWidth="6" strokeLinecap="round" className="transition-all duration-500" />
      <rect x="86" y="128" width="28" height="20" fill="#12181F" />
      <rect x="56" y="148" width="88" height="10" rx="5" fill="#12181F" />
    </svg>
  );
}

/* ---------- interactive pieces ---------- */

function MeasureDemo() {
  const [result, setResult] = useState<"up" | "down" | null>(null);
  const [tally, setTally] = useState({ up: 0, down: 0 });
  const measure = () => {
    const r = Math.random() < 0.5 ? "up" : "down";
    setResult(r);
    setTally((t) => ({ ...t, [r]: t[r] + 1 }));
  };
  return (
    <div className="flex items-center gap-6 rounded-xl border border-secondary/25 bg-surface px-6 py-4">
      <div key={result ?? "both"} className="deck-in">
        <Spin state={result ?? "both"} size={64} />
      </div>
      <div className="flex-1">
        <p className="text-[20px] text-primary">
          {result ? (
            <>
              Measured: <b style={{ color: result === "up" ? UP : DOWN }}>spin {result}</b>
            </>
          ) : (
            "In superposition, until you look…"
          )}
        </p>
        <p className="mt-1 font-mono text-[15px] text-secondary">
          up {tally.up} · down {tally.down}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <button onClick={result ? () => setResult(null) : measure} className="rounded-md bg-tertiary px-4 py-2 font-mono text-[15px] uppercase text-white hover:opacity-90">
          {result ? "Prepare again" : "Measure"}
        </button>
      </div>
    </div>
  );
}

function QubitCounter() {
  const [n, setN] = useState(3);
  const exp = Math.floor(n * Math.log10(2));
  const exact = n <= 50 ? (BigInt(1) << BigInt(n)).toLocaleString("en-US") : null;
  const beyond = n >= 266;
  return (
    <div className="flex items-center gap-6 rounded-xl border border-secondary/25 bg-surface px-6 py-3">
      <label className="w-[210px] font-mono text-[16px] uppercase text-secondary">
        Try it: {n} qubit{n > 1 ? "s" : ""}
        <input type="range" min={1} max={300} value={n} onChange={(e) => setN(+e.target.value)} className="mt-1 w-full accent-[#00629B]" aria-label="Number of qubits" />
      </label>
      <p className="flex-1 text-[20px] text-primary">
        2<sup>{n}</sup> = <b className="font-mono">{exact ?? <>≈ 10<sup>{exp}</sup></>}</b> states
      </p>
      <p className={`w-[300px] text-[16px] ${beyond ? "font-medium text-red-600" : "text-secondary"}`}>
        {beyond ? "More than the ~10⁸⁰ atoms in the observable universe!" : "Atoms in the observable universe: ~10⁸⁰"}
      </p>
    </div>
  );
}

function RepetitionPlayground() {
  const [logical, setLogical] = useState<0 | 1>(0);
  const [bits, setBits] = useState<number[]>([0, 0, 0]);
  const encode = (v: 0 | 1) => {
    setLogical(v);
    setBits([v, v, v]);
  };
  const ones = bits.reduce((a, b) => a + b, 0);
  const vote = ones >= 2 ? 1 : 0;
  const flips = bits.filter((b) => b !== logical).length;
  return (
    <div className="rounded-xl border border-secondary/25 bg-surface p-5">
      <p className="font-mono text-[15px] uppercase text-tertiary">Try it yourself · click a qubit to flip it</p>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[18px] text-secondary">Encode</span>
        {[0, 1].map((v) => (
          <button key={v} onClick={() => encode(v as 0 | 1)} className={`h-9 w-9 rounded-md border font-mono text-[18px] ${logical === v ? "border-tertiary bg-tertiary text-white" : "border-secondary/40 text-primary"}`}>
            {v}
          </button>
        ))}
        <span className="mx-2 text-[22px] text-secondary">→</span>
        {bits.map((b, k) => (
          <button
            key={k}
            onClick={() => setBits(bits.map((x, j) => (j === k ? 1 - x : x)))}
            className={`h-12 w-12 rounded-full border-2 font-mono text-[22px] font-medium transition-colors ${b !== logical ? "border-red-500 bg-red-50 text-red-600" : "border-secondary/40 bg-white text-primary"}`}
            aria-label={`Qubit ${k + 1}: ${b}`}
          >
            {b}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[19px] text-primary">
        Majority vote → <b className="font-mono">{vote}</b>{" "}
        {flips === 0 ? (
          <span className="text-secondary">· no errors</span>
        ) : vote === logical ? (
          <span className="text-green-700">· {flips} flip corrected ✓</span>
        ) : (
          <span className="text-red-600">· {flips} flips fool the vote ✗ (need a bigger code)</span>
        )}
      </p>
    </div>
  );
}

/* ---------- slide bodies that use step state ---------- */

function BuildingBlocks() {
  const step = useStep();
  const bits = [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0];
  const mode = step >= 3 ? "both" : step >= 2 ? "spin" : "bit";
  return (
    <>
      <Title>The building blocks of computers</Title>
      <div className="mt-8 grid flex-1 grid-cols-2 gap-10">
        <In d={1} className="flex flex-col items-center">
          <p className="text-[30px]">
            {mode === "bit" ? (
              <>
                a bit: <b className="rounded border-2 border-primary px-2 font-mono">0</b> or <b className="rounded border-2 border-primary px-2 font-mono">1</b>
              </>
            ) : (
              <>a qubit: both ↓ and ↑</>
            )}
          </p>
          <div className="relative mt-4">
            <Monitor quantum={step >= 2} />
            <Step n={2} className="absolute -left-36 top-2">
              <span className="rounded-2xl border-2 border-primary bg-white px-4 py-2 text-[20px]">Now I&apos;m quantum!</span>
            </Step>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-x-6 gap-y-1">
            {bits.map((b, k) => (
              <div key={`${mode}-${k}`} className="deck-in flex h-[52px] w-[52px] items-center justify-center" style={{ "--d": k * 0.3 } as React.CSSProperties}>
                {mode === "bit" && <span className="font-mono text-[36px]">{b}</span>}
                {mode === "spin" && <span className="text-[38px] font-bold" style={{ color: b ? DOWN : UP }}>{b ? "↓" : "↑"}</span>}
                {mode === "both" && <Spin state="both" size={36} />}
              </div>
            ))}
          </div>
          <Step n={3}>
            <p className="mt-2 text-[26px] font-medium text-tertiary">superposition</p>
          </Step>
        </In>
        <Step n={1} className="flex flex-col items-center">
          <p className="text-[18px] italic text-secondary">quantum = the way the world works on microscopic scales</p>
          <p className="mt-3 text-[32px] font-medium">qubit = quantum bit</p>
          <p className="mt-2 text-[20px] text-secondary">example: the spin of an electron (a spin qubit)</p>
          <div className="mt-6 flex items-end gap-16">
            <div className="flex flex-col items-center">
              <Spin state="down" size={110} />
              <p className="mt-2 text-[22px]" style={{ color: DOWN }}>spin “down”: ↓</p>
            </div>
            <div className="flex flex-col items-center">
              <Spin state="up" size={110} />
              <p className="mt-2 text-[22px]" style={{ color: UP }}>spin “up”: ↑</p>
            </div>
          </div>
        </Step>
      </div>
      <Cite>Nielsen and Chuang, 2000</Cite>
    </>
  );
}

function ChargeQubit() {
  return (
    <div className="relative flex items-center">
      <div className="flex h-28 w-36 items-start rounded-md p-2 text-[15px] text-white" style={{ background: SC }}>superconductor</div>
      <div className="relative h-2 w-40" style={{ background: SC }}>
        <span className="absolute left-1/2 top-4 -translate-x-1/2 text-[15px] font-medium">wire</span>
      </div>
      <div className="flex h-28 w-36 items-start rounded-md p-2 text-[15px] text-white" style={{ background: SC }}>superconductor</div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 -ml-6 -mt-6 grid grid-cols-3 gap-1" style={{ animation: "deck-osc 2.4s ease-in-out infinite", "--amp": "150px" } as React.CSSProperties}>
        {Array.from({ length: 5 }, (_, k) => (
          <span key={k} className="h-4 w-4 rounded-full border border-orange-800/40 bg-orange-400" />
        ))}
      </div>
    </div>
  );
}

function FluxQubit({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 200 200" width={150} height={150} aria-hidden>
      <circle cx="100" cy="100" r="74" fill="none" stroke={SC} strokeWidth="30" />
      <g style={{ transformOrigin: "100px 100px", animation: `deck-spin 7s linear infinite ${dir < 0 ? "reverse" : ""}` }}>
        {Array.from({ length: 10 }, (_, k) => {
          const a = (k / 10) * Math.PI * 2;
          return <circle key={k} cx={100 + 74 * Math.cos(a)} cy={100 + 74 * Math.sin(a)} r="7" fill="#FB923C" stroke="#9A3412" strokeOpacity="0.4" />;
        })}
      </g>
      <path d="M100 52 A48 48 0 1 1 56 80" fill="none" stroke={UP} strokeWidth="5" strokeLinecap="round" />
      <path d="M48 70 L56 82 L68 74" fill="none" stroke={UP} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HardwareGrid({ highlight }: { highlight: boolean }) {
  const card = (label: string, src: string, credit: string, d: number) => (
    <In d={d} className="flex flex-col">
      <p className="mb-2 text-center text-[20px] text-secondary">{label}</p>
      <Img src={src} alt={label} credit={credit} className="h-[190px] border border-secondary/20" />
    </In>
  );
  return (
    <div className="mt-6 grid flex-1 grid-cols-3 gap-x-8 gap-y-4">
      {card("cold atoms", "hw-cold-atoms.jpg", "Dai et al., 2017", 1)}
      {card("NV centers", "hw-nv-centers.jpg", "Saito et al., 2012", 2)}
      {card("trapped ions", "hw-trapped-ions.jpg", "IonQ, 2018", 3)}
      {card("semiconductor quantum dot", "hw-quantum-dot.jpg", "Xin et al., 2018", 4)}
      <In d={5} className={`col-span-2 flex items-center gap-6 rounded-xl p-3 ${highlight ? "border-2 border-tertiary bg-tertiary/5" : ""}`}>
        <div className="w-[260px]">
          {!highlight && <p className="mb-2 text-center text-[20px] text-secondary">superconducting</p>}
          <Img src="hw-superconducting.jpg" alt="superconducting circuit" credit="Gambetta et al., 2017" className="h-[190px]" />
        </div>
        {highlight && (
          <p className="text-[30px] font-medium leading-tight text-tertiary">
            This talk:
            <br />
            superconducting circuits
          </p>
        )}
      </In>
    </div>
  );
}

function PhotonRow({ bits, size = 36 }: { bits: number[]; size?: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {bits.map((b, k) => (
        <div key={k} className="flex flex-col items-center" style={{ width: size }}>
          <div style={{ height: size, opacity: b ? 1 : 0.12 }}>
            <Photon size={size} />
          </div>
          <span className="font-mono text-[18px] font-semibold">{b}</span>
        </div>
      ))}
    </div>
  );
}

function StickFigure({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center">
      <p className="text-[20px] font-semibold">{label}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={P + "stick-figure.png"} alt={label} className="h-[96px]" />
    </div>
  );
}

function QkdSide() {
  const step = useStep();
  const spying = step >= 2;
  return (
    <Step n={1} className="flex h-full flex-col">
      <p className="text-[34px] font-medium leading-tight">But they will provide unbreakable encryption.</p>
      <div className="mt-4 flex flex-1 gap-4">
        <div className="flex w-[220px] flex-col justify-between pb-6 pt-4 text-[21px]">
          <p>Alice and Bob transmit information using photons.</p>
          <Step n={2}>
            <p>If the spy looks, he disturbs the photons. <b>A&amp;B can tell!</b></p>
          </Step>
        </div>
        <Step n={2} className="flex w-[130px] flex-col items-center justify-center">
          <p className="text-[20px] font-semibold">Spy</p>
          <div className="flex items-center">
            <Img src="spy.jpg" alt="Spy with a telescope" className="h-[120px] w-[96px]" fit="contain" />
            <span className="w-8 border-t-[3px] border-dashed border-primary" />
          </div>
        </Step>
        <div className="flex w-[130px] flex-col items-center justify-between">
          <StickFigure label="Alice" />
          <div className="relative h-[150px] w-[44px]">
            <div className="absolute left-0 top-0" style={{ animation: spying ? "deck-jitter .25s linear infinite" : "deck-fall 2.6s linear infinite" }}>
              <div className="rotate-90">
                <Photon size={44} color={spying ? "#DC2626" : DOWN} />
              </div>
            </div>
          </div>
          <StickFigure label="Bob" />
        </div>
      </div>
    </Step>
  );
}

function RepetitionSteps() {
  const step = useStep();
  const row = (v: number) => {
    const flipped = step === 1;
    const bits = [v, flipped ? 1 - v : v, v];
    return (
      <div className="flex items-center gap-5 text-[34px]">
        <span className="font-mono font-semibold" style={{ color: v ? DOWN : UP }}>{v}</span>
        <span className="text-secondary">→</span>
        {bits.map((b, k) => (
          <span key={`${k}-${step}`} className={`deck-in flex h-14 w-14 items-center justify-center rounded-full border-2 font-mono font-semibold ${k === 1 && flipped ? "border-red-500 text-red-600" : "border-secondary/40"}`}>
            {b}
          </span>
        ))}
        {step >= 2 && <span className="deck-in text-[20px] text-green-700">majority vote ✓</span>}
      </div>
    );
  };
  return (
    <div className="flex flex-col gap-4">
      {row(0)}
      {row(1)}
      <p className="h-8 text-[20px] text-secondary">
        {step === 0 && "Encode each logical value into three physical qubits."}
        {step === 1 && <span className="text-red-600">A bit flip hits the middle qubit…</span>}
        {step >= 2 && <span className="text-green-700">…two out of three still agree, so we recover the right value.</span>}
      </p>
    </div>
  );
}

/* ---------- the deck ---------- */

const APPENDIX = "Appendix · Quantum Computing · Max Hays, MIT";

export const quantumSlides: Slide[] = [
  {
    title: "Welcome: how to use this preview",
    section: "IEEE KU Student Branch · Guest lecture preview",
    content: (
      <div className="flex h-full flex-col">
        <In>
          <p className="font-mono text-[18px] uppercase tracking-[0.06em] text-tertiary"># Beyond Classical Computing · The Quantum World</p>
        </In>
        <In d={1}>
          <h1 className="mt-4 text-[64px] font-medium leading-[1.02] tracking-[-0.03em]">Preview the talk before you join.</h1>
          <p className="mt-3 text-[26px] text-secondary">Slides by Max Hays, Research Scientist at MIT (RLE · EQuS Group), rebuilt for the web.</p>
        </In>
        <div className="mt-10 grid flex-1 grid-cols-[1fr_1.15fr] gap-10">
          <In d={2} className="space-y-4 text-[22px]">
            <p className="font-mono text-[16px] uppercase text-secondary">How to navigate</p>
            {[
              ["→ / Space", "next step or slide"],
              ["←", "go back"],
              ["Swipe", "on phones and tablets"],
              ["O", "see all slides"],
              ["F", "fullscreen"],
            ].map(([k, v]) => (
              <p key={k}>
                <kbd className="mr-3 inline-block min-w-[120px] rounded-md border border-secondary/40 bg-surface px-3 py-1 text-center font-mono text-[18px]">{k}</kbd>
                {v}
              </p>
            ))}
          </In>
          <In d={3}>
            <figure className="rounded-xl border-l-4 border-tertiary bg-surface p-7">
              <p className="font-mono text-[15px] uppercase text-tertiary">A note from the speaker</p>
              <blockquote className="mt-3 text-[25px] leading-snug">
                “People should feel free to interrupt me. I much prefer a conversation to just lecturing.”
              </blockquote>
              <figcaption className="mt-3 font-mono text-[16px] uppercase text-secondary">— Max Hays</figcaption>
            </figure>
            <p className="mt-5 text-[21px] text-secondary">Jot down anything that puzzles you as you go, and bring it to the live session.</p>
          </In>
        </div>
      </div>
    ),
  },
  {
    title: "Quantum Computing: An Introduction for Everyone",
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <In>
          <h1 className="text-[84px] font-medium tracking-[-0.03em]">
            <span className="relative inline-block px-4">
              Quantum
              <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                <rect x="0" y="0" width="100" height="100" fill="none" stroke={DOWN} strokeWidth="4" vectorEffect="non-scaling-stroke" pathLength={1} style={{ strokeDasharray: 1, animation: "deck-draw 1.4s .5s ease-out both", "--len": 1 } as React.CSSProperties} />
              </svg>
            </span>{" "}
            Computing
          </h1>
        </In>
        <In d={3}>
          <p className="mt-4 text-[38px] italic text-secondary">An Introduction for Everyone</p>
        </In>
        <In d={5}>
          <p className="mt-14 font-mono text-[18px] uppercase tracking-[0.06em] text-tertiary">Max Hays · Research Laboratory of Electronics · MIT</p>
        </In>
      </div>
    ),
  },
  {
    title: "What is a quantum computer?",
    section: "Basics",
    steps: 2,
    content: (
      <>
        <Title>What is a quantum computer?</Title>
        <div className="mt-8 grid flex-1 grid-cols-[1fr_1fr] gap-12">
          <div className="flex flex-col justify-center gap-8 text-[28px] leading-snug">
            <In d={1}>
              <p className="text-tertiary">A new type of computer that uses the rules of quantum mechanics</p>
            </In>
            <Step n={1}>
              <p className="text-tertiary">Capable of solving certain problems classical computers can&apos;t handle</p>
            </Step>
            <Step n={2}>
              <p className="text-red-600">But as of now, humanity only has very small (not very useful) quantum computers.</p>
              <p className="mt-3 text-green-700">With a lot of hard work, we can make them bigger and better.</p>
            </Step>
          </div>
          <In d={2} className="flex flex-col justify-center">
            <p className="mb-3 text-center text-[22px] text-secondary">A superconducting quantum computer</p>
            <Img src="ibm-system.jpg" alt="IBM superconducting quantum computer" credit="Image credit: IBM" className="aspect-[767/511]" />
          </In>
        </div>
      </>
    ),
  },
  {
    title: "Why do we care?",
    section: "Basics",
    content: (
      <>
        <Title>Why do we care?</Title>
        <div className="mt-8 grid grid-cols-3 gap-8">
          {[
            ["Chemistry & Materials", "use-chemistry.jpg", ["Drug discovery", "New materials"]],
            ["Optimization", "use-optimization.jpg", ["Logistics", "Finance", "Artificial intelligence"]],
            ["Cryptography", "use-cryptography.jpg", ["Factoring", "Breaks current encryption", "New unbreakable encryption"]],
          ].map(([h, src, items], k) => (
            <In key={h as string} d={k + 1}>
              <p className="mb-3 text-[28px] font-medium">{h}</p>
              <Img src={src as string} alt={h as string} className="aspect-[379/278]" />
              <ul className="mt-4 space-y-1.5 text-[22px]">
                {(items as string[]).map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-tertiary">•</span>
                    {t}
                  </li>
                ))}
              </ul>
            </In>
          ))}
        </div>
      </>
    ),
  },
  {
    title: "History of quantum computing",
    section: "Basics",
    content: (
      <>
        <Title>History of quantum computing</Title>
        <div className="relative mt-6 h-[500px] w-[1152px]">
          {/* axis: x(year) = (year - 1978) / 48 * 1152 */}
          <div className="absolute left-0 right-0 top-[245px] h-1 origin-left bg-tertiary" style={{ animation: "deck-grow .9s ease-out both" }} />
          <div className="absolute right-[-6px] top-[238px] h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-tertiary" />
          {[1980, 1990, 2000, 2010, 2020].map((y) => (
            <div key={y} className="absolute top-[238px]" style={{ left: ((y - 1978) / 48) * 1152 }}>
              <div className="mx-auto h-[18px] w-[3px] -translate-x-1/2 bg-tertiary" />
              <p className="mt-1 -translate-x-1/2 font-mono text-[20px] font-semibold">{y}</p>
            </div>
          ))}
          {[
            { x: 72, from: 190, to: 245 },
            { x: 384, from: 245, to: 300 },
            { x: 672, from: 245, to: 300 },
            { x: 912, from: 190, to: 245 },
          ].map((c, k) => (
            <In key={k} d={k + 2}>
              <div className="absolute w-[3px] bg-primary" style={{ left: c.x - 1, top: c.from, height: c.to - c.from }} />
              <div className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" style={{ left: c.x, top: 247 }} />
            </In>
          ))}
          <In d={2} className="absolute left-0 top-0 flex h-[190px] w-[620px] gap-4 rounded-xl border-2 border-tertiary/40 bg-white p-4">
            <p className="w-[150px] text-[22px] font-semibold leading-tight text-tertiary">Simulating physics with quantum machines</p>
            <div className="flex w-[100px] flex-col items-center">
              <p className="text-[15px] font-semibold">Richard Feynman</p>
              <Img src="feynman.jpg" alt="Richard Feynman" className="mt-1 h-[110px] w-[100px]" />
            </div>
            <p className="flex-1 text-[15.5px] italic leading-snug text-primary">“Nature isn&apos;t classical, dammit, and if you want to make a simulation of nature, you&apos;d better make it quantum mechanical, and by golly it&apos;s a wonderful problem, because it doesn&apos;t look so easy.”</p>
          </In>
          <In d={3} className="absolute left-[200px] top-[300px] flex h-[190px] w-[380px] items-center gap-4 rounded-xl border-2 border-tertiary/40 bg-white p-4">
            <p className="w-[160px] text-[22px] font-semibold leading-tight text-tertiary">First useful algorithm developed (encryption)</p>
            <div className="flex flex-col items-center">
              <p className="text-[15px] font-semibold">Peter Shor (MIT)</p>
              <Img src="shor.jpg" alt="Peter Shor" className="mt-1 h-[120px] w-[150px]" />
            </div>
          </In>
          <In d={4} className="absolute left-[610px] top-[300px] flex h-[190px] w-[480px] items-center gap-4 rounded-xl border-2 border-tertiary/40 bg-white p-4">
            <p className="w-[150px] text-[22px] font-semibold leading-tight text-tertiary">Demos of building blocks by academic labs</p>
            <Img src="spin-demo.jpg" alt="Early qubit demonstration" className="h-[130px] flex-1" />
          </In>
          <In d={5} className="absolute left-[740px] top-0 flex h-[190px] w-[412px] items-center gap-4 rounded-xl border-2 border-tertiary/40 bg-white p-4">
            <p className="w-[140px] text-[22px] font-semibold leading-tight text-tertiary">Larger systems developed by tech companies</p>
            <Img src="google-chip.jpg" alt="Google quantum processor" credit="Google Quantum AI, 2024" className="h-[150px] flex-1" />
          </In>
        </div>
      </>
    ),
  },
  {
    title: "The building blocks of computers",
    section: "Basics",
    steps: 3,
    content: <BuildingBlocks />,
  },
  {
    title: "Overview of superconducting circuit qubits",
    section: "Superconducting qubits",
    content: (
      <>
        <Title>Overview of superconducting circuit qubits</Title>
        <div className="mt-6 grid grid-cols-[auto_1fr_380px] items-center gap-8">
          <In d={1} className="flex flex-col items-center">
            <div className="flex h-[70px] w-[170px] items-center justify-center bg-surface text-[18px] shadow-[8px_-8px_0_0_#d7dde3]" style={{ transform: "skewX(-12deg)" }}>
              <span style={{ transform: "skewX(12deg)" }}>silicon substrate</span>
            </div>
            <p className="mt-4 text-[18px] text-secondary">~5×5×0.5 mm</p>
          </In>
          <In d={2}>
            <Img src="sc-chip.jpg" alt="Superconducting qubit chip under a microscope" className="aspect-[762/383] border border-secondary/20" />
          </In>
          <In d={3} className="space-y-4 text-center text-[21px]">
            <p>In a normal circuit, electrons carry current, but can move independently.</p>
            <p className="font-semibold">In a superconducting circuit, all electrons flow as one.</p>
          </In>
        </div>
        <div className="mt-8 grid flex-1 grid-cols-2 gap-10">
          <In d={4} className="flex flex-col items-center">
            <p className="text-[28px] font-semibold">“Charge” qubits</p>
            <p className="mt-2 text-[19px]" style={{ color: UP }}><b>0 state:</b> electrons oscillate with <b>less</b> energy</p>
            <p className="text-[19px]" style={{ color: DOWN }}><b>1 state:</b> electrons oscillate with <b>more</b> energy</p>
            <div className="mt-6">
              <ChargeQubit />
            </div>
          </In>
          <In d={5} className="flex flex-col items-center">
            <p className="text-[28px] font-semibold">“Flux” qubits</p>
            <p className="mt-2 text-[19px]" style={{ color: UP }}><b>0 state:</b> electrons flow <b>counter-clockwise</b></p>
            <p className="text-[19px]" style={{ color: DOWN }}><b>1 state:</b> electrons flow <b>clockwise</b></p>
            <div className="mt-3">
              <FluxQubit dir={-1} />
            </div>
          </In>
        </div>
      </>
    ),
  },
  {
    title: "Transmon and fluxonium",
    section: "Superconducting qubits",
    content: (
      <>
        <Title sub="Two leading superconducting qubits">Transmon and fluxonium</Title>
        <div className="mt-8 grid flex-1 grid-cols-2 gap-14">
          <In d={1} className="flex flex-col gap-5">
            <Img src="surface-code-google.jpg" alt="Google surface-code device" credit="Google Quantum A.I. (2022)" className="h-[250px] w-full border border-secondary/20" />
            <div>
              <p className="text-[22px] text-secondary">a “charge” qubit</p>
              <p className="mt-1 text-[26px]">
                The <b>transmon</b> was used for:
              </p>
              <Bullets className="mt-3 !text-[21px]" start={2} items={["the first demo of “quantum supremacy”", "the first demo of scalable error correction"]} />
            </div>
          </In>
          <In d={2} className="flex flex-col gap-5">
            <Img src="fluxonium.png" alt="Fluxonium qubit device" className="h-[250px] w-full border border-secondary/20" />
            <div>
              <p className="text-[22px] text-secondary">a “flux” qubit</p>
              <p className="mt-1 text-[26px]">
                <b>Fluxonium</b> holds the record for:
              </p>
              <Bullets className="mt-3 !text-[21px]" start={3} items={["Longest bit/phase-flip times (Somoroff et al. 2023)", "Highest gate fidelities"]} />
              <p className="mt-4 text-[16px] text-secondary">Ding, MH et al., PRX 2023 · Zhang et al., PRX 2024</p>
            </div>
          </In>
        </div>
      </>
    ),
  },
  {
    title: "Superconducting quantum computers",
    section: "Superconducting qubits",
    content: (
      <>
        <Title>Superconducting quantum computers</Title>
        <div className="mt-4 grid flex-1 grid-cols-[400px_1fr] items-center gap-12">
          <In d={1} className="flex flex-col items-center">
            <div className="flex w-full items-center gap-2 text-[18px] text-secondary">
              <span className="h-px flex-1 bg-secondary" />2 feet<span className="h-px flex-1 bg-secondary" />
            </div>
            <Img src="fridge.jpg" alt="Dilution refrigerator" className="mt-2 h-[470px] w-[352px]" />
          </In>
          <div>
            <In d={2}>
              <p className="text-[30px] font-medium">
                Dilution refrigerators: <span className="text-tertiary">100× colder than outer space</span>
              </p>
            </In>
            <Bullets className="mt-6" start={3} items={["Get colder as you go down the “icicle”", "Quantum computer sits at the bottom, coldest part", "Tubes for cooling", "Wires for controlling computer"]} />
          </div>
        </div>
      </>
    ),
  },
  {
    title: "The weirdness of superposition",
    section: "Quantum weirdness",
    steps: 1,
    content: (
      <>
        <Title>The weirdness of superposition</Title>
        <div className="mt-6 grid flex-1 grid-cols-2 gap-12">
          <In d={1} className="flex flex-col items-center">
            <p className="text-[30px] font-medium">qubit = quantum bit</p>
            <p className="text-[20px] text-secondary">example: the spin of an electron (a spin qubit)</p>
            <div className="mt-5 flex items-center gap-6">
              <div className="flex flex-col items-center">
                <Spin state="down" size={90} />
                <p className="text-[19px]" style={{ color: DOWN }}>spin “down”: ↓</p>
              </div>
              <span className="text-[48px] font-light">+</span>
              <div className="flex flex-col items-center">
                <Spin state="up" size={90} />
                <p className="text-[19px]" style={{ color: UP }}>spin “up”: ↑</p>
              </div>
            </div>
            <p className="mt-5 text-center text-[24px] leading-snug">
              <b>It can be both at the same time!</b>
              <br />
              But when we measure it, we always find it in one or the other.
            </p>
          </In>
          <div className="flex flex-col gap-5">
            <Step n={1}>
              <p className="mb-2 text-center text-[26px] font-medium">Schrödinger&apos;s cat</p>
              <Img src="schrodinger-cat.jpg" alt="Schrödinger's cat cartoon" className="mx-auto aspect-[1166/658] w-[440px] border border-secondary/20" />
            </Step>
            <In d={3}>
              <MeasureDemo />
            </In>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Why do we want a quantum computer?",
    section: "Why it's hard",
    steps: 1,
    content: (
      <>
        <Title>Why do we want a quantum computer?</Title>
        <div className="relative mt-6 grid flex-1 grid-cols-[1.15fr_1fr] gap-16">
          <In d={1}>
            <p className="mb-4 text-center text-[24px]">A quantum computer could help us with many things…</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["chemistry", "app-chemistry.jpg"],
                ["machine learning", "app-ml.jpg"],
                ["cryptography", "app-cryptography.jpg"],
                ["optimization", "app-optimization.jpg"],
              ].map(([l, s]) => (
                <div key={l} className="relative">
                  <Img src={s} alt={l} className="h-[170px] border border-secondary/20" />
                  <span className="absolute left-2 top-2 rounded bg-white/85 px-2 py-0.5 text-[17px]">{l}</span>
                </div>
              ))}
            </div>
          </In>
          <In d={2}>
            <p className="mb-4 text-center text-[24px]">But current error rates are far too high.</p>
            <Img src="surface-code-google.jpg" alt="Error-corrected qubit grid" credit="Google Quantum A.I. (2022)" className="mx-auto h-[356px] w-[356px] border border-secondary/20" />
          </In>
          <Step n={1} className="absolute left-1/2 top-[48%] -translate-x-1/2">
            <p className="rounded-full border-2 border-tertiary bg-white px-6 py-3 text-[24px] font-semibold text-tertiary shadow-lg">We need new hardware to bridge this gap.</p>
          </Step>
        </div>
      </>
    ),
  },
  {
    title: "Hardware for quantum computers",
    section: "Why it's hard",
    content: (
      <>
        <Title>Hardware for quantum computers</Title>
        <HardwareGrid highlight />
      </>
    ),
  },
  {
    title: "Two types of errors",
    section: "Why it's hard",
    content: (
      <>
        <Title>Two types of errors</Title>
        <div className="mt-6 grid grid-cols-2 gap-14">
          <In d={1} className="flex flex-col items-center text-center">
            <p className="text-[32px] font-semibold">Bit flips</p>
            <p className="mt-2 text-[20px] leading-snug">
              A “bit flip” is when one qubit state randomly changes to the other.
              <br />
              Can also happen in classical computers.
            </p>
            <div className="mt-8 flex items-center gap-8">
              <Spin state="up" size={120} />
              <span className="text-[44px] text-red-600">⇄</span>
              <div style={{ animation: "deck-flip 4s ease-in-out infinite" }}>
                <Spin state="down" size={120} />
              </div>
            </div>
          </In>
          <In d={2} className="flex flex-col items-center text-center">
            <p className="text-[32px] font-semibold">Phase flips</p>
            <p className="mt-2 text-[20px] leading-snug">
              A “phase flip” occurs when a <b>superposition state</b> is destroyed. There is no analogue in classical computers.
            </p>
            <div className="relative mt-8 flex items-center gap-6 px-4">
              <Spin state="up" size={120} />
              <span className="text-[44px]">+</span>
              <Spin state="down" size={120} />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                {["M5 10 L95 90", "M95 10 L5 90"].map((d, k) => (
                  <path key={d} d={d} stroke="#DC2626" strokeWidth="4" vectorEffect="non-scaling-stroke" pathLength={1} style={{ strokeDasharray: 1, animation: `deck-draw .5s ${1.2 + k * 0.3}s ease-out both`, "--len": 1 } as React.CSSProperties} />
                ))}
              </svg>
            </div>
          </In>
        </div>
        <In d={4} className="mt-auto pb-6 text-center">
          <p className="text-[24px]">A good qubit must have both infrequent bit flips and phase flips.</p>
          <p className="mt-4 text-[24px] font-semibold text-tertiary">My research goal: build superconducting qubits with reduced rates of bit and phase flips.</p>
        </In>
      </>
    ),
  },
  {
    title: "Outline: how can we make better qubits?",
    section: "Outline",
    steps: 1,
    content: <Outline />,
  },
  {
    title: "Let's hear from Doctor Quantum",
    section: "Photons",
    content: (
      <>
        <Title>Let&apos;s hear from Doctor Quantum</Title>
        <In d={1} className="relative mt-5 flex-1">
          <Img src="doctor-quantum.jpg" alt="Doctor Quantum cartoon" className="h-[480px] w-full" />
          <p className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-4 py-2 text-[20px]">
            🎬 A short clip on the double-slit experiment plays during the live talk.
          </p>
        </In>
      </>
    ),
  },
  {
    title: "Quantum computing with photons",
    section: "Photons",
    steps: 1,
    content: (
      <>
        <Title>Quantum computing with photons</Title>
        <div className="relative mt-2 flex-1">
          <In d={1} className="absolute left-[150px] top-[50px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P + "photonic-chip.jpg"} alt="Photonic quantum chip with control lines, optical processing and single-photon detectors" className="w-[680px]" />
          </In>
          <In d={2} className="absolute bottom-[10px] left-0">
            <p className="text-[26px] font-semibold">Computer Input</p>
            <p className="text-[18px] text-secondary">Input a binary number · 1 = photon, 0 = no photon</p>
            <div className="mt-2">
              <PhotonRow bits={[0, 1, 1, 0, 1, 0]} />
            </div>
          </In>
          <Step n={1} className="absolute right-0 top-0 text-right">
            <p className="text-[26px] font-semibold">Computer Output</p>
            <p className="w-[300px] text-[18px] text-secondary">Detect photons on the other side. The sequence has been modified by the quantum operations.</p>
            <div className="mt-2 flex justify-end">
              <PhotonRow bits={[1, 0, 0, 0, 1, 1]} />
            </div>
          </Step>
        </div>
      </>
    ),
  },
  {
    title: "A photonic quantum chip",
    section: "Photons",
    content: (
      <In className="-mx-16 -mt-11 flex-1">
        <Img src="photonic-render.jpg" alt="Rendered photonic quantum chip" className="h-[672px] w-[1280px] !rounded-none" />
      </In>
    ),
  },
  {
    title: "Why does all this weirdness make quantum computers useful?",
    section: "Why it matters",
    steps: 1,
    content: (
      <>
        <Title>Why does all this weirdness make quantum computers useful?</Title>
        <div className="mt-6 flex items-center justify-center gap-6">
          {["Qubit 1", "Qubit 2", "Qubit 3", "…", "Qubit 300"].map((q, k) =>
            q === "…" ? (
              <In key={k} d={k + 1} className="text-[40px] text-secondary">…</In>
            ) : (
              <In key={k} d={k + 1} className="flex w-[150px] flex-col items-center rounded-xl border-2 border-primary/70 py-2">
                <p className="text-[20px] font-semibold">{q}</p>
                <Spin state="up" size={44} />
                <p className="text-[17px]">and/or</p>
                <Spin state="down" size={44} />
              </In>
            ),
          )}
        </div>
        <In d={6} className="mt-3 text-center font-mono text-[34px]">
          2 × 2 × 2 × … × 2 = <b className="text-tertiary">2³⁰⁰</b>
        </In>
        <Step n={1} className="mt-3 text-center text-[22px] leading-snug">
          To simulate these qubits on a normal computer, you would need more normal bits than atoms in the known universe! <b>Completely impossible.</b>
        </Step>
        <In d={7} className="mt-4">
          <QubitCounter />
        </In>
      </>
    ),
  },
  {
    title: "Our current computers can't simulate the real (quantum) world",
    section: "Why it matters",
    content: (
      <>
        <Title sub="But quantum computers can.">Our current computers can&apos;t simulate the real (quantum) world.</Title>
        <div className="mt-6 grid grid-cols-2 gap-14 px-10">
          {[
            ["Medicine", "medicine.jpg"],
            ["Materials", "materials.jpg"],
          ].map(([l, s], k) => (
            <In key={l} d={k + 1}>
              <p className="mb-2 text-center text-[26px] font-semibold">{l}</p>
              <Img src={s} alt={l} className="h-[270px]" />
            </In>
          ))}
        </div>
        <In d={3} className="mt-6 text-center text-[22px]">
          <p>
            <b>Now:</b> drugs and new materials have to be tested in the lab
          </p>
          <p className="text-tertiary">
            <b>With a quantum computer:</b> simulate drug effectiveness, simulate material properties
          </p>
        </In>
      </>
    ),
  },
  {
    title: "Quantum computers and encryption",
    section: "Why it matters",
    steps: 2,
    content: (
      <div className="grid h-full grid-cols-2 gap-12">
        <div>
          <In>
            <p className="text-[34px] font-medium leading-tight">Quantum computers will break encryption protocols.</p>
          </In>
          <In d={1} className="mt-4 text-center text-[21px]">
            <p>Factoring large numbers is difficult for current computers.</p>
            <p className="mt-1 font-mono text-[28px]">42 = 2 × 3 × 7</p>
            <p className="mt-2 font-semibold">But quantum computers can factor fast.</p>
          </In>
          <In d={2} className="mt-5 grid grid-cols-2 gap-4 text-[18px]">
            <div>
              <Img src="national-security.jpg" alt="National security" className="h-[140px]" />
              <p className="mt-2">Countries stockpiling data, racing toward quantum</p>
            </div>
            <div>
              <Img src="banking.jpg" alt="Banking" className="h-[140px]" />
              <p className="mt-2">Banking, online transactions broken</p>
            </div>
          </In>
        </div>
        <QkdSide />
      </div>
    ),
  },
  {
    title: "Why don't (good) quantum computers already exist?",
    section: "Why it's hard",
    content: (
      <>
        <In>
          <p className="text-[34px] font-medium">Q: Why don&apos;t (good) quantum computers already exist?</p>
        </In>
        <In d={1}>
          <p className="mt-1 text-[34px] font-medium text-tertiary">A: They are extremely sensitive to their environment.</p>
        </In>
        <div className="relative mt-4 flex-1">
          <In d={2} className="absolute left-0 top-0 flex flex-col items-center">
            <p className="text-[24px] font-semibold">Environment</p>
            <Img src="spy.jpg" alt="The environment, peeking" className="h-[150px] w-[120px]" fit="contain" />
          </In>
          <In d={2} className="absolute left-[150px] top-[80px]">
            <div className="w-[260px] origin-left rotate-[18deg] border-t-[3px] border-dashed border-primary" />
          </In>
          <In d={3} className="absolute left-[330px] top-[20px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P + "photonic-chip.jpg"} alt="Photonic chip" className="w-[600px]" />
          </In>
          <In d={4} className="absolute bottom-[20px] right-0 w-[330px] text-[22px] leading-snug">
            If the environment “detects” which way the photons travel, this results in an <b className="text-red-600">error</b> in the computation.
          </In>
          <In d={3} className="absolute bottom-[10px] left-[160px]">
            <PhotonRow bits={[0, 1, 1, 0, 1, 0]} size={30} />
          </In>
        </div>
      </>
    ),
  },
  {
    title: "Error correction: the repetition code",
    section: "Error correction",
    steps: 2,
    content: (
      <>
        <Title>
          What we are all working towards: <b>error correction</b>
        </Title>
        <In d={1}>
          <p className="mt-2 text-[21px] italic text-secondary">Instead of stopping errors from occurring, we can correct them if we redundantly encode information.</p>
        </In>
        <div className="mt-6 grid flex-1 grid-cols-[1fr_1fr] gap-10">
          <In d={2} className="space-y-3 text-[22px]">
            <p className="text-[28px] font-semibold">The repetition code</p>
            <p>We replace one qubit with three.</p>
            <p>When encoding “0”, all qubits are put in 0; same with 1.</p>
            <p>If a bit flip occurs, the “true” state is determined by majority vote.</p>
          </In>
          <In d={3}>
            <RepetitionSteps />
          </In>
        </div>
        <In d={4} className="pb-6">
          <RepetitionPlayground />
        </In>
      </>
    ),
  },
  {
    title: "Error correction: the surface code",
    section: "Error correction",
    steps: 2,
    content: (
      <>
        <Title>
          What we are all working towards: <b>error correction</b>
        </Title>
        <div className="mt-8 grid flex-1 grid-cols-[1fr_440px] gap-12">
          <div className="space-y-5 text-center text-[23px]">
            <In d={1}>
              <p className="text-[28px] font-semibold">The surface code</p>
              <p className="mt-3">Instead of a row of qubits, use a grid.</p>
              <p className="mt-3">One axis corrects bit flips, the other phase flips.</p>
            </In>
            <Step n={1}>
              <p className="text-green-700">By making the grid larger, errors are suppressed to an arbitrary level.</p>
            </Step>
            <Step n={2}>
              <p className="text-red-600">Need millions of qubits to perform useful computations.</p>
              <p className="text-red-600">Biggest computers have about 100 qubits.</p>
            </Step>
          </div>
          <In d={2} className="relative pl-10 pt-10">
            <p className="absolute left-10 right-0 top-0 text-center text-[20px]">⟷ phase flips</p>
            <p className="absolute left-0 top-1/2 -translate-x-[30%] -rotate-90 whitespace-nowrap text-[20px]">⟷ bit flips</p>
            <Img src="surface-code.jpg" alt="Surface code grid" className="aspect-square w-full border border-secondary/20" />
          </In>
        </div>
      </>
    ),
  },
  {
    title: "Thanks for listening!",
    section: "Quantum Computing · Max Hays, MIT",
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <In>
          <p className="text-[44px] font-medium">Quantum computing could change the world…</p>
        </In>
        <In d={2}>
          <p className="mt-6 text-[40px] text-secondary">But we have a long way to go.</p>
        </In>
        <In d={4}>
          <p className="mt-12 text-[54px] font-medium text-tertiary">Thanks for listening!</p>
        </In>
        <In d={6}>
          <p className="mt-10 rounded-full border border-secondary/30 bg-surface px-6 py-3 text-[22px]">
            Questions? Bring them to the live session, and feel free to interrupt Max anytime.
          </p>
        </In>
      </div>
    ),
  },
  {
    title: "Appendix: Types of qubits",
    section: APPENDIX,
    content: (
      <>
        <Title>Types of qubits</Title>
        <HardwareGrid highlight={false} />
      </>
    ),
  },
  {
    title: "Appendix: In the lab",
    section: APPENDIX,
    steps: 2,
    content: (
      <>
        <div className="grid h-full grid-cols-[300px_330px_1fr] gap-8">
          <In className="-mt-4 flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P + "lab-wiring.png"} alt="Wiring diagram of the cryogenic setup" className="h-[620px] object-contain" />
          </In>
          <div className="flex flex-col">
            <Title>In the lab</Title>
            <Step n={1} className="mt-4 flex flex-col items-center text-center">
              <Img src="fridge-qci.jpg" alt="Dilution refrigerator at QCI" credit="At QCI" className="h-[380px] w-[240px]" />
              <p className="mt-2 text-[22px] font-semibold">dilution refrigerator</p>
              <p className="text-[18px]">20 mK = 10,000 times colder than room temperature</p>
            </Step>
          </div>
          <Step n={2} className="flex flex-col items-center justify-center gap-6">
            <div className="flex gap-6">
              {[
                ["#DC2626", "microwave generator"],
                [DOWN, "microwave generator"],
              ].map(([c, l], k) => (
                <div key={k} className="flex flex-col items-center gap-2">
                  <Photon size={40} color={c} />
                  <div className="rounded-md border-2 px-4 py-3 text-center text-[18px]" style={{ borderColor: c, color: c }}>
                    {l}
                  </div>
                </div>
              ))}
            </div>
            <Monitor quantum={false} />
            <div className="flex gap-3">
              {["team-1.jpg", "team-2.jpg", "team-3.jpg", "team-4.jpg"].map((s) => (
                <Img key={s} src={s} alt="Lab team member" className="h-[90px] w-[72px] !rounded-full" />
              ))}
            </div>
          </Step>
        </div>
      </>
    ),
  },
];

function Outline() {
  const step = useStep();
  const items = ["Existing superconducting qubits", "Error-protected qubits", "Error-corrected qubits"];
  return (
    <>
      <Title>Outline: how can we make better qubits?</Title>
      <ol className="mt-14 space-y-8 pl-6">
        {items.map((t, k) => (
          <In key={t} d={k + 1}>
            <li className={`flex items-center gap-6 transition-opacity duration-500 ${step >= 1 && k > 0 ? "opacity-20" : ""}`}>
              <span className={`flex h-14 w-14 items-center justify-center rounded-full font-mono text-[26px] transition-colors duration-500 ${step >= 1 && k === 0 ? "bg-tertiary text-white" : "border-2 border-primary/60"}`}>{k + 1}</span>
              <span className="text-[34px]">{t}</span>
            </li>
          </In>
        ))}
      </ol>
    </>
  );
}

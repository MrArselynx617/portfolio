"use client";

import { useMemo, useRef, useState } from "react";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { PinHeader } from "./PinHeader";

type Pt = [number, number];
type Trace = { pts: Pt[]; len: number; delay: number };

const W = 1200;
const H = 720;
const CHIP = { x: 760, y: 250, w: 220, h: 220 };

// Deterministic RNG so server and client render the same board.
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function lengthOf(pts: Pt[]) {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return l;
}

function buildBoard(): Trace[] {
  const r = rng(617);
  const traces: Trace[] = [];
  const pins = 7;
  const step = CHIP.h / (pins + 1);
  const add = (pts: Pt[]) =>
    traces.push({ pts, len: Math.ceil(lengthOf(pts)), delay: 0.15 + traces.length * 0.035 + r() * 0.2 });

  for (let i = 1; i <= pins; i++) {
    const off = i * step;
    // right side: out, 45° jog, out to edge
    {
      const y = CHIP.y + off;
      const x1 = CHIP.x + CHIP.w + 20 + r() * 40;
      const d = (r() - 0.5) * 120;
      const x2 = x1 + Math.abs(d);
      const end = Math.min(W - 20, x2 + 60 + r() * 140);
      add([[CHIP.x + CHIP.w, y], [x1, y], [x2, y + d], [end, y + d]]);
    }
    // left side: long runs toward the text, fading under it
    {
      const y = CHIP.y + off;
      const x1 = CHIP.x - 30 - r() * 60;
      const d = (i - (pins + 1) / 2) * (28 + r() * 16);
      const x2 = x1 - Math.abs(d);
      const end = 120 + r() * 380;
      add([[CHIP.x, y], [x1, y], [x2, y + d], [end, y + d]]);
    }
    // top
    {
      const x = CHIP.x + off;
      const y1 = CHIP.y - 20 - r() * 20;
      const d = (i - (pins + 1) / 2) * 14;
      const y2 = y1 - Math.abs(d);
      const end = 110 + r() * 40;
      add([[x, CHIP.y], [x, y1], [x + d, y2], [x + d, end]]);
    }
    // bottom
    {
      const x = CHIP.x + off;
      const y1 = CHIP.y + CHIP.h + 20 + r() * 40;
      const d = (i - (pins + 1) / 2) * 22;
      const y2 = y1 + Math.abs(d);
      const end = H - 20 - r() * 80;
      add([[x, CHIP.y + CHIP.h], [x, y1], [x + d, y2], [x + d, end]]);
    }
  }
  return traces;
}

export function Hero() {
  const traces = useMemo(buildBoard, []);
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState<Pt | null>(null);

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    setCursor([p.x, p.y]);
  }

  const lit = (t: Trace) =>
    cursor !== null && t.pts.some(([x, y]) => Math.hypot(x - cursor[0], y - cursor[1]) < 110);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {/* the board */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 -z-10 h-full w-full"
        onPointerMove={onMove}
        onPointerLeave={() => setCursor(null)}
        aria-hidden="true"
      >
        {traces.map((t, i) => {
          const on = lit(t);
          const [ex, ey] = t.pts[t.pts.length - 1];
          return (
            <g key={i} style={{ ["--len" as string]: t.len, ["--delay" as string]: `${t.delay}s` }}>
              <polyline
                className="trace-path"
                points={t.pts.map((p) => p.join(",")).join(" ")}
                fill="none"
                stroke={on ? "var(--copper)" : "var(--trace)"}
                strokeWidth={on ? 3 : 2.5}
                strokeLinejoin="round"
                style={{ transition: "stroke 0.25s, stroke-width 0.25s" }}
              />
              <g className="trace-via" style={{ ["--delay" as string]: `${t.delay + 1.4}s` }}>
                <circle cx={ex} cy={ey} r={7} fill={on ? "var(--copper)" : "var(--trace)"} style={{ transition: "fill 0.25s" }} />
                <circle cx={ex} cy={ey} r={2.8} fill="var(--mask)" />
              </g>
            </g>
          );
        })}
        {/* U1: the chip */}
        <g>
          <rect x={CHIP.x} y={CHIP.y} width={CHIP.w} height={CHIP.h} rx={8} fill="var(--mask-deep)" stroke="var(--copper-dim)" strokeWidth={2} />
          <circle cx={CHIP.x + 22} cy={CHIP.y + 22} r={6} fill="none" stroke="var(--silk-dim)" strokeWidth={1.5} />
          <text x={CHIP.x + CHIP.w / 2} y={CHIP.y + CHIP.h / 2 + 4} textAnchor="middle" fill="var(--silk)" fontSize={54} fontWeight={600} fontFamily="var(--font-sans)" letterSpacing={2}>
            {profile.initials}
          </text>
          <text x={CHIP.x + CHIP.w / 2} y={CHIP.y + CHIP.h / 2 + 40} textAnchor="middle" fill="var(--silk-dim)" fontSize={13} fontFamily="var(--font-mono)">
            CpE · 2026
          </text>
          <text x={CHIP.x} y={CHIP.y - 10} fill="var(--silk-dim)" fontSize={13} fontFamily="var(--font-mono)">
            U1
          </text>
        </g>
      </svg>

      {/* fade the board under the text */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "linear-gradient(90deg, var(--mask) 0%, var(--mask) 30%, transparent 75%)" }}
      />

      <div className="pointer-events-none mx-auto w-full max-w-6xl px-6 pt-24 pb-16 md:px-10">
        <div className="pointer-events-auto max-w-xl">
          <p className="mb-5 font-mono text-sm text-copper">Hi, I&apos;m</p>
          <h1 className="text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-silk-dim">{profile.headline}.</p>
          <p className="mt-2 text-sm text-silk-dim">{profile.location}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-sm bg-copper px-5 py-3 font-medium text-mask-deep transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm border border-silk-dim/50 px-5 py-3 font-medium transition-colors hover:border-copper hover:text-copper"
            >
              Contact me
            </a>
          </div>

        </div>
        <div className="pointer-events-auto mt-10 max-w-3xl">
          <PinHeader />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { tripRows, categories, quarters } from "@/content/uberData";

type Quarter = (typeof quarters)[number];

function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (reduce) {
      setShown(value);
      return;
    }
    let raf = 0;
    const from = shown;
    const start = performance.now();
    const dur = 500;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(from + (value - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setShown(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduce]);

  return <>{shown.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}

export function Playground() {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<string>("All");
  const [quarter, setQuarter] = useState<Quarter | "All">("All");

  const filtered = useMemo(
    () =>
      tripRows.filter(
        (r) => (cat === "All" || r.category === cat) && (quarter === "All" || r.quarter === quarter),
      ),
    [cat, quarter],
  );

  const totals = useMemo(() => {
    const trips = filtered.reduce((a, r) => a + r.trips, 0);
    const miles = filtered.reduce((a, r) => a + r.miles, 0);
    const minutes = filtered.reduce((a, r) => a + r.minutes, 0);
    return { trips, miles, avg: trips ? minutes / trips : 0 };
  }, [filtered]);

  const byCategory = useMemo(() => {
    const rows = tripRows.filter((r) => quarter === "All" || r.quarter === quarter);
    const map = new Map<string, number>();
    for (const c of categories) map.set(c, 0);
    for (const r of rows) map.set(r.category, (map.get(r.category) ?? 0) + r.trips);
    const max = Math.max(...map.values(), 1);
    return categories.map((c) => ({ c, trips: map.get(c) ?? 0, pct: ((map.get(c) ?? 0) / max) * 100 }));
  }, [quarter]);

  const metrics = [
    { label: "Trips", value: totals.trips, decimals: 0 },
    { label: "Miles", value: totals.miles, decimals: 0 },
    { label: "Avg minutes", value: totals.avg, decimals: 1 },
  ];

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
      active ? "border-azure bg-azure text-paper" : "border-hair text-slate hover:text-ink"
    }`;

  return (
    <section id="playground" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <div className="mb-10 max-w-[560px]">
        <p className="mb-3 text-[14px] font-medium text-azure">Interactive</p>
        <h2 className="font-display text-[clamp(2.3rem,5vw,3.6rem)] font-bold tracking-[-0.035em]">
          The data, live
        </h2>
        <p className="mt-4 text-[15px] leading-[1.6] text-slate">
          A representative slice of the corporate-travel dataset. Filter by purpose and quarter — the metrics and the
          chart recompute instantly. Unfiltered, it totals the project&apos;s real headline figures.
        </p>
      </div>

      <div className="rounded-2xl border border-hair bg-mist p-6 sm:p-9">
        <div className="flex flex-col gap-4">
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-slate">Purpose</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={chip(cat === "All")} onClick={() => setCat("All")}>
                All
              </button>
              {categories.map((c) => (
                <button key={c} type="button" className={chip(cat === c)} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-slate">Quarter</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={chip(quarter === "All")} onClick={() => setQuarter("All")}>
                All
              </button>
              {quarters.map((q) => (
                <button key={q} type="button" className={chip(quarter === q)} onClick={() => setQuarter(q)}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-hair bg-hair">
          {metrics.map((m) => (
            <div key={m.label} className="bg-paper p-5 sm:p-6">
              <div className="font-mono text-[clamp(1.3rem,3vw,2.2rem)] font-semibold tracking-[-0.04em] text-azure">
                <AnimatedNumber value={m.value} decimals={m.decimals} />
              </div>
              <div className="mt-2 text-[13px] text-slate">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-wide text-slate">
            Trips by purpose{quarter !== "All" ? ` — ${quarter}` : ""}
          </p>
          <div className="flex flex-col gap-2.5">
            {byCategory.map((b) => {
              const active = cat === b.c;
              return (
                <button
                  key={b.c}
                  type="button"
                  onClick={() => setCat(active ? "All" : b.c)}
                  className="group grid grid-cols-[130px_minmax(0,1fr)_52px] items-center gap-3 text-left sm:grid-cols-[160px_minmax(0,1fr)_52px]"
                >
                  <span className={`truncate text-[13px] ${active ? "text-ink" : "text-slate"}`}>{b.c}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-hair">
                    <motion.span
                      className={`block h-full rounded-full ${active ? "bg-azure" : "bg-azure/45 group-hover:bg-azure/70"}`}
                      initial={reduce ? false : { width: 0 }}
                      animate={{ width: `${b.pct}%` }}
                      transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
                    />
                  </span>
                  <span className="text-right font-mono text-[12px] text-slate">{b.trips}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

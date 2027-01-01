import { projects } from "@/content/projects";
import { Reveal } from "@/components/interactive/Reveal";
import { ImageFrame } from "@/components/interactive/ImageFrame";

export function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-[14px] font-medium text-azure">Selected projects</p>
          <h2 className="font-display text-[clamp(2.3rem,5vw,3.6rem)] font-bold tracking-[-0.035em]">
            Four things I built
          </h2>
        </div>
        <p className="max-w-[340px] text-[15px] text-slate">
          Two data projects, one app design and one web app. Click any screen to see it full size.
        </p>
      </div>

      <div className="flex flex-col gap-24">
        {projects.map((p, i) => (
          <article key={p.slug} className="scroll-mt-24">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <p className="mb-2 font-mono text-[12px] text-azure">
                  {String(i + 1).padStart(2, "0")} — {p.tag}
                </p>
                <Reveal>
                  <h3 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    {p.title}
                  </h3>
                </Reveal>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-hair px-3 py-1 text-[13px] text-ink">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <Reveal>
                <p className="max-w-[48ch] text-[16px] leading-[1.65] text-slate md:pt-9">{p.summary}</p>
              </Reveal>
            </div>

            {p.stats?.length ? (
              <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hair bg-hair sm:grid-cols-4">
                {p.stats.map((s) => (
                  <div key={s.label} className="bg-paper p-6">
                    <div className="font-mono text-[clamp(1.1rem,2vw,1.5rem)] font-semibold tabular-nums tracking-[-0.04em] text-azure">
                      {s.value}
                    </div>
                    <div className="mt-2 text-[13px] text-slate">{s.label}</div>
                  </div>
                ))}
              </div>
            ) : p.meta?.length ? (
              <dl className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-y border-hair py-4 font-mono text-[12px]">
                {p.meta.map((m) => (
                  <div key={m.k} className="flex items-baseline gap-2">
                    <dt className="text-slate">{m.k}</dt>
                    <dd className="text-ink">{m.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {p.notes.map((n) => (
                <div key={n} className="flex gap-3 text-[15px] leading-[1.55] text-slate">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-azure-lite" aria-hidden />
                  {n}
                </div>
              ))}
            </div>

            <div className={`mt-8 grid gap-4 ${p.images.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {p.images.map((src, idx) => (
                <ImageFrame key={src} src={src} alt={`${p.title} — screen ${idx + 1}`} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

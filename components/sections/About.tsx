import { site } from "@/content/site";
import { Reveal } from "@/components/interactive/Reveal";

export function About() {
  const { about } = site;
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <p className="mb-3 text-[14px] font-medium text-azure">About</p>
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Reveal>
            <h2 className="font-display text-[clamp(2.3rem,5.4vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              Research first, then the numbers.
            </h2>
          </Reveal>
          <div className="mt-8 max-w-[46ch] space-y-4 text-[16px] leading-[1.65] text-slate">
            {about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="md:pt-2">
          <Reveal>
            <p className="max-w-[44ch] text-[18px] leading-[1.55] text-ink">{about.lede}</p>
          </Reveal>
          <dl className="mt-10 border-t border-hair">
            {about.facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 border-b border-hair py-4">
                <dt className="text-[14px] text-slate">{f.k}</dt>
                <dd className="text-right text-[16px] font-medium text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

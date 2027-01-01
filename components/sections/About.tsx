import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "@/components/interactive/Reveal";

export function About() {
  const { about } = site;
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <p className="mb-3 text-[14px] font-medium text-azure">About</p>

      <Reveal>
        <h2 className="max-w-[17ch] font-display text-[clamp(2.3rem,5.4vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
          Research first, then the numbers.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 border-t border-hair pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:gap-16">
        <Reveal>
          <div className="max-w-[54ch] space-y-5 text-[17px] leading-[1.65] text-slate">
            {about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <dl className="md:pt-1">
          {about.facts.map((f) => (
            <div key={f.k} className="flex items-baseline justify-between gap-6 border-b border-hair py-4 first:pt-0">
              <dt className="text-[14px] text-slate">{f.k}</dt>
              <dd className="text-right text-[16px] font-medium text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Reveal className="mt-14">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-hair sm:aspect-[2/1]">
          <Image
            src="/img/about-campus.jpg"
            alt="Students gathered between sessions at a BINUS University campus event."
            fill
            sizes="(max-width: 768px) 100vw, 1168px"
            className="object-cover"
          />
        </div>
      </Reveal>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/interactive/Reveal";
import { Playhead } from "@/components/interactive/Playhead";
import { StatCounter } from "@/components/interactive/StatCounter";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-18">
      <div className="beat-grid pointer-events-none absolute inset-0" aria-hidden />
      <Playhead />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-14">
        <div className="flex flex-wrap items-end gap-10 pt-20">
          <div className="min-w-0 flex-1 basis-[560px] pb-12">
            {site.status ? (
              <Reveal className="mb-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-hair bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink">
                  <span className="relative flex size-2.5" aria-hidden>
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden"></span>
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500"></span>
                  </span>
                  {site.status}
                </span>
              </Reveal>
            ) : null}
            <Reveal delay={0.05}>
              <h1 className="font-display text-[clamp(3.1rem,10vw,7.2rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
                Axell Bravie
                <br />
                Jesimiel
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-[440px] text-[21px] leading-[1.5] text-slate">{site.tagline}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#work"
                  className="inline-flex h-12 items-center rounded-full bg-azure px-6 text-[15px] font-semibold text-paper transition-transform hover:-translate-y-0.5"
                >
                  See the work
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex h-12 items-center rounded-full border border-hair px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink"
                >
                  Get in touch
                </Link>
                {site.cvUrl ? (
                  <a
                    href={site.cvUrl}
                    download="Axell Bravie Jesimiel CV.pdf"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-hair px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink"
                  >
                    <Download size={18} aria-hidden />
                    Download CV
                  </a>
                ) : null}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative h-[470px] basis-[380px]">
            <div className="absolute inset-x-0 bottom-0 h-[36%] rounded-t-[22px] bg-azure" aria-hidden />
            <Image
              src="/img/profile.png"
              alt="Portrait of Axell Bravie Jesimiel"
              width={453}
              height={527}
              priority
              className="absolute inset-x-0 bottom-0 h-full w-full object-contain object-bottom [filter:drop-shadow(0_20px_34px_rgba(10,23,51,0.18))]"
            />
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-hair pt-0 sm:grid-cols-4">
          {site.counters.map((c) => (
            <div key={c.label} className="py-7">
              <div className="font-mono text-[clamp(1.3rem,2.3vw,1.85rem)] font-semibold tracking-[-0.04em] text-ink">
                <StatCounter value={c.value} decimals={c.decimals ?? 0} suffix={c.suffix ?? ""} />
              </div>
              <div className="mt-1 text-[14px] text-slate">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

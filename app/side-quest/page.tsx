import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/interactive/Reveal";
import { Playhead } from "@/components/interactive/Playhead";
import { StatCounter } from "@/components/interactive/StatCounter";
import { sideQuest } from "@/content/sideQuest";

export const metadata: Metadata = {
  title: "Side quest — Axell Bravie Jesimiel",
  description: "Drumming and running: the part of Axell that keeps time away from the dataset.",
};

export default function SideQuestPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative overflow-hidden pt-18">
          <div className="beat-grid pointer-events-none absolute inset-0" aria-hidden />
          <Playhead />
          <div className="relative mx-auto max-w-[1280px] px-6 pt-20 sm:px-14">
            <Reveal>
              <p className="mb-6 text-[15px] font-medium text-azure">{sideQuest.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display text-[clamp(3rem,9vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
                My side
                <br />
                quest
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-[460px] text-[19px] leading-[1.5] text-slate">{sideQuest.intro}</p>
            </Reveal>

            <div className="mt-16 grid grid-cols-2 gap-px border-t border-hair sm:grid-cols-4">
              {sideQuest.counters.map((c) => (
                <div key={c.label} className="py-7">
                  <div className="font-mono text-[clamp(1.3rem,2.3vw,1.85rem)] font-semibold tracking-[-0.04em] text-ink">
                    <StatCounter value={c.value} suffix={c.suffix ?? ""} />
                  </div>
                  <div className="mt-1 text-[14px] text-slate">{c.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-6 py-20 sm:px-14">
          <div className="grid overflow-hidden rounded-2xl border border-hair bg-mist md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="p-8 sm:p-12">
              <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] font-bold tracking-[-0.03em]">
                {sideQuest.drums.title}
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.65] text-slate">
                {sideQuest.drums.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {sideQuest.drums.tags.map((t) => (
                  <span key={t} className="rounded-full border border-hair px-3 py-1 text-[13px] text-ink">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative min-h-[320px]">
              <Image src={sideQuest.drums.image} alt="Axell on drums" fill className="object-cover object-[50%_20%]" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </section>

        <section className="border-t border-hair bg-deep">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 py-20 sm:px-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="relative order-2 min-h-[320px] overflow-hidden rounded-2xl border border-hair md:order-1">
              <Image src={sideQuest.running.image} alt="Axell running a 10K" fill className="object-cover object-[50%_30%]" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="order-1 md:order-2">
              <p className="mb-3 text-[14px] font-medium text-azure">On the road</p>
              <h2 className="font-display text-[clamp(2rem,5vw,3.4rem)] font-bold tracking-[-0.03em]">{sideQuest.running.title}</h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.65] text-slate">
                {sideQuest.running.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {sideQuest.running.tags.map((t) => (
                  <span key={t} className="rounded-full border border-hair px-3 py-1 text-[13px] text-ink">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1280px] px-6 py-12 sm:px-14">
          {process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? (
            <a href="index.html" className="inline-flex items-center gap-2 text-[15px] text-slate transition-colors hover:text-ink">
              <ArrowLeft size={18} /> Back to the portfolio
            </a>
          ) : (
            <Link href="/" className="inline-flex items-center gap-2 text-[15px] text-slate transition-colors hover:text-ink">
              <ArrowLeft size={18} /> Back to the portfolio
            </Link>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/interactive/Reveal";

const PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";

export function SideQuestTeaser() {
  const cta = "mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-azure px-6 py-3 text-[15px] font-semibold text-paper transition-transform hover:-translate-y-0.5";
  return (
    <section id="side" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <div className="grid overflow-hidden rounded-2xl border border-hair bg-mist md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <p className="mb-3 text-[14px] font-medium text-azure">Off the clock</p>
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              A drummer who keeps time, and a runner who keeps pace.
            </h2>
          </Reveal>
          <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.6] text-slate">
            Three regional band titles in a row, graduation stages, and a steady 10K. Same discipline as the data: hold
            the tempo, finish what you start.
          </p>
          {PREVIEW ? (
            <a href="side-quest.html" className={cta}>
              Open the full side quest
              <ArrowUpRight size={18} />
            </a>
          ) : (
            <Link href="/side-quest" className={cta}>
              Open the full side quest
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
        <div className="relative min-h-[300px]">
          <Image src="/img/drums.jpg" alt="Axell playing drums" fill className="object-cover object-[50%_20%]" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      </div>
    </section>
  );
}

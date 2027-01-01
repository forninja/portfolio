"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { Reveal } from "@/components/interactive/Reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-[14px] font-medium text-azure">Capabilities</p>
          <h2 className="font-display text-[clamp(2.3rem,5vw,3.6rem)] font-bold tracking-[-0.035em]">What I can do</h2>
        </div>
        <p className="max-w-[320px] text-[15px] text-slate">
          Open any row to see the tools behind it and where to find it in this portfolio.
        </p>
      </div>

      <Accordion.Root type="single" collapsible className="border-t border-hair">
        {capabilities.map((cap) => (
          <Accordion.Item key={cap.title} value={cap.title} className="border-b border-hair">
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="font-display text-[clamp(1.4rem,3vw,2rem)] font-semibold tracking-[-0.02em] text-ink">
                  {cap.title}
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-hair text-ink transition-transform duration-300 group-data-[state=open]:rotate-45">
                  <Plus size={18} />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-acc-up data-[state=open]:animate-acc-down">
              <div className="grid gap-8 pb-9 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
                <Reveal>
                  <p className="max-w-[46ch] text-[16px] leading-[1.6] text-slate">{cap.blurb}</p>
                </Reveal>
                <div>
                  <div className="flex flex-wrap gap-2.5">
                    {cap.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-azure/30 bg-azure/5 px-4 py-2 font-mono text-[15px] font-medium tracking-[-0.01em] text-azure"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-[14px] text-slate">{cap.where}</p>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}

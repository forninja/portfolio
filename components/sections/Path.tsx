import { timeline, education } from "@/content/timeline";
import { Reveal } from "@/components/interactive/Reveal";

export function Path() {
  return (
    <section id="path" className="mx-auto max-w-[1280px] px-6 py-24 sm:px-14">
      <p className="mb-3 text-[14px] font-medium text-azure">Experience</p>
      <h2 className="mb-12 font-display text-[clamp(2.3rem,5vw,3.6rem)] font-bold tracking-[-0.035em]">
        Leadership &amp; stage
      </h2>

      <div className="relative">
        <span className="absolute left-[5px] top-2 bottom-2 w-px bg-hair sm:left-[7px]" aria-hidden />
        <ol className="flex flex-col gap-10">
          {timeline.map((item) => (
            <li key={item.role} className="relative grid gap-1 pl-7 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6 sm:pl-10">
              <span className="absolute left-0 top-2 size-3 rounded-full border-2 border-azure bg-paper sm:size-3.5" aria-hidden />
              <div className="font-mono text-[13px] tracking-[-0.02em] text-slate">{item.when}</div>
              <Reveal>
                <div>
                  <h3 className="font-display text-[clamp(1.3rem,2.6vw,1.75rem)] font-semibold tracking-[-0.02em] text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[14px] text-azure-lite">{item.org}</p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-[1.55] text-slate">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-hair" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hair bg-hair sm:grid-cols-2">
        {education.map((e) => (
          <div key={e.title} className="bg-paper p-6">
            <div className="text-[16px] font-medium text-ink">{e.title}</div>
            <div className="mt-1 text-[14px] text-slate">{e.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

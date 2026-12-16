import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/interactive/CopyEmail";

export function Contact() {
  const { contact } = site;
  return (
    <section id="contact" className="border-t border-hair bg-deep">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-24 sm:px-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="mb-3 text-[14px] font-medium text-azure">Contact</p>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            Let&apos;s build something.
          </h2>
          <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.6] text-slate">{contact.blurb}</p>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-hair py-5">
            <div>
              <div className="text-[13px] text-slate">Email</div>
              <div className="mt-1 font-mono text-[15px] text-ink">{contact.email}</div>
            </div>
            <CopyEmail email={contact.email} />
          </div>
          {contact.links.map((l) => (
            <a
              key={l.k}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-hair py-5 last:border-b-0"
            >
              <div>
                <div className="text-[13px] text-slate">{l.k}</div>
                <div className="mt-1 text-[16px] text-ink">{l.v}</div>
              </div>
              <ArrowUpRight size={20} className="text-azure-lite transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

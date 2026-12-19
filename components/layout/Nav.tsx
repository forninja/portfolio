"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { site } from "@/content/site";

const PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";

/** In static-preview mode, links resolve to relative .html files so the page
 *  works when hosted under a sub-path. In normal mode, uses next/link. */
function NavLink({ href, className, onClick, children }: { href: string; className?: string; onClick?: () => void; children: React.ReactNode }) {
  const pathname = usePathname();
  if (PREVIEW) {
    let h = href;
    if (href === "/") h = "index.html";
    else if (href === "/side-quest") h = "side-quest.html";
    else if (href.startsWith("/#")) h = (pathname === "/" ? "" : "index.html") + href.slice(1);
    return (
      <a href={h} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        stuck ? "border-b border-hair bg-paper/90 backdrop-blur-xl" : "border-b border-transparent bg-paper/70 backdrop-blur-xl"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-[1280px] items-center justify-between px-6 sm:px-14">
        <NavLink href="/" className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-1 font-display text-[17px] font-bold tracking-tight hover:bg-mist">
          <span className="flex size-8 items-center justify-center rounded-full border-[1.4px] border-azure text-[11px] font-bold text-azure">
            {site.initials}
          </span>
          {site.name}
        </NavLink>

        <div className="hidden items-center gap-6 text-[14.5px] text-slate md:flex">
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href} className="rounded-md px-2.5 py-1.5 hover:bg-mist hover:text-ink">
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-md border border-hair text-ink md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <motion.div className="h-px origin-left bg-azure" style={{ scaleX: progress }} aria-hidden />

      {open && (
        <div className="border-t border-hair bg-paper md:hidden">
          <div className="mx-auto flex max-w-[1280px] flex-col px-6 py-2">
            {site.nav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-hair py-3 text-ink last:border-b-0 hover:text-azure"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

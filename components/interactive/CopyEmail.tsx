"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const el = document.createElement("textarea");
      el.value = email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setDone(true);
    setTimeout(() => setDone(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address ${email}`}
      className="inline-flex items-center gap-2 rounded-full border border-hair px-4 py-1.5 text-[13px] text-ink transition-colors hover:border-azure"
    >
      {done ? <Check size={15} className="text-azure-lite" /> : <Copy size={15} />}
      {done ? "Copied" : "Copy"}
    </button>
  );
}

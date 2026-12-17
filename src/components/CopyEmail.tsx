"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="text-xl font-medium break-all underline decoration-copper decoration-2 underline-offset-8 hover:text-copper sm:text-2xl md:text-3xl">
        {email}
      </a>
      <button
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-sm border border-line px-3 py-1.5 text-sm text-silk-dim hover:border-copper hover:text-copper"
      >
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
      </button>
    </div>
  );
}

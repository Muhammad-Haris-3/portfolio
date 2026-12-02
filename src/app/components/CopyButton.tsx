"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" onClick={copy} className="rounded-full border border-line px-6 py-3.5 font-semibold transition-colors hover:border-ink" aria-live="polite">
      {copied ? "Copied" : "Copy address"}
    </button>
  );
}

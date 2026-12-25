"use client";

import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const { status, copy } = useCopyToClipboard();
  return (
    <button type="button" className="copy" onClick={() => copy(value)} aria-label={`Copy ${label}`}>
      {status === "copied" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      <span aria-live="polite">{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}</span>
    </button>
  );
}

"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE } from "@/lib/config";

export default function ServerIP() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.serverIp);
      setFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <div className="flex items-stretch border-4 border-[var(--ink)] bg-[#1f2a1c]/85 text-white">
        <span className="px-4 py-3 text-xs sm:text-sm font-pixel select-all">{SITE.serverIp}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy server address ${SITE.serverIp}`}
          className="flex items-center gap-2 border-l-4 border-[var(--ink)] bg-[var(--stone)] px-3 text-xs font-pixel text-[var(--ink)] hover:bg-[var(--beige)] transition-colors"
        >
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="text-xs text-white/80" role="status" aria-live="polite">
        {failed ? "Couldn't copy. Select the address and copy it manually." : "Placeholder address. Replace in lib/config.ts."}
      </p>
    </div>
  );
}

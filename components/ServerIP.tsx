"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE } from "@/lib/config";

function Row({ label, value, copyValue }: { label: string; value: string; copyValue: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(copyValue);
      setFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-1">
      <div className="flex w-full items-stretch border-4 border-[var(--ink)] bg-[#1f2a1c]/85 text-white">
        <span className="flex w-24 shrink-0 items-center justify-center bg-[var(--grass)] px-2 py-3 text-center font-pixel text-[10px] leading-tight text-white sm:w-28">
          {label}
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center break-all px-3 py-3 text-center font-pixel text-[10px] leading-relaxed select-all sm:text-xs">
          {value}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          className="flex w-24 shrink-0 items-center justify-center gap-2 border-l-4 border-[var(--ink)] bg-[var(--stone)] px-3 font-pixel text-[10px] text-[var(--ink)] transition-colors hover:bg-[var(--beige)]"
        >
          {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      {failed && (
        <p className="text-xs text-white/80" role="status" aria-live="polite">
          Couldn&apos;t copy. Select the address and copy it manually.
        </p>
      )}
    </div>
  );
}

export default function ServerIP() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-3">
      <Row label="JAVA IP" value={SITE.javaIp} copyValue={SITE.javaIp} />
      <Row label="BEDROCK IP" value={`${SITE.bedrockIp}  ·  PORT ${SITE.bedrockPort}`} copyValue={SITE.bedrockIp} />
      <p className="text-center text-xs text-white/80">
        Bedrock: enter the address and the port <span className="font-bold">{SITE.bedrockPort}</span> separately.
      </p>
    </div>
  );
}

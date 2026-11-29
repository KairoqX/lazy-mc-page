"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE } from "@/lib/config";

type Edition = "java" | "bedrock";

const EDITIONS: { id: Edition; label: string }[] = [
  { id: "java", label: "Java Edition" },
  { id: "bedrock", label: "Bedrock Edition" },
];

// navigator.clipboard only exists in secure contexts (https / localhost).
// Fall back to a hidden textarea so copying still works elsewhere.
async function writeToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  if (!ok) throw new Error("copy failed");
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await writeToClipboard(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className={`mc-btn mc-btn-sm shrink-0 min-[480px]:w-32 ${state === "copied" ? "mc-green" : "mc-stone"}`}
    >
      {state === "copied" ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      {state === "copied" ? "COPIED" : state === "failed" ? "SELECT IT" : "COPY"}
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? `${label} copied to clipboard` : state === "failed" ? "Copy failed. Select the text and copy it manually." : ""}
      </span>
    </button>
  );
}

const field =
  "min-w-0 flex-1 select-all break-all border-2 border-white/25 bg-black/35 px-3 py-3 text-center text-[14px] md:text-left font-extrabold leading-snug min-[480px]:text-[15px]";

export default function ServerIP() {
  // Java is always the default on page load.
  const [edition, setEdition] = useState<Edition>("java");

  return (
    <div className="mx-auto w-full max-w-lg border-4 md:mx-0 border-[var(--ink)] bg-[#1f2a1c]/90 text-white">
      <div role="group" aria-label="Choose edition" className="grid grid-cols-2 border-b-4 border-[var(--ink)]">
        {EDITIONS.map((e, i) => {
          const active = edition === e.id;
          return (
            <button
              key={e.id}
              type="button"
              aria-pressed={active}
              onClick={() => setEdition(e.id)}
              className={`px-2 py-3 text-xs font-extrabold uppercase tracking-wide transition-colors motion-reduce:transition-none ${
                i === 0 ? "border-r-4 border-[var(--ink)]" : ""
              } ${active ? "bg-[var(--grass)] text-white" : "bg-[#2c3a28] text-white/70 hover:bg-[#364733] hover:text-white"}`}
            >
              {e.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 p-3">
        {edition === "java" ? (
          <>
            <div className="flex flex-col gap-2 min-[480px]:flex-row">
              <span className={field}>{SITE.javaIp}</span>
              <CopyButton value={SITE.javaIp} label="Java server IP" />
            </div>
            <p className="flex min-h-11 items-center justify-center text-center text-sm text-white/80 md:justify-start md:text-left">
              In Java Edition, open Multiplayer, then Add Server.
            </p>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-2 min-[480px]:flex-row">
              <span className={field}>{SITE.bedrockIp}</span>
              <CopyButton value={SITE.bedrockIp} label="Bedrock server address" />
            </div>
            <div className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 md:justify-start gap-y-1 text-sm text-white/80">
              <span className="flex items-center gap-3 border-2 border-white/25 bg-black/35 px-3 py-1.5 text-white">
                <span className="font-pixel text-[10px] text-[var(--gold)]">PORT</span>
                <span className="select-all text-[15px] font-extrabold">{SITE.bedrockPort}</span>
              </span>
              <span>Enter the port separately.</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import { Gamepad2, Monitor, Users, Radio } from "lucide-react";
import { SITE, STATUS_PLACEHOLDER as S } from "@/lib/config";

export default function ServerStatus() {
  const items = [
    { icon: Radio, label: "Status", value: S.isLive ? "Online" : "Not connected" },
    { icon: Users, label: "Players", value: S.online === null ? "N/A" : `${S.online}/${S.max}` },
    { icon: Gamepad2, label: "Game mode", value: SITE.gameMode },
    { icon: Monitor, label: "Edition", value: SITE.edition },
  ];
  return (
    <section aria-label="Server information" className="relative z-10 mx-auto -mt-12 max-w-5xl px-4">
      <div className="mc-panel p-5">
        <dl className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {items.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center border-4 border-[var(--ink)] bg-[var(--grass)] text-white">
                <Icon size={20} aria-hidden />
              </span>
              <div>
                <dt className="text-sm text-[var(--ink)]/70">{label}</dt>
                <dd className="font-pixel text-[11px] leading-snug">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        {!S.isLive && (
          <p className="mt-4 border-t-4 border-dashed border-[var(--stone)]/50 pt-3 text-sm text-[var(--ink)]/70">
            Live status isn&apos;t connected yet. These values are placeholders.
          </p>
        )}
      </div>
    </section>
  );
}

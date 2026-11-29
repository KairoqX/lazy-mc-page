import { Coins, Monitor, Smartphone, Gamepad2 } from "lucide-react";
import { SITE } from "@/lib/config";

export default function ServerStatus() {
  const items = [
    { icon: Coins, label: "Game mode", value: SITE.gameMode },
    { icon: Monitor, label: "Java Edition", value: "Supported" },
    { icon: Smartphone, label: "Bedrock Edition", value: "Supported" },
    { icon: Gamepad2, label: "Crossplay", value: "Enabled" },
  ];
  return (
    <section aria-label="Server information" className="relative z-10 mx-auto -mt-12 max-w-5xl px-4">
      <div className="mc-panel p-5">
        <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
          {items.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center justify-center gap-3 md:justify-start">
              <span className="grid h-11 w-11 shrink-0 place-items-center border-4 border-[var(--ink)] bg-[var(--grass)] text-white">
                <Icon size={20} aria-hidden />
              </span>
              <div className="min-w-[7.5rem]">
                <dt className="text-sm text-[var(--ink)]/70">{label}</dt>
                <dd className="font-pixel text-[11px] leading-snug">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { Coins, Monitor, Smartphone, Gamepad2 } from "lucide-react";
import { SITE } from "@/lib/config";

// Static facts about the server taken from lib/config.ts. This is not a live status:
// there is no backend connected, so no online/offline state or player count is shown.
export default function ServerStatus() {
  const items = [
    { icon: Coins, label: "Game mode", value: SITE.gameMode },
    { icon: Monitor, label: "Java Edition", value: "Supported" },
    { icon: Smartphone, label: "Bedrock Edition", value: "Supported" },
    { icon: Gamepad2, label: "Crossplay", value: "Enabled" },
  ];
  return (
    <section aria-label="Server information" className="mx-auto max-w-6xl px-4 pt-12">
      <div className="mc-panel p-5 sm:p-6">
        <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
          {items.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center border-4 border-[var(--ink)] bg-[var(--grass)] text-white">
                <Icon size={20} aria-hidden />
              </span>
              <div className="min-w-0">
                <dt className="text-sm text-[var(--ink)]/70">{label}</dt>
                <dd className="mt-1 font-pixel text-[11px] leading-snug">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

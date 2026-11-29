import { NAV_LINKS, SITE } from "@/lib/config";
import CopyrightYear from "@/components/CopyrightYear";

export default function Footer() {
  return (
    <footer className="bg-[var(--forest)] text-white">
      <div className="h-3 bg-[var(--grass)]" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row">
        <span className="font-pixel text-sm"><span className="text-[var(--beige)]">LAZY</span> <span className="text-[#9be36b]">MC</span></span>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((l) => (
              <li key={l.label}><a href={l.href} className="text-sm hover:text-[#9be36b]">{l.label}</a></li>
            ))}
            <li><a href="/credits" className="text-sm hover:text-[#9be36b]">Credits</a></li>
            <li><a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[#9be36b]">Discord server</a></li>
          </ul>
        </nav>
        <p className="text-center text-xs text-white/70">
          © <CopyrightYear /> {SITE.name}. Not affiliated with Mojang or Microsoft.
        </p>
      </div>
    </footer>
  );
}

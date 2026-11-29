import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/config";
import CopyrightYear from "@/components/CopyrightYear";

const link = "text-sm transition-colors hover:text-[var(--grass-light)] motion-reduce:transition-none";

export default function Footer() {
  return (
    <footer className="bg-[var(--forest)] text-white">
      <div className="h-3 bg-[var(--grass)]" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div>
            <span className="font-pixel text-sm"><span className="text-[var(--beige)]">LAZY</span> <span className="text-[var(--grass-light)]">MC</span></span>
            <p className="mt-3 text-sm text-white/75">A Minecraft {SITE.gameMode} server for {SITE.edition} players.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.label}><a href={l.href} className={link}>{l.label}</a></li>
              ))}
              <li><a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className={link}>Discord</a></li>
            </ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t-2 border-white/15 pt-6 text-xs text-white/75 sm:flex-row">
          <p className="text-center sm:text-left">
            © <CopyrightYear /> {SITE.name}. Not affiliated with Mojang or Microsoft.
          </p>
          <Link href="/credits" className="underline-offset-4 hover:text-[var(--grass-light)] hover:underline">Credits</Link>
        </div>
      </div>
    </footer>
  );
}

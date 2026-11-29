"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/config";

const linkClass = "font-pixel text-[11px] transition-colors hover:text-[var(--grass-light)] motion-reduce:transition-none";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-[var(--ink)] bg-[var(--forest)]/95 text-white">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/#home" className="font-pixel text-sm tracking-wide" aria-label="Lazy MC home">
          <span className="text-[var(--beige)]">LAZY</span> <span className="text-[var(--grass-light)]">MC</span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}><a href={l.href} className={linkClass}>{l.label}</a></li>
          ))}
          <li>
            <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>Discord</a>
          </li>
          <li>
            <Link href="/#server-ip" className="mc-btn mc-btn-sm mc-green"><Play size={14} aria-hidden />PLAY NOW</Link>
          </li>
        </ul>
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t-4 border-[var(--ink)] bg-[var(--forest)] md:hidden"
          >
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center px-6 font-pixel text-xs">{l.label}</a>
              </li>
            ))}
            <li>
              <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex min-h-14 items-center px-6 font-pixel text-xs">Discord</a>
            </li>
            <li className="p-4">
              <Link href="/#server-ip" onClick={() => setOpen(false)} className="mc-btn mc-btn-sm mc-green w-full"><Play size={14} aria-hidden />PLAY NOW</Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

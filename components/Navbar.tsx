"use client";
import { useState } from "react";
import { Menu, X, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/config";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-[var(--ink)] bg-[var(--forest)]/95 text-white">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#home" className="font-pixel text-sm tracking-wide" aria-label="Lazy MC home">
          <span className="text-[var(--beige)]">LAZY</span> <span className="text-[#9be36b]">MC</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="font-pixel text-[11px] hover:text-[#9be36b] transition-colors">{l.label}</a>
            </li>
          ))}
          <li>
            <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className="font-pixel text-[11px] hover:text-[#9be36b] transition-colors">Discord</a>
          </li>
          <li>
            <a href="#server-ip" className="mc-btn mc-green !py-3 !px-4 !text-[11px]"><Play size={14} aria-hidden />PLAY NOW</a>
          </li>
        </ul>
        <button
          type="button"
          className="md:hidden p-2"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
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
                <a href={l.href} onClick={() => setOpen(false)} className="block px-6 py-4 font-pixel text-xs">{l.label}</a>
              </li>
            ))}
            <li>
              <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block px-6 py-4 font-pixel text-xs">Discord</a>
            </li>
            <li className="p-4">
              <a href="#server-ip" onClick={() => setOpen(false)} className="mc-btn mc-green w-full">PLAY NOW</a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

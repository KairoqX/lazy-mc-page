import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Credits | Lazy MC",
  description: "Image credits for the Lazy MC website.",
};

const CREDITS = [
  {
    where: "Hero section image",
    author: "Zoe Khoumri",
    source: "Nova Skins",
    src: "/images/hero.jpg",
    alt: "Hero section artwork",
  },
  {
    where: "Bottom section image",
    author: "icrdr",
    source: "Nova Wallpapers",
    src: "/images/devloper.jpg",
    alt: "Bottom section artwork",
  },
];

export default function CreditsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-16">
      <Link href="/" className="mc-btn mc-green !text-[11px]">
        <ArrowLeft size={14} aria-hidden />BACK TO HOME
      </Link>
      <h1 className="mt-10 text-center font-pixel text-2xl leading-snug text-[var(--forest)] sm:text-3xl">CREDITS</h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-lg">
        Thank you to the artists whose work makes Lazy MC look great.
      </p>
      <ul className="mt-10 grid gap-8">
        {CREDITS.map((c) => (
          <li key={c.where} className="mc-panel overflow-hidden">
            <div className="relative aspect-[16/7] w-full border-b-4 border-[var(--ink)]">
              <Image src={c.src} alt={c.alt} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
            </div>
            <div className="p-6 text-center">
              <h2 className="font-pixel text-sm text-[var(--forest)]">{c.where.toUpperCase()}</h2>
              <p className="mt-3 text-lg">
                Created by <strong>{c.author}</strong>
              </p>
              <p className="text-[var(--ink)]/70">via {c.source}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center text-sm text-[var(--ink)]/70">
        Lazy MC is not affiliated with Mojang or Microsoft.
      </p>
    </main>
  );
}

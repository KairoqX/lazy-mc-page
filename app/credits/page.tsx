import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import { CREDITS } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Credits | Lazy MC",
  description: "Image credits for the Lazy MC website.",
};

function Verify() {
  return <span className="font-bold text-[#8a4b00]">Needs verification</span>;
}

export default function CreditsPage() {
  return (
    <>
      <main className="mx-auto min-h-screen max-w-3xl px-4 py-12 sm:py-16">
        <Link href="/" className="mc-btn mc-btn-sm mc-green">
          <ArrowLeft size={14} aria-hidden />BACK TO HOME
        </Link>
        <h1 className="mt-10 text-center font-pixel text-2xl leading-snug text-[var(--forest)] sm:text-3xl">CREDITS</h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-lg leading-relaxed">
          Thank you to the artists whose work makes Lazy MC look great.
        </p>

        <ul className="mt-10 grid gap-8">
          {CREDITS.map((c) => (
            <li key={c.where} className="mc-panel overflow-hidden">
              <div className="relative aspect-[16/7] w-full border-b-4 border-[var(--ink)]">
                <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h2 className="font-pixel text-sm leading-snug text-[var(--forest)]">{c.where.toUpperCase()}</h2>
                <p className="mt-2 text-[var(--ink)]/75">{c.usedFor}</p>
                <dl className="mt-5 grid gap-x-6 gap-y-3 text-base sm:grid-cols-[8rem_1fr]">
                  <dt className="font-bold">Creator</dt>
                  <dd>{c.creator}</dd>
                  <dt className="font-bold">Source</dt>
                  <dd>{c.source}</dd>
                  <dt className="font-bold">Original page</dt>
                  <dd className="min-w-0 break-words">
                    {c.sourceUrl ? (
                      <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--forest)]">
                        {c.sourceUrl}
                      </a>
                    ) : (
                      <Verify />
                    )}
                  </dd>
                  <dt className="font-bold">License</dt>
                  <dd>{c.license ?? <Verify />}</dd>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-[var(--ink)]/70">
          Lazy MC is not affiliated with Mojang or Microsoft.
        </p>
      </main>
      <Footer />
    </>
  );
}

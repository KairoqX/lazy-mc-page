"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Pickaxe } from "lucide-react";
import Image from "next/image";
import { IMAGES } from "@/lib/images";
import ServerIP from "./ServerIP";
import { SITE } from "@/lib/config";

export default function HeroSection() {
  const reduce = useReducedMotion();
  const item = (i: number) =>
    ({
      initial: reduce ? false : { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay: i * 0.1 },
    }) as const;

  return (
    // pt = navbar height, so the content group is centred in the area below the fixed navbar.
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-[var(--nav-h)]">
      <Image
        src={IMAGES.hero.src}
        alt={IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        quality={80}
        className="-z-20 object-cover"
        style={{ objectPosition: IMAGES.hero.position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/38 to-black/58" />
      {/* Tablet/desktop only: darken the left side so the text stays readable, while the characters on the right stay clear. */}
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black/55 via-black/25 via-45% to-transparent to-75% md:block" />

      <div className="w-full px-4 py-12 sm:px-8 sm:py-16 md:pl-[8%] md:pr-8 lg:pl-[9%]">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center text-white md:mx-0 md:max-w-[600px] md:items-start md:text-left">
          <motion.p {...item(0)} className="font-pixel text-xs text-[var(--gold)] [text-shadow:2px_2px_0_var(--ink)] sm:text-sm">
          WELCOME TO
        </motion.p>
          <motion.h1
          {...item(1)}
          className="mt-4 whitespace-nowrap font-pixel text-[clamp(2.25rem,10vw,5rem)] leading-none [word-spacing:-0.2em] text-[var(--beige)] [text-shadow:0.06em_0.06em_0_var(--ink)]"
        >
          LAZY <span className="text-[var(--grass-light)]">MC</span>
        </motion.h1>
          <motion.p
          {...item(2)}
          className="mt-6 max-w-xl text-pretty font-pixel text-xs leading-[1.8] [text-shadow:2px_2px_0_var(--ink)] sm:text-sm sm:leading-[1.8]"
        >
          Your world. Your adventure. Your story.
        </motion.p>
          <motion.p {...item(3)} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white [text-shadow:1px_1px_0_var(--ink)] sm:text-lg">
          An <strong className="font-extrabold">{SITE.gameMode}</strong> Minecraft server for Java and Bedrock players. Earn money,
          grow your wealth and play together on any platform.
        </motion.p>
          <motion.div {...item(4)} className="mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4 md:justify-start">
          <a href="#server-ip" className="mc-btn mc-green"><Pickaxe size={16} aria-hidden />START PLAYING</a>
          <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className="mc-btn mc-stone">JOIN DISCORD</a>
        </motion.div>
          <motion.div {...item(5)} className="mt-6 w-full" id="server-ip"><ServerIP /></motion.div>
        </div>
      </div>
    </section>
  );
}

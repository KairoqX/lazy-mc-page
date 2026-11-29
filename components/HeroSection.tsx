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
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16">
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
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/30 to-black/55" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-24 pt-10 text-center text-white">
        <motion.p {...item(0)} className="font-pixel text-xs text-[#ffd84d] sm:text-sm">WELCOME TO</motion.p>
        <motion.h1 {...item(1)} className="mt-4 font-pixel text-5xl leading-none text-[var(--beige)] [text-shadow:4px_4px_0_#1f2a1c] sm:text-7xl md:text-8xl">
          LAZY <span className="text-[#9be36b]">MC</span>
        </motion.h1>
        <motion.p {...item(2)} className="mt-6 font-pixel text-xs leading-relaxed sm:text-sm [text-shadow:2px_2px_0_#1f2a1c]">
          Your world. Your adventure. Your story.
        </motion.p>
        <motion.p {...item(3)} className="mt-4 max-w-xl text-balance text-base text-white/90 sm:text-lg">
          Take a break from the ordinary and discover a world built for adventure, creativity and community.
        </motion.p>
        <motion.div {...item(4)} className="mt-8 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row">
          <a href="#server-ip" className="mc-btn mc-green"><Pickaxe size={16} aria-hidden />START PLAYING</a>
          <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className="mc-btn mc-stone">JOIN DISCORD</a>
        </motion.div>
        <motion.div {...item(5)} className="mt-8 w-full" id="server-ip"><ServerIP /></motion.div>
      </div>
    </section>
  );
}

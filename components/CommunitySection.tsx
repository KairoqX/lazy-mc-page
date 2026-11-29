import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/config";

export default function CommunitySection() {
  return (
    <section id="community" className="relative isolate overflow-hidden border-y-4 border-[var(--ink)] py-28 text-center text-white">
      <Image
        src={IMAGES.sunset.src}
        alt={IMAGES.sunset.alt}
        fill
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: IMAGES.sunset.position }}
      />
      <div className="absolute inset-0 -z-10 bg-black/45" />
      <div className="mx-auto max-w-2xl px-4">
        <h2 className="font-pixel text-xl leading-relaxed [text-shadow:3px_3px_0_#1f2a1c] sm:text-3xl">YOUR NEXT ADVENTURE STARTS HERE</h2>
        <p className="mt-5 text-lg">Join the Lazy MC community and meet fellow adventurers.</p>
        <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer" className="mc-btn mc-green mt-8">
          <MessageCircle size={16} aria-hidden />JOIN OUR DISCORD
        </a>
      </div>
    </section>
  );
}

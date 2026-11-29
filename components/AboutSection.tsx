import Image from "next/image";
import { IMAGES } from "@/lib/images";

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2 md:gap-12 md:py-24">
      <div className="text-center md:text-left">
        <h2 className="font-pixel text-2xl leading-snug text-[var(--forest)] sm:text-3xl">ECONOMY SURVIVAL</h2>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed md:mx-0">
          Lazy MC is a Minecraft Economy Survival server. You still gather resources, build and explore like in regular
          survival, but money is part of the game: earn it, spend it and grow your wealth along the way.
        </p>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed md:mx-0">
          Java and Bedrock players join the same server, so you can play with friends on any platform.
        </p>
      </div>
      <div className="mc-panel overflow-hidden p-0">
        <div className="relative aspect-[3/2] w-full">
          <Image
            src={IMAGES.about.src}
            alt={IMAGES.about.alt}
            fill
            sizes="(min-width: 1152px) 560px, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
            // The source file has a solid black strip down its right edge (about 15% of the width).
            // Zooming from the left edge crops it out without touching the original image.
            style={{ objectPosition: IMAGES.about.position, transform: "scale(1.2)", transformOrigin: "left center" }}
          />
        </div>
        <div className="dirt-tex h-4" aria-hidden />
      </div>
    </section>
  );
}

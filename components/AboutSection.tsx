import Image from "next/image";
import { IMAGES } from "@/lib/images";

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-24 md:grid-cols-2">
      <div className="text-center md:text-left">
        <h2 className="font-pixel text-2xl leading-snug text-[var(--forest)] sm:text-3xl">A WORLD OF OPPORTUNITY</h2>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed md:mx-0">
          Lazy MC is a Java + Bedrock economy server. Earn money, trade with other players, start your own
          business and climb the ranks, together with friends on any platform.
        </p>
      </div>
      <div className="mc-panel overflow-hidden p-0">
        <div className="relative aspect-[3/2] w-full">
          <Image
            src={IMAGES.about.src}
            alt={IMAGES.about.alt}
            fill
            sizes="(min-width: 768px) 576px, 100vw"
            className="object-cover"
            style={{ objectPosition: IMAGES.about.position }}
          />
        </div>
        <div className="dirt-tex h-4" aria-hidden />
      </div>
    </section>
  );
}

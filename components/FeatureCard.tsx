import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import type { SiteImage } from "@/lib/images";

type Props = { icon: LucideIcon; title: string; text: string; image: SiteImage };

export default function FeatureCard({ icon: Icon, title, text, image }: Props) {
  return (
    <article className="mc-panel overflow-hidden transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[3/2] w-full border-b-4 border-[var(--ink)]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 360px, 100vw"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
        <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center border-4 border-[var(--ink)] bg-[var(--grass)] text-white">
          <Icon size={22} aria-hidden />
        </span>
      </div>
      <div className="p-6 text-center md:text-left">
        <h3 className="font-pixel text-sm text-[var(--forest)]">{title}</h3>
        <p className="mt-3 leading-relaxed">{text}</p>
      </div>
    </article>
  );
}

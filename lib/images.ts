// Single source of truth for site imagery. To go live, drop a licensed screenshot into
// public/images/ (same filename, or update `src`) and fill in the matching entry in
// public/images/ATTRIBUTION.md. `placeholder: true` shows only in the attribution check.
export type SiteImage = { src: string; alt: string; position: string; placeholder: boolean };

export const IMAGES = {
  hero: { src: "/images/hero.jpg", alt: "Nova Skins, Wallpaper created by Zoe Khoumri", position: "center 60%", placeholder: true },
  about: { src: "/images/about-survival-base.jpg", alt: "A Minecraft survival base in a green valley", position: "center", placeholder: true },
  survival: { src: "/images/feature-survival-forest.jpg", alt: "Minecraft oak and spruce forest with a survival base", position: "center", placeholder: true },
  community: { src: "/images/feature-community-village.jpg", alt: "A Minecraft multiplayer village", position: "center", placeholder: true },
  adventure: { src: "/images/feature-adventure-mountains.jpg", alt: "Mountain landscape in Minecraft", position: "center", placeholder: true },
  sunset: { src: "/images/devloper.jpg", alt: "Minecraft landscape at sunset", position: "center", placeholder: true },
} satisfies Record<string, SiteImage>;

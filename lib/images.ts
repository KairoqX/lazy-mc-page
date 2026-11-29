// Single source of truth for site imagery. Credits live on the /credits page.
export type SiteImage = { src: string; alt: string; position: string };

export const IMAGES = {
  hero: { src: "/images/hero.jpg", alt: "Minecraft skins standing together in a blocky world", position: "center 60%" },
  about: { src: "/images/about-survival-base.jpg", alt: "A Minecraft character reading in a cozy, lamp-lit library", position: "center" },
  survival: { src: "/images/feature-survival-forest.jpg", alt: "Minecraft builds and a torch in warm light", position: "center" },
  community: { src: "/images/feature-community-village.jpg", alt: "Minecraft players gathered together", position: "center" },
  adventure: { src: "/images/feature-adventure-mountains.jpg", alt: "Minecraft players exploring a blocky landscape", position: "center" },
  sunset: { src: "/images/devloper.jpg", alt: "A Minecraft character reading in a cozy, lamp-lit library", position: "center" },
} satisfies Record<string, SiteImage>;

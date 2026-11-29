// Image credits shown on /credits.
//
// `sourceUrl` and `license` are deliberately left out: public/images/ATTRIBUTION.md (which was
// expected to hold the original URLs and licence terms) is not part of this project, and these
// values must not be guessed. The /credits page shows "Needs verification" until they are filled in.
// To add them, set `sourceUrl: "https://..."` and `license: "..."` on the matching entry.
export type Credit = {
  where: string;
  usedFor: string;
  creator: string;
  source: string;
  image: string;
  alt: string;
  sourceUrl?: string;
  license?: string;
};

export const CREDITS: Credit[] = [
  {
    where: "Hero section wallpaper",
    usedFor: "The homepage hero background, and cropped versions of it on the three feature cards.",
    creator: "Zoe Khoumri",
    source: "Nova Skin / Nova Wallpapers",
    image: "/images/hero.jpg",
    alt: "Hero wallpaper: three Minecraft skins standing together in a blocky world",
  },
  {
    where: "Bottom-section wallpaper",
    usedFor: "The “Your next adventure starts here” banner, and a cropped version of it in the About section.",
    creator: "icrdr",
    source: "Nova Wallpapers",
    image: "/images/devloper.jpg",
    alt: "Bottom-section wallpaper: a Minecraft character reading in a lamp-lit library",
  },
];

// Central, editable site configuration. Everything marked PLACEHOLDER must be replaced before launch.
export const SITE = {
  name: "Lazy MC",
  // PLACEHOLDER: not a confirmed real server address.
  serverIp: "play.lazymc.net",
  // Official Lazy MC Discord invite. Used by every Discord link on the site.
  discordUrl: "https://discord.gg/dxqdxG9Xq",
  gameMode: "Survival",
  edition: "Java Edition",
} as const;

// PLACEHOLDER status until a real API (e.g. mcstatus.io) is wired up. Never shown as live.
export const STATUS_PLACEHOLDER = {
  isLive: false as boolean,
  online: null as number | null,
  max: null as number | null,
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rules", href: "/rules" }, // create app/rules/page.tsx or change this link
  ] as const;

// Central, editable site configuration.
export const SITE = {
  name: "Lazy MC",
  javaIp: "lazymc.skilloraclouds.site:25608",
  bedrockIp: "lazymc.skilloraclouds.site",
  bedrockPort: "25649",
  // Official Lazy MC Discord invite. Used by every Discord link on the site.
  discordUrl: "https://discord.gg/dxqdxG9Xq",
  gameMode: "Economy",
  edition: "Java + Bedrock",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rules", href: "/rules" }, // create app/rules/page.tsx or change this link
] as const;

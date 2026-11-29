// Central, editable site configuration.
export const SITE = {
  name: "Lazy MC",
  javaIp: "lazymc.skilloraclouds.site:25608",
  bedrockIp: "lazymc.skilloraclouds.site",
  bedrockPort: "25649",
  // Official Lazy MC Discord invite. Used by every Discord link on the site.
  discordUrl: "https://discord.gg/dxqdxG9Xq",
  gameMode: "Economy Survival",
  edition: "Java + Bedrock",
} as const;

// "/#id" (not "#id") so the links also work from other pages such as /credits.
// The previous "Rules" link pointed at /rules, which does not exist, so it was
// removed. Add it back here once app/rules/page.tsx exists.
export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
] as const;

import { cacheLife } from "next/cache";

// With `cacheComponents: true`, reading the current time during prerender is
// blocked unless the read happens inside a cache scope (or behind a dynamic
// boundary). `"use cache"` lets the year be computed once at build/revalidate
// time and baked into the static shell, so the homepage stays fully prerendered.
// "days" keeps the cache entry long-lived enough to be included in the shell
// (very short lifetimes are treated as dynamic) while still refreshing in time
// for New Year.
export default async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

// Boost X entry program: copies POSTS.json to the output directory as
// posts.counts.json so the house can read the entry's post list.
// Runs with Node 22+, standard library only, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
const listed = Array.isArray(parsed.posts)
  ? parsed.posts.filter((p): p is string => typeof p === "string")
  : [];
// Keep only well-formed X post addresses, de-duplicated, at most four:
// the entry names 1-4 posts, and a malformed or repeated address would
// only fail the house's read of the list.
const seen = new Set<string>();
const posts: string[] = [];
for (const url of listed) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) continue;
  if (seen.has(url)) continue;
  seen.add(url);
  posts.push(url);
  if (posts.length === 4) break;
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "posts.counts.json"),
  JSON.stringify({ posts, count: posts.length }, null, 2) + "\n",
  "utf8",
);
console.log(`wrote ${posts.length} post(s) to posts.counts.json`);

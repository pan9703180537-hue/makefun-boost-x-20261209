// Boost X entry program: copies POSTS.json to the output directory as
// posts.counts.json so the house can read the entry's post list.
// Runs with Node 22+, standard library only, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
const posts = Array.isArray(parsed.posts)
  ? parsed.posts.filter((p): p is string => typeof p === "string")
  : [];

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "posts.counts.json"),
  JSON.stringify({ posts, count: posts.length }, null, 2) + "\n",
  "utf8",
);
console.log(`wrote ${posts.length} post(s) to posts.counts.json`);

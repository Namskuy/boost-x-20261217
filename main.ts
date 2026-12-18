// Boost X 20261217 entrypoint.
// Reads POSTS.json beside this entry, checks it lists 1-4 distinct X
// status URLs from one handle, then copies it byte-for-byte to output.
// Deterministic: no network, no timestamps, no randomness — the same
// POSTS.json always produces byte-identical output for the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const HOSTS = new Set(["x.com", "www.x.com", "twitter.com", "www.twitter.com"]);
const STATUS_PATH = /^\/([^/]+)\/status\/(\d+)\/?$/;

function fail(reason: string): never {
  console.error(`boost-x-20261217: ${reason}`);
  process.exit(1);
}

function parseStatus(raw: unknown, index: number) {
  if (typeof raw !== "string" || raw.length === 0) {
    fail(`posts[${index}] must be a non-empty string`);
  }
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    fail(`posts[${index}] is not a valid URL: ${raw}`);
  }
  if (!HOSTS.has(url.hostname.toLowerCase())) {
    fail(`posts[${index}] is not an x.com/twitter.com URL: ${raw}`);
  }
  const match = STATUS_PATH.exec(url.pathname);
  if (match === null) fail(`posts[${index}] is not a status URL: ${raw}`);
  return { handle: match[1].toLowerCase(), statusId: match[2] };
}

function main(): void {
  const sourcePath = join(botDir, "POSTS.json");
  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch (error) {
    fail(`cannot read ${sourcePath}: ${(error as Error).message}`);
  }
  let document: unknown;
  try {
    document = JSON.parse(raw.toString("utf8"));
  } catch (error) {
    fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  }
  const posts = (document as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) fail('POSTS.json must have a "posts" array');
  if (posts.length < 1 || posts.length > 4) {
    fail(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  let handle: string | null = null;
  posts.forEach((post, index) => {
    const parsed = parseStatus(post, index);
    if (handle === null) handle = parsed.handle;
    else if (parsed.handle !== handle) {
      fail(`all posts must share one handle; posts[${index}] is @${parsed.handle}`);
    }
    if (seen.has(parsed.statusId)) fail(`duplicate post (status ${parsed.statusId})`);
    seen.add(parsed.statusId);
  });
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
  console.log(`boost-x-20261217: validated ${posts.length} post(s), copied POSTS.json`);
}

main();

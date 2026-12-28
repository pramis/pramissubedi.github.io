// Creates a draft: npm run new "My post title"  |  npm run new:doc "My doc title"
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import hugoPath from "hugo-extended";

const [section, ...words] = process.argv.slice(2);
const title = words.join(" ").trim();
if (!title) {
  console.error('Give the post a title:  npm run new "My post title"');
  process.exit(1);
}

const slug = title
  .normalize("NFKD")
  .replace(/[\u0300-\u036f'’]/g, "") // é -> e, don't -> dont
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");
if (!slug) {
  console.error("The title needs at least one letter (a-z) or number, for the web address.");
  process.exit(1);
}

const file = `content/${section}/${slug}/index.md`;
if (existsSync(file)) {
  console.error(`${file} already exists. Pick another title or edit that file.`);
  process.exit(1);
}

// The archetype reads the exact title from this variable, so punctuation and capitals survive.
const { status } = spawnSync(await hugoPath(), ["new", "content", file], {
  stdio: ["inherit", "ignore", "inherit"],
  env: { ...process.env, HUGO_NEW_TITLE: title },
});
if (status !== 0) process.exit(status ?? 1);

console.log(`\nCreated ${file}\n\n  1. Preview:  npm run dev\n  2. Publish:  set "draft: false", commit and push\n`);

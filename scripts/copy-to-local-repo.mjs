#!/usr/bin/env node
// Tries the package in a real consumer without publishing anything.
// Copies this package's dist/ + package.json straight into a sibling
// repo's node_modules/@santander/design-system, overwriting whatever
// `npm install` put there -- lets you `npm run build` here, reload the
// consumer app, and see the change immediately, instead of bumping a
// version and publishing just to find out the export shape was wrong.
//
// Usage: node scripts/copy-to-local-repo.mjs <path-to-consumer-repo>
//   node scripts/copy-to-local-repo.mjs ../crudita-frontend
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

const consumerPath = process.argv[2];
if (!consumerPath) {
  console.error(
    "Usage: node scripts/copy-to-local-repo.mjs <path-to-consumer-repo>",
  );
  process.exit(1);
}

const consumerRoot = resolve(process.cwd(), consumerPath);
if (!existsSync(join(consumerRoot, "package.json"))) {
  console.error(`${consumerRoot} doesn't look like a repo (no package.json).`);
  process.exit(1);
}

const dest = join(consumerRoot, "node_modules", ...pkg.name.split("/"));
mkdirSync(dest, { recursive: true });
cpSync(join(root, "dist"), join(dest, "dist"), { recursive: true });
writeFileSync(join(dest, "package.json"), JSON.stringify(pkg, null, 2));

console.log(`Copied ${pkg.name}@${pkg.version} (dist/ + package.json) into:`);
console.log(`  ${dest}`);
console.log(
  "Remember: this gets overwritten by the next real `npm install` there.",
);

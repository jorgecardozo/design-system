#!/usr/bin/env node
// pre-push, warn-only: a quick local heads-up if package.json#version
// already exists on CodeArtifact (would 409 on `npm publish` later).
// Deliberately non-blocking here -- it depends on this machine already
// being logged in (`npm run co:login`), and that token expires in ~12h,
// so a stale/missing login must never block an unrelated push. The
// real, blocking version of this same check lives in the CI buildspec
// (see docs/publishing.md), which always has a fresh login and runs
// right before `npm publish` -- this one is just an earlier, friendlier
// warning so you're not surprised by a CI failure 10 minutes later.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

try {
  const versions = execSync(`npm view ${pkg.name} versions --json`, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  const published = JSON.parse(versions);
  const list = Array.isArray(published) ? published : [published];
  if (list.includes(pkg.version)) {
    console.warn(
      `Heads up: ${pkg.name}@${pkg.version} is already published on CodeArtifact. ` +
        "`npm publish` will fail in CI until this is bumped (run `npm run release`).",
    );
  }
} catch {
  // Offline, not logged in (`npm run co:login` token expired), or the
  // package doesn't exist yet (first-ever publish) -- any of these is
  // fine to just skip past locally; CI's own check is the one that
  // actually blocks.
}

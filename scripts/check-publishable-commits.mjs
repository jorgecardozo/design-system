#!/usr/bin/env node
// Gate for `npm run release`: aborts the version bump when there is
// nothing worth publishing yet. Without this, an empty `feat:`-less
// batch of chore/docs/refactor commits would still get bumped and
// tagged -- a published version with no actual change for consumers,
// and one more tag commit-and-tag-version has to climb past next time.
import { execSync } from "node:child_process";

const PUBLISHABLE_TYPES = ["feat", "fix", "perf", "revert"];
const BREAKING_MARKERS = ["!:", "BREAKING CHANGE"];

function run(command) {
  return execSync(command, { encoding: "utf8" }).trim();
}

function lastTag() {
  try {
    return run("git describe --tags --abbrev=0");
  } catch {
    return null;
  }
}

const tag = lastTag();
const range = tag ? `${tag}..HEAD` : "HEAD";
const log = run(`git log ${range} --pretty=format:%s%n%b%x00`);
const commits = log
  .split("\0")
  .map((c) => c.trim())
  .filter(Boolean);

const hasPublishable = commits.some(
  (commit) =>
    PUBLISHABLE_TYPES.some(
      (type) => commit.startsWith(`${type}:`) || commit.startsWith(`${type}(`),
    ) || BREAKING_MARKERS.some((marker) => commit.includes(marker)),
);

if (!hasPublishable) {
  console.error(
    tag
      ? `No feat/fix/perf/BREAKING CHANGE commits since ${tag} -- nothing to release.`
      : "No feat/fix/perf/BREAKING CHANGE commits yet -- nothing to release.",
  );
  process.exit(1);
}

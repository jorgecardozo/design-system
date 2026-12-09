#!/usr/bin/env node
// pre-push gate. Three things it refuses to let slide:
//
// 1. Publishable commits (feat/fix/perf/BREAKING) since the last tag
//    that were never released -- pushing them now just means someone
//    has to remember to come back and run `npm run release` later,
//    easy to forget.
// 2. package.json#version bumped by hand without a matching tag --
//    breaks the commit<->tag traceability commit-and-tag-version is
//    supposed to guarantee (what shipped in v1.4.0, exactly).
// 3. HEAD on a branch other than main/master, UNLESS CI_RELEASE=1 is
//    set -- this is the fix for a real incident: a previous shared
//    library had `v2.17.0` tagged and pushed from a feature branch
//    that was never merged to main, so the tag existed but the
//    version was never actually published (CodeArtifact still only had
//    the prior release). The publish pipeline triggers off tags, not
//    branches, so a tag that only exists on a side branch is a tag
//    nobody's pipeline will ever see -- just as orphaned as not
//    tagging at all, but harder to notice.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

function run(command) {
  return execSync(command, { encoding: "utf8" }).trim();
}

function currentBranch() {
  return run("git rev-parse --abbrev-ref HEAD");
}

function lastTag() {
  try {
    return run("git describe --tags --abbrev=0");
  } catch {
    return null;
  }
}

function hasPublishableCommitsSince(tag) {
  const range = tag ? `${tag}..HEAD` : "HEAD";
  const log = run(`git log ${range} --pretty=format:%s%n%b%x00`);
  const commits = log
    .split("\0")
    .map((c) => c.trim())
    .filter(Boolean);
  return commits.some(
    (commit) =>
      ["feat", "fix", "perf", "revert"].some(
        (type) =>
          commit.startsWith(`${type}:`) || commit.startsWith(`${type}(`),
      ) ||
      commit.includes("BREAKING CHANGE") ||
      commit.includes("!:"),
  );
}

function versionAtTag(tag) {
  if (!tag) return null;
  try {
    const raw = run(`git show ${tag}:package.json`);
    return JSON.parse(raw).version;
  } catch {
    return null;
  }
}

const branch = currentBranch();
if (
  branch !== "main" &&
  branch !== "master" &&
  process.env.CI_RELEASE !== "1"
) {
  console.error(
    `Refusing to push from "${branch}": tags only get published off main/master. ` +
      "A tag pushed from a side branch can exist without ever reaching the publish " +
      "pipeline -- merge to main first, or set CI_RELEASE=1 if this really is a " +
      "deliberate release push from CI.",
  );
  process.exit(1);
}

const tag = lastTag();
const pkgVersion = JSON.parse(readFileSync("package.json", "utf8")).version;
const taggedVersion = versionAtTag(tag);

if (
  tag &&
  taggedVersion &&
  pkgVersion !== taggedVersion &&
  !tag.endsWith(`v${pkgVersion}`)
) {
  console.error(
    `package.json is at ${pkgVersion} but the last tag (${tag}) is for ${taggedVersion}. ` +
      "Looks like the version was bumped by hand instead of through `npm run release` -- " +
      "that breaks commit<->tag traceability. Run `npm run release` instead.",
  );
  process.exit(1);
}

if (hasPublishableCommitsSince(tag)) {
  console.error(
    tag
      ? `There are feat/fix/perf/BREAKING commits since ${tag} that were never released. Run \`npm run release\` first.`
      : "There are feat/fix/perf/BREAKING commits that were never released. Run `npm run release` first.",
  );
  process.exit(1);
}

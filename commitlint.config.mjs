export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Matches the existing shared-libs/shared-components convention:
    // short, scannable commit headers in CodeCommit's own PR/commit
    // list UI, which truncates long ones.
    "header-max-length": [2, "always", 120],
  },
};

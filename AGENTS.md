# AGENTS.md

Context file for AI agents working on **@santander/design-system** — the shared React component library for Santander Consumer frontend apps (Crudita, Lupita, and future apps). Read this first before making changes. Conventions here override generic best-practices.

---

## Project Overview

Internal library that centralizes reusable React components, design tokens (colors, radii, fonts, dark mode) and their Storybook documentation, so every frontend app consumes a single source of truth for UI. Published as a private npm package to **AWS CodeArtifact** (domain `sc-consumer`, repository `prendarios`, region `us-east-1`). There is no public registry and no other distribution channel.

This is a **library**, not an app: code here must be framework-portable (consumers use Next.js + React 19), SSR-safe, and free of app-specific business logic. UI-facing text may be in Argentine Spanish; code, comments and docs are in English/Spanish following the repo's existing style.

## Tech Stack

- **React 19** + **TypeScript** (strict)
- **TailwindCSS 4** with design-system tokens + `tw-animate-css`
- **Radix UI** primitives + shadcn-style wrappers
- **tsup** build → `dist/` (ESM `.mjs` + CJS `.js` + `.d.ts`)
- **Tailwind CLI** → `dist/style.css` (exported as `./style.css`)
- **Storybook 11** (`@storybook/react-vite`) for docs + interaction tests
- **Vitest** + Testing Library for unit tests
- **Biome** for lint + format (oxlint removed; Biome matches crudita-frontend)
- **pnpm** as package manager (pnpm-lock.yaml is the lockfile)
- **Husky + lint-staged** for git hooks

## Project Structure

```
src/
├── components/
│   ├── design-system/     # DS components (~40); each lives next to its .stories.tsx
│   │   └── data-table/    # DataTable module: column drag/drop, pinning, filters
│   └── ui/                # shadcn primitives (label, popover)
├── foundations/           # Design tokens: colors, radii, icons (+ .stories.tsx / .mdx)
├── lib/                   # Internal helpers (utils, cookies, filter-state, ui-labels)
├── mocks/                 # Mock data for stories and demos
├── types/                 # Global exported types
├── assets/icons/          # SVG icons
├── index.css              # Token/theme CSS (entry of build:css)
└── index.ts               # Package entry point — every public export goes through here
```

Conventions:

- One component per file, PascalCase file names; every component ships a sibling `*.stories.tsx`.
- Public API is `src/index.ts` only — if a component isn't exported there, it isn't part of the contract.
- `sideEffects: ["**/*.css"]` — keep style imports explicit, don't add side-effectful modules.
- `files: ["dist"]` — nothing outside `dist/` reaches consumers. Source `.css` is copied into `dist/style.css` by `build:css`.

## Git Workflow (lupita convention)

- **Branch**: `type/PROJ-123-description-kebab` or `PROJ-123-description-kebab`; `type` ∈ `feat|fix|hotfix|chore|update|refactor`.
- **Commit**: `<type>: PROJ-123 <message>` — commit type must match the branch prefix when present.
- Enforced by hooks (`.husky/`): `commit-msg` → `scripts/validate-commit-msg.js`, `pre-commit` → lint-staged (Biome) + `scripts/validate-branch.sh`, `pre-push` → `pnpm test`.
- No conventional-commit tooling (commitlint/commitizen/commit-and-tag-version were removed). Versioning is a **manual human decision**, same as lupita-frontend.

## Versioning & Publishing

1. Bump `version` in `package.json` inside a release commit (e.g. `chore: PROJ-XXXX Release 1.3.0`).
2. Create an annotated tag pointing at that commit: `git tag -a v1.3.0 -m '<release notes>'`, then `git push --follow-tags`.
3. Publish: `pnpm deploy` (runs `install --frozen-lockfile` → `build` → `publish`). Requires an active CodeArtifact login: `pnpm run co:login` (token lasts ~12h; re-run on 401).
4. `buildspec.yml` is the reference for a future `design-system-publish` pipeline: it verifies `git describe --exact-match == v$(version)` before `npm publish`, so a pipeline only ever publishes a real release tag.
- Tag ↔ `package.json` version must always match; never tag a version that doesn't equal `package.json#version`.

## Commands

```bash
pnpm install          # deps + husky hooks
pnpm dev              # vite sandbox
pnpm storybook        # Storybook on :6006
pnpm build-storybook  # static Storybook → storybook-static/
pnpm lint             # biome check
pnpm format           # biome format --write
pnpm typecheck        # tsc -b --noEmit
pnpm test             # vitest run
pnpm build            # typecheck + tsup + tailwind css → dist/
pnpm deploy           # install --frozen-lockfile + build + publish (needs co:login)
pnpm co:login         # aws codeartifact login (domain sc-consumer, repo prendarios)
```

## Code Style

- Biome is the only linter/formatter — run `pnpm lint` / `pnpm format`; lint-staged runs Biome on staged `*.{ts,tsx}` automatically.
- Components: function components, PascalCase; props typed via a `*Props` interface; prefer composition over boolean prop explosion.
- Styling: Tailwind classes via `clsx`/`tailwind-merge` (`cn` in `src/lib/utils.ts`); theme values come from tokens in `index.css`/foundations, never hardcoded hex.
- Dark mode via `next-themes` + token variants — every new styled component must render correctly in both modes.
- Keep comments sparse; no explanatory comments unless the code is non-obvious.
- No app-specific imports: nothing may import from Next.js app code, `pages/`, or consumer repos. `next`/`react`/`react-dom` are `peerDependencies`.

## Testing

- `pnpm test` (vitest run) — must pass before pushing (enforced by pre-push).
- New component or behavior change → add/update its test and its story.
- Story tests: `npx storybook tools test run [files...]` or `--changed` for affected stories.

## Do's and Don'ts

- DO export every public component from `src/index.ts`.
- DO keep `dist/` out of git (build artifact).
- DO test light + dark mode before shipping visual changes.
- DON'T add dependencies lightly — this package is bundled into every consumer; prefer peers/devDeps and treeshake-friendly code.
- DON'T commit `storybook-static/`, `dist/`, or secrets.
- DON'T edit `package.json#version` outside a release commit.
- DON'T publish from an untagged tree — the tag `v<version>` must exist and match `package.json` before `pnpm deploy`.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

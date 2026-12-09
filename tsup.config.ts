import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  // No code-splitting: one consumer importing one Button shouldn't make
  // bundlers juggle shared chunks across every app that depends on this
  // package differently. A flat esm+cjs pair is simpler to reason about
  // for a component library this size.
  splitting: false,
  // react/react-dom: peerDependencies (see package.json) -- bundling
  // them here would duplicate React in every consumer, the classic
  // "Invalid hook call" bug when two React copies disagree.
  //
  // next/navigation, next/link, next/image: Sidebar, Breadcrumb,
  // CreateButton, DataTable, FilterChips, FormPageLayout and
  // UnifiedFilterBar import these directly (both real consumer apps,
  // crudita-frontend and lupita-frontend, are Next.js). `next` is a
  // peerDependency for the same reason react/react-dom are -- a
  // consumer's own Next.js app must supply the real implementation,
  // never a bundled copy. tsconfig.build.json (not tsconfig.app.json)
  // is what makes this actually work: it's the one WITHOUT the
  // next/*-to-mock path overrides Storybook's dev build uses.
  external: [
    "react",
    "react-dom",
    "next/navigation",
    "next/link",
    "next/image",
  ],
  treeshake: true,
  tsconfig: "./tsconfig.build.json",
  // The CSS build (Tailwind CLI, not tsup) runs separately -- see
  // package.json's build:css script and its own comment for why.
});

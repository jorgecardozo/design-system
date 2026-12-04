import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  // Serves public/ at the root URL -- page-header.tsx's own flame
  // watermark references /images/santander-flame-watermark.png as an
  // absolute path (a CSS url(), not an import Vite's module graph would
  // otherwise resolve), same as crudita-frontend's own public/ dir.
  staticDirs: ["../public"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    // Adds a toolbar control: pick :hover/:focus/:focus-visible/:active/
    // :visited and it applies live to whichever story is open, no extra
    // story or play() function needed per component.
    "storybook-addon-pseudo-states",
  ],
  framework: "@storybook/react-vite",
  // Storybook 11 moved sidebar sorting here (storySorts, in main.ts) --
  // the classic parameters.options.storySort in preview.tsx is no longer
  // honored. Pins: orient yourself (Introduction), learn the tokens
  // (Foundations), then the components built from them (Components,
  // grouped the way the real app's own folders read -- things that
  // trigger an action, inputs you type into, feedback, overlays, data
  // display, layout).
  storySorts: [
    (a, b) => {
      const rank = (title: string) => {
        if (title === "Introduction") return 0;
        if (title.startsWith("Foundations/Colors")) return 10;
        if (title.startsWith("Foundations/Typography")) return 11;
        if (title.startsWith("Foundations/Radii")) return 12;
        if (title.startsWith("Foundations/Icons")) return 13;
        if (title.startsWith("Components/Actions")) return 19;
        if (title.startsWith("Components/Inputs")) return 20;
        if (title.startsWith("Components/Feedback")) return 21;
        if (title.startsWith("Components/Overlays")) return 22;
        if (title.startsWith("Components/Data Display")) return 23;
        if (title.startsWith("Components/Layout")) return 24;
        return 99;
      };
      const ra = rank(a.title ?? "");
      const rb = rank(b.title ?? "");
      return ra !== rb ? ra - rb : (a.title ?? "").localeCompare(b.title ?? "");
    },
  ],
});

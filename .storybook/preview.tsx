import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import "../src/index.css";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    backgrounds: {
      options: {
        light: { name: "light", value: "#ffffff" },
        dark: { name: "dark", value: "#101820" },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "light" },
  },
  decorators: [
    // Toggles the SAME .dark class crudita-frontend's next-themes setup
    // does -- every component reads its colors off that class, not off a
    // separate Storybook-only theme.
    (Story, context) => {
      const isDark = context.globals.backgrounds?.value === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      return <Story />;
    },
  ],
});

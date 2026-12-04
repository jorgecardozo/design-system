import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Sidebar } from "./sidebar";
import { ThemeProvider } from "./theme-provider";

const meta = {
  title: "Components/Layout/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  // Needs real viewport height to read as a sidebar at all -- the
  // collapsed-vs-hover-expanded rail behavior (its whole reason for
  // being a story worth looking at) only shows up with room to hover
  // into. decorators, not a parameters.layout tweak: ThemeProvider has
  // to wrap every story here too, since useTheme() (the dark/light
  // toggle at the bottom) throws without one.
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div className="h-[700px] bg-background">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  args: { onSignOut: fn() },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Collapsed to an icon rail by default -- hover over it (or focus into
 * it) to see it expand. */
export const Playground: Story = {
  args: {
    user: { name: "Jorge Cardozo", email: "jorge.cardozo@santander.com.ar" },
  },
};

/** No signed-in user -- the avatar/name/email block at the bottom simply
 * doesn't render, same as a session that failed to resolve server-side. */
export const LoggedOut: Story = {
  args: { user: null },
};

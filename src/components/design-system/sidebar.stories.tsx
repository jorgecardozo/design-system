import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { fn } from "storybook/test";
import { Sidebar } from "./sidebar";
import { ThemeProvider } from "./theme-provider";

// Sidebar's own props are `user: SessionUser | null` (a nested object)
// and `onSignOut?: () => void` (a function) -- neither gets a usable
// Controls widget on its own (Storybook can't edit a sub-field of a
// nested object, and a function is Actions' job, not Controls'). This
// extends the real prop type with flat, genuinely-editable userName/
// userEmail args instead, composed back into the real `user` object
// inside render -- same useArgs pattern Combobox/Select/DatePicker's
// own stories use for the same reason.
type SidebarStoryArgs = ComponentProps<typeof Sidebar> & {
  userName: string;
  userEmail: string;
};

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
  args: {
    // render below always derives the real `user` object from
    // userName/userEmail itself -- this is only here to satisfy
    // SidebarStoryArgs' required `user` field on the Story type.
    user: null,
    userName: "Jorge Cardozo",
    userEmail: "jorge.cardozo@santander.com.ar",
    onSignOut: fn(),
  },
  argTypes: {
    userName: { control: "text" },
    userEmail: { control: "text" },
    user: { table: { disable: true } },
  },
} satisfies Meta<SidebarStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Collapsed to an icon rail by default -- hover over it (or focus into
 * it) to see it expand. */
export const Playground: Story = {
  render: (args) => (
    <Sidebar
      user={{ name: args.userName, email: args.userEmail }}
      onSignOut={args.onSignOut}
    />
  ),
};

/** No signed-in user -- the avatar/name/email block at the bottom simply
 * doesn't render, same as a session that failed to resolve server-side. */
export const LoggedOut: Story = {
  render: (args) => <Sidebar user={null} onSignOut={args.onSignOut} />,
};

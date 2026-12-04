import type { Meta, StoryObj } from "@storybook/react-vite";
import { CreateButton } from "./create-button";

const meta = {
  title: "Components/Actions/CreateButton",
  component: CreateButton,
  tags: ["autodocs"],
} satisfies Meta<typeof CreateButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// No real call site in crudita-frontend today -- every list page's own
// "Nuevo" button (points-of-sale/page.tsx, officers/page.tsx) inlines
// the same Button+Plus+Link JSX this wraps instead of using this
// component. Kept here as a documented, ready-to-use primitive for the
// next one of those that needs it, not as "here's where it's used".
export const Playground: Story = {
  args: { href: "#", label: "Nuevo" },
};

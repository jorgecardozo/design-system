import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonSkeleton } from "./button-skeleton";

const meta = {
  // Same category as Button (Components/Actions) -- this is just its
  // loading placeholder, not a form input either.
  title: "Components/Actions/ButtonSkeleton",
  component: ButtonSkeleton,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
  },
} satisfies Meta<typeof ButtonSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { size: "default" },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonSkeleton size="xs" />
      <ButtonSkeleton size="sm" />
      <ButtonSkeleton size="default" />
      <ButtonSkeleton size="lg" />
      <ButtonSkeleton size="icon" />
    </div>
  ),
};

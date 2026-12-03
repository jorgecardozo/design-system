import type { Meta, StoryObj } from "@storybook/react-vite";
import { UserRoundCog } from "lucide-react";
import { Avatar } from "./avatar";

const meta = {
  title: "Design System/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["square", "circle"] },
    color: { control: "select", options: ["default", "primary", "muted"] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    size: "lg",
    children: "AM",
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-3">
      <Avatar size="sm">AM</Avatar>
      <Avatar size="md">AM</Avatar>
      <Avatar size="lg">AM</Avatar>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar color="default">AM</Avatar>
      <Avatar color="primary" className="shadow-sm">
        C
      </Avatar>
      <Avatar color="muted" shape="circle">
        JC
      </Avatar>
    </div>
  ),
};

/** The "Supervisor/Oficial vigente" chip -- an icon, not initials. */
export const WithIcon: Story = {
  render: () => (
    <Avatar size="sm">
      <UserRoundCog className="size-4" />
    </Avatar>
  ),
};

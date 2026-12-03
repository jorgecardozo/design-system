import type { Meta, StoryObj } from "@storybook/react-vite";
import { UserRoundCog } from "lucide-react";
import { Avatar } from "./avatar";
import { Typography } from "./typography";

const meta = {
  title: "Components/Data Display/Avatar",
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

/** officers/[id] and points-of-sale/[id]'s own detail header: the record's
 * identity badge (initials, lg, default color) next to its title block. */
export const DetailHeaderIdentity: Story = {
  render: () => (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
      <Avatar size="lg">AS</Avatar>
      <div>
        <Typography variant="caption">Punto de venta</Typography>
        <Typography variant="h2" className="mt-0.5">
          Automotores del Sur S.A.
        </Typography>
      </div>
    </div>
  ),
};

/** Same detail header's "Oficial/Supervisor vigente" chip -- icon, sm,
 * default color, paired with its two-line label. */
export const VigenteChip: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <UserRoundCog className="size-4" />
      </Avatar>
      <div>
        <Typography variant="caption" className="block">
          Oficial vigente
        </Typography>
        <Typography variant="body2">Juan Pérez</Typography>
      </div>
    </div>
  ),
};

/** sidebar.tsx's two real uses: the brand mark (md, primary, square,
 * shadow) and the signed-in user chip (sm, muted, circle). */
export const SidebarMarks: Story = {
  render: () => (
    <div className="flex items-center gap-6 rounded-xl bg-sidebar p-4">
      <Avatar size="md" color="primary" className="shadow-sm">
        C
      </Avatar>
      <Avatar size="sm" shape="circle" color="muted">
        JC
      </Avatar>
    </div>
  ),
};

/** DetailHeaderIdentity's same layout while officer/pos data hasn't
 * loaded yet -- the avatar holds its size/shape, just pulsing. */
export const Skeleton: Story = {
  render: () => (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
      <Avatar size="lg" skeleton />
      <div className="space-y-2">
        <div className="h-3 w-24 animate-pulse rounded bg-muted" />
        <div className="h-5 w-48 animate-pulse rounded bg-muted" />
      </div>
    </div>
  ),
};

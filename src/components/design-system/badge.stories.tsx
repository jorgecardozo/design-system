import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const meta = {
  title: "Components/Feedback/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "success",
        "neutral",
        "blue",
        "destructive",
        "outline",
        "ghost",
        "link",
      ],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: "success",
    children: "Activo",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Activo</Badge>
      <Badge variant="neutral">Inactivo</Badge>
      <Badge variant="blue">Automotores del Sur S.A.</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
    </div>
  ),
};

/** The real "Estado" column usage: success for active rows, neutral (not
 * a pale secondary) for inactive -- see badge.tsx's own comment on why. */
export const Estado: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge variant="success" className="min-w-20">
        Activo
      </Badge>
      <Badge variant="neutral" className="min-w-20">
        Inactivo
      </Badge>
    </div>
  ),
};

/** The same "Estado" cell while its row hasn't loaded yet. */
export const Skeleton: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge skeleton className="min-w-20" />
      <Badge skeleton className="min-w-20" />
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./skeleton";

const meta = {
  title: "Components/Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    className: "h-4 w-48",
  },
};

export const TableRow: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Skeleton className="h-4 flex-1" />
      <Skeleton className="h-4 flex-1 bg-muted/60" />
      <Skeleton className="h-4 flex-1 bg-muted/60" />
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { TableSkeleton } from "./table-skeleton";

const meta = {
  title: "Components/Feedback/TableSkeleton",
  component: TableSkeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof TableSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { rows: 5, columns: 5 },
};

/** page-skeleton.tsx's own usage -- a parent skeleton already renders
 * the title/actions row, so this one skips its own header. */
export const WithoutHeader: Story = {
  args: { rows: 4, columns: 4, withHeader: false },
};

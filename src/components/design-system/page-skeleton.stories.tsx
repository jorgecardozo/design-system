import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageSkeleton } from "./page-skeleton";

const meta = {
  title: "Components/Feedback/PageSkeleton",
  component: PageSkeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof PageSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {},
};

/** points-of-sale/loading.tsx's own shape: a create-button placeholder
 * next to the filter toggle, wider table to match the real columns. */
export const WithCreateButton: Story = {
  args: { createButton: true, rows: 8, columns: 9 },
};

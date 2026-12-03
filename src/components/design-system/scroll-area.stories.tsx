import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea } from "./scroll-area";
import { Typography } from "./typography";

const meta = {
  title: "Design System/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Drop-in replacement for a plain `overflow-y-auto` div. Shows a bouncing chevron (clickable, scrolls to the end) whenever there's more content below the fold, and hides it once scrolled to the bottom.",
      },
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <div className="flex h-64 w-80 flex-col rounded-lg border">
      <ScrollArea className="space-y-3 p-4">
        {Array.from({ length: 20 }, (_, i) => (
          <Typography key={i} variant="body1">
            Línea de contenido {i + 1}
          </Typography>
        ))}
      </ScrollArea>
    </div>
  ),
};

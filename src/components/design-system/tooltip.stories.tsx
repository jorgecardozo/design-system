import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronsDown } from "lucide-react";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

const meta = {
  title: "Components/Feedback/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon">
          <ChevronsDown className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Desliza hacia abajo, hay más contenido</TooltipContent>
    </Tooltip>
  ),
};

/** sidebar.tsx's own usage: the full email on hover of its truncated label. */
export const OnTruncatedText: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="block w-40 truncate text-xs text-muted-foreground">
          jcardozoparedes@santanderconsumer.com.ar
        </span>
      </TooltipTrigger>
      <TooltipContent side="top">
        jcardozoparedes@santanderconsumer.com.ar
      </TooltipContent>
    </Tooltip>
  ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { ScrollArea } from "./scroll-area";
import { Typography } from "./typography";

const meta = {
  title: "Components/Layout/ScrollArea",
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
          // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list, never reordered or mutated
          <Typography key={i} variant="body1">
            Línea de contenido {i + 1}
          </Typography>
        ))}
      </ScrollArea>
    </div>
  ),
};

/** pos-form.tsx's real shape: a tall form inside a fixed-height panel
 * (the Sheet), scrolling under a sticky footer instead of the whole page
 * scrolling. */
export const InFormPanel: Story = {
  render: () => (
    <div className="flex h-96 w-96 flex-col rounded-lg border">
      <ScrollArea className="space-y-6 p-6">
        <div>
          <Typography variant="h3" className="mb-3">
            Datos
          </Typography>
          {Array.from({ length: 6 }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list, never reordered or mutated
            <Typography key={i} variant="body1" className="mb-2">
              Campo {i + 1}
            </Typography>
          ))}
        </div>
        <div>
          <Typography variant="h3" className="mb-3">
            Características
          </Typography>
          {Array.from({ length: 4 }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list, never reordered or mutated
            <Typography key={i} variant="body1" className="mb-2">
              Campo {i + 1}
            </Typography>
          ))}
        </div>
      </ScrollArea>
      <div className="flex shrink-0 justify-end gap-3 border-t bg-background p-4">
        <Button variant="secondary-outline">Cancelar</Button>
        <Button>Guardar</Button>
      </div>
    </div>
  ),
};

/** Content that fits without scrolling -- no indicator renders. */
export const NoOverflow: Story = {
  render: () => (
    <div className="flex h-64 w-80 flex-col rounded-lg border">
      <ScrollArea className="p-4">
        <Typography variant="body1">Todo el contenido entra.</Typography>
      </ScrollArea>
    </div>
  ),
};

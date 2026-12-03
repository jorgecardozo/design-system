import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";
import { Button } from "./button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";
import { Typography } from "./typography";

const meta = {
  title: "Components/Overlays/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Right-edge slide-over, resizable by dragging its left edge. modal={false} on purpose -- the table behind it stays clickable so selecting a different row swaps this panel's content instead of closing it first.",
      },
    },
  },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Editar</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <div className="flex items-center justify-between gap-2 pr-8">
            <SheetTitle>Puntos de Venta / Editar</SheetTitle>
            <div className="flex shrink-0 items-center gap-1.5">
              <Badge variant="blue">Automotores del Sur S.A.</Badge>
              <Badge variant="outline">Código 10001</Badge>
            </div>
          </div>
          <SheetDescription />
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          <Typography variant="body1">
            El contenido del formulario va acá.
          </Typography>
        </div>
      </SheetContent>
    </Sheet>
  ),
};

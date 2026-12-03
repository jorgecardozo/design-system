import type { Meta, StoryObj } from "@storybook/react-vite";
import { Eye } from "lucide-react";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Skeleton } from "./skeleton";

const meta = {
  title: "Components/Overlays/Dialog",
  component: Dialog,
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Ver información de versión</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Información de Versión</DialogTitle>
          <DialogDescription>
            Detalle de la versión desplegada actualmente.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="secondary-outline">Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** document-preview.tsx's own usage -- a wider max-w-4xl content area
 * showing pulsing skeleton rows while the document loads. */
export const DocumentPreview: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Eye className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="pr-8 text-sm font-medium">
            comprobante_domicilio.pdf
          </DialogTitle>
        </DialogHeader>
        <div className="relative h-80">
          <output
            aria-label="Cargando documento"
            aria-live="polite"
            className="absolute inset-0 block rounded-md border bg-card p-6"
          >
            <div className="flex h-full flex-col gap-4">
              <Skeleton className="h-6 w-2/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </output>
        </div>
      </DialogContent>
    </Dialog>
  ),
};

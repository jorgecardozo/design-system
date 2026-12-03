import type { Meta, StoryObj } from "@storybook/react-vite";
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

const meta = {
  title: "Design System/Dialog",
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

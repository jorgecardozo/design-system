import type { Meta, StoryObj } from "@storybook/react-vite";
import { Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";

const meta = {
  title: "Components/Overlays/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "ConfirmDialog's own underlying primitive -- used for every 'inhabilitar', 'eliminar documento', etc. confirmation across the app.",
      },
    },
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** ConfirmDialog's variant="destructive" -- inhabilitar, eliminar documento. */
export const Destructive: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive-outline">Inhabilitar</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Inhabilitar Punto de Venta</AlertDialogTitle>
          <AlertDialogDescription>
            ¿Está seguro que desea inhabilitar el punto de venta "Automotores
            del Sur S.A." (código 10001)?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90">
            Inhabilitar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** ConfirmDialog's default (non-destructive) variant -- confirmar asignación
 * de oficial/gerente/supervisor. AlertDialogAction keeps buttonVariants()'s
 * own default here (Santander red, white text), no className override. */
export const Default: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Asignar Oficial</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirmar Asignación de Oficial</AlertDialogTitle>
          <AlertDialogDescription>
            ¿Está seguro que desea asignar a "Juan Pérez" como oficial del punto
            de venta "Automotores del Sur S.A." (código 10001) a partir del
            01/12/2026?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction>Confirmar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** isPending=true -- the confirm button shows a spinner and both actions
 * disable, same as ConfirmDialog's own loading state. The label stays in
 * flow (invisible) so it alone sizes the button, and the spinner overlays
 * it absolutely -- same technique as Button's own `loading` prop -- so the
 * button doesn't visibly widen the moment it's clicked. */
export const Pending: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirmar Asignación de Oficial</AlertDialogTitle>
          <AlertDialogDescription>
            ¿Está seguro que desea asignar a "Juan Pérez" como oficial del punto
            de venta "Automotores del Sur S.A." (código 10001)?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled>Cancelar</AlertDialogCancel>
          <AlertDialogAction disabled className="relative">
            <Loader2
              className="absolute inset-0 m-auto h-4 w-4 animate-spin"
              aria-hidden="true"
            />
            <span className="opacity-0">Confirmar</span>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

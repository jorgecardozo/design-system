import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "./button";
import { ConfirmDialog } from "./confirm-dialog";

const meta = {
  title: "Components/Overlays/ConfirmDialog",
  component: ConfirmDialog,
  tags: ["autodocs"],
  args: { onConfirm: fn() },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    open: true,
    onOpenChange: fn(),
    title: "Confirmar acción",
    description: "¿Está seguro que desea continuar?",
  },
};

/** PointOfSaleActions' own "Inhabilitar" confirm -- variant="destructive"
 * reddens the confirm button for an action that turns something off. */
export const Destructive: Story = {
  args: {
    ...Playground.args,
    title: "Inhabilitar Punto de Venta",
    description:
      '¿Está seguro que desea inhabilitar el punto de venta "Motor Center S.R.L." (código 10002)?',
    confirmLabel: "Inhabilitar",
    variant: "destructive",
  },
};

/** isPending=true -- the same spinner-overlay technique Button's own
 * loading="spinner" uses, so the confirm button doesn't resize when the
 * label hides. */
export const Pending: Story = {
  args: {
    ...Destructive.args,
    isPending: true,
  },
};

/** The open/close lifecycle: a trigger button opens it, onConfirm runs,
 * then the CALLER closes it via onOpenChange (ConfirmDialog never closes
 * itself -- see its own comment on why). */
export const Interactive: Story = {
  // render below ignores these -- only here to satisfy ConfirmDialog's
  // required props on the Story type (CSF3 requires args matching the
  // bound component's props even when render fully replaces them).
  args: Playground.args,
  render: () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      const [pending, setPending] = useState(false);
      return (
        <>
          <Button variant="destructive-outline" onClick={() => setOpen(true)}>
            Inhabilitar
          </Button>
          <ConfirmDialog
            open={open}
            onOpenChange={setOpen}
            title="Inhabilitar Punto de Venta"
            description='¿Está seguro que desea inhabilitar el punto de venta "Motor Center S.R.L." (código 10002)?'
            confirmLabel="Inhabilitar"
            variant="destructive"
            isPending={pending}
            onConfirm={async () => {
              setPending(true);
              await new Promise((r) => setTimeout(r, 1200));
              setPending(false);
              setOpen(false);
            }}
          />
        </>
      );
    }
    return <Demo />;
  },
};

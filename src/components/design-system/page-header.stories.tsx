import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus, Store, UserRoundCog, Users } from "lucide-react";
import { Avatar } from "./avatar";
import { Badge } from "./badge";
import { Button } from "./button";
import { glassCardClassName, PageHeader } from "./page-header";
import { Typography } from "./typography";

const meta = {
  title: "Components/Layout/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale/page.tsx's own header. */
export const Playground: Story = {
  args: {
    eyebrow: "Red Comercial",
    title: "Puntos de Venta",
    description: "Consultá la información de los puntos de venta",
    icon: Store,
  },
};

/** With the action button every list page's header actually renders
 * next to the icon (points-of-sale/page.tsx's "Nuevo"). */
export const WithAction: Story = {
  args: {
    ...Playground.args,
    action: (
      <Button size="sm" className="gap-1">
        <Plus className="h-4 w-4" />
        Nuevo
      </Button>
    ),
  },
};

/** officers/page.tsx's own header -- a different eyebrow/icon pairing,
 * no action button (officers are only ever created from Sucursal's own
 * onboarding flow, not from here). */
export const Officers: Story = {
  args: {
    eyebrow: "Gestión de Personal",
    title: "Oficiales",
    description: "Consultá la información de los oficiales comerciales",
    icon: Users,
  },
};

/** points-of-sale/[id] (and officers/[id], same layout with
 * "Supervisor vigente") 's real detail-page header, copied verbatim from
 * its own JSX: glassCardClassName (the same flame-watermarked background
 * PageHeader itself uses) + the record's identity (Avatar.
 * DetailHeaderIdentity shows this same piece alone, on a plain card) +
 * its Estado badge + the "Oficial/Supervisor vigente" chip
 * (Avatar.VigenteChip, same piece alone) -- together, on the real
 * background, not a plain bordered box, since that's what actually
 * ships. */
export const DetailIdentityCard: Story = {
  // render below ignores these -- only here to satisfy PageHeader's
  // required props on the Story type (CSF3 requires args matching the
  // bound component's props even when render fully replaces them).
  args: Playground.args,
  render: () => (
    <header
      className={`${glassCardClassName} flex flex-wrap items-center gap-4 p-4`}
    >
      <Avatar size="lg">AD</Avatar>
      <div className="min-w-0 flex-1">
        <Typography variant="caption">Punto de venta</Typography>
        <Typography variant="h2" className="mt-0.5">
          Automotores del Sur S.A.
        </Typography>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <Typography variant="body1" component="span">
            ID: 1 · CUIT: 30-12345678-9
          </Typography>
          <Badge variant="success" className="min-w-20">
            Activo
          </Badge>
        </div>
      </div>
      <div className="flex w-full shrink-0 items-center gap-3 border-t pt-4 sm:w-auto sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
        <Avatar size="sm">
          <UserRoundCog className="size-4" />
        </Avatar>
        <div>
          <Typography variant="caption" className="block">
            Oficial vigente
          </Typography>
          <span className="font-semibold text-lupita-blue hover:underline">
            Pérez, Lucía
          </span>
        </div>
      </div>
    </header>
  ),
};

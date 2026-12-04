import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Columns3,
  MoreHorizontal,
  Pencil,
  Trash2,
  UserRoundCog,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";

const meta = {
  title: "Components/Overlays/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The real "Acciones" column menu from Puntos de Venta's table. */
export const Playground: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm">
          <MoreHorizontal className="size-4" />
          <span className="sr-only">Acciones</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <UserRoundCog className="mr-2 size-3.5" />
          Asignar Oficial
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Pencil className="mr-2 size-3.5" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2 className="mr-2 size-3.5" />
          Eliminar Documento
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

function ColumnsToggleDemo() {
  const [visible, setVisible] = useState({
    codigo: true,
    razonSocial: true,
    tipo: true,
    estado: false,
  });
  const labels: Record<keyof typeof visible, string> = {
    codigo: "Código",
    razonSocial: "Razón Social",
    tipo: "Tipo",
    estado: "Estado",
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary-outline" size="sm">
          <Columns3 className="mr-1.5 size-3.5" />
          Columnas
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Mostrar columnas</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(Object.keys(visible) as (keyof typeof visible)[]).map((id) => (
          <DropdownMenuCheckboxItem
            key={id}
            checked={visible[id]}
            onCheckedChange={(checked) =>
              setVisible((prev) => ({ ...prev, [id]: checked }))
            }
          >
            {labels[id]}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** ColumnsToggle's own "Columnas" menu -- a checklist of hideable columns,
 * trailing check when shown, same component DataTable's header toolbar
 * renders. */
export const CheckboxItems: Story = {
  render: () => <ColumnsToggleDemo />,
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/design-system/badge";
import { DataTable } from "./data-table";

interface PointOfSale {
  codigo: string;
  razonSocial: string;
  tipo: string;
  estado: "Activo" | "Inactivo";
}

const DATA: PointOfSale[] = [
  {
    codigo: "10001",
    razonSocial: "Automotores del Sur S.A.",
    tipo: "Terminal",
    estado: "Activo",
  },
  {
    codigo: "10002",
    razonSocial: "Comercial del Norte S.R.L.",
    tipo: "Sucursal",
    estado: "Activo",
  },
  {
    codigo: "10003",
    razonSocial: "Rutas Argentinas S.A.",
    tipo: "Concesionario",
    estado: "Inactivo",
  },
  {
    codigo: "10004",
    razonSocial: "Motores Pampa S.A.",
    tipo: "Terminal",
    estado: "Activo",
  },
];

const columns: ColumnDef<PointOfSale>[] = [
  { accessorKey: "codigo", header: "Código", meta: { label: "Código" } },
  {
    accessorKey: "razonSocial",
    header: "Razón Social",
    meta: { label: "Razón Social" },
  },
  { accessorKey: "tipo", header: "Tipo", meta: { label: "Tipo" } },
  {
    accessorKey: "estado",
    header: "Estado",
    meta: { label: "Estado" },
    cell: ({ row }) => (
      <Badge variant={row.original.estado === "Activo" ? "success" : "neutral"}>
        {row.original.estado}
      </Badge>
    ),
  },
];

// DataTable<TData, TValue> is generic, which Storybook's `args`-typed CSF3
// shape can't carry through cleanly -- every story below renders directly
// with its own correctly-typed `columns`/`data` instead of going through
// `args`.
const meta: Meta<typeof DataTable> = {
  title: "Components/Data Display/DataTable",
  component: DataTable,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Wraps @tanstack/react-table with this app's sorting, column visibility/pinning, drag-to-reorder columns, pagination and loading-skeleton rows baked in.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => <DataTable columns={columns} data={DATA} />,
};

export const Loading: Story = {
  render: () => (
    <DataTable columns={columns} data={[]} loading skeletonRows={4} />
  ),
};

export const Empty: Story = {
  render: () => (
    <DataTable
      columns={columns}
      data={[]}
      emptyMessage="No se encontraron puntos de venta."
    />
  ),
};

export const WithPagination: Story = {
  render: () => (
    <DataTable
      columns={columns}
      data={DATA}
      pageCount={5}
      currentPage={1}
      pageSize={10}
    />
  ),
};

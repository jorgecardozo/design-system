import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

const meta = {
  title: "Components/Data Display/Table",
  component: Table,
  tags: ["autodocs"],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const ROWS = [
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
];

export const Playground: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Código</TableHead>
          <TableHead>Razón Social</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead>Estado</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map((row) => (
          <TableRow key={row.codigo}>
            <TableCell>{row.codigo}</TableCell>
            <TableCell>{row.razonSocial}</TableCell>
            <TableCell>{row.tipo}</TableCell>
            <TableCell>
              <Badge variant={row.estado === "Activo" ? "success" : "neutral"}>
                {row.estado}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

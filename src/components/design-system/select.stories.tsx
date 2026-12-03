import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

const meta = {
  title: "Components/Inputs/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The "Tipo" field from the Punto de Venta form. */
export const Playground: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Seleccionar tipo…" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="TERMINAL">Terminal</SelectItem>
        <SelectItem value="SUCURSAL">Sucursal</SelectItem>
        <SelectItem value="CONCESIONARIO">Concesionario</SelectItem>
        <SelectItem value="COMERCIALIZADORA">Comercializadora</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const WithValueSelected: Story = {
  render: () => (
    <Select defaultValue="TERMINAL">
      <SelectTrigger className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="TERMINAL">Terminal</SelectItem>
        <SelectItem value="SUCURSAL">Sucursal</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Seleccionar tipo…" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="TERMINAL">Terminal</SelectItem>
      </SelectContent>
    </Select>
  ),
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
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
  args: { value: "" },
  argTypes: {
    value: {
      control: "select",
      options: [
        "",
        "TERMINAL",
        "SUCURSAL",
        "CONCESIONARIO",
        "COMERCIALIZADORA",
      ],
    },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// Select is a compound component (Root + Trigger/Content/Item composed as
// children, the Radix convention) -- the Items themselves can't
// reasonably be a Control (they're markup, not a prop), but value/
// disabled genuinely are Select's own props, so those get wired through
// useArgs the same canonical way DatePicker's own story does (see its
// comment on why this has to be the literal function passed as `render`,
// not called from a nested component).
function renderSelect() {
  const [{ value, disabled }, updateArgs] = useArgs<{
    value?: string;
    disabled?: boolean;
  }>();
  return (
    <Select
      value={value || undefined}
      disabled={disabled}
      onValueChange={(v) => updateArgs({ value: v })}
    >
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
  );
}

/** The "Tipo" field from the Punto de Venta form. */
export const Playground: Story = {
  render: renderSelect,
};

export const WithValueSelected: Story = {
  args: { value: "TERMINAL" },
  render: renderSelect,
};

export const Disabled: Story = {
  args: { value: "", disabled: true },
  render: renderSelect,
};

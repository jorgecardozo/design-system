import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Combobox, type ComboboxOption } from "./combobox";

const GROUP_OPTIONS: ComboboxOption[] = [
  { label: "Grupo A", value: "1" },
  { label: "Grupo B", value: "2" },
  { label: "Grupo C", value: "3" },
];

function ControlledCombobox() {
  const [value, setValue] = useState("");
  return (
    <Combobox
      options={GROUP_OPTIONS}
      value={value}
      onValueChange={setValue}
      placeholder="Seleccionar grupo…"
      searchPlaceholder="Buscar grupo…"
      emptyMessage="No se encontraron grupos."
    />
  );
}

const meta = {
  title: "Components/Inputs/Combobox",
  component: Combobox,
  tags: ["autodocs"],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { options: GROUP_OPTIONS },
  render: () => <ControlledCombobox />,
};

export const WithValueSelected: Story = {
  args: { options: GROUP_OPTIONS },
  render: () => (
    <Combobox options={GROUP_OPTIONS} value="2" placeholder="Seleccionar grupo…" />
  ),
};

export const Disabled: Story = {
  args: { options: GROUP_OPTIONS },
  render: () => (
    <Combobox options={GROUP_OPTIONS} disabled placeholder="Seleccionar grupo…" />
  ),
};

/** emptyMessage shown once the search filters out every option. */
export const NoResults: Story = {
  args: { options: [] },
  render: () => (
    <Combobox
      options={[]}
      placeholder="Seleccionar grupo…"
      searchPlaceholder="Buscar grupo…"
      emptyMessage="No se encontraron grupos."
    />
  ),
};

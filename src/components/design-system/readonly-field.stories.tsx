import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReadonlyField } from "./readonly-field";

const meta = {
  title: "Components/Inputs/ReadonlyField",
  component: ReadonlyField,
  tags: ["autodocs"],
} satisfies Meta<typeof ReadonlyField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** assign-officer-form.tsx's own "Punto de Venta" field -- data the form
 * shows but can't edit here. */
export const Playground: Story = {
  args: { label: "Punto de Venta", value: "Automotores del Sur S.A." },
};

export const Empty: Story = {
  args: { label: "Alianza", value: "" },
};

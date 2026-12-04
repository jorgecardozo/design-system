import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField, FormInput } from "./form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

const meta = {
  title: "Components/Inputs/FormField",
  component: FormField,
  tags: ["autodocs"],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** FormInput: the floating-label text field used across every form. */
export const Input: Story = {
  args: { label: "Razón Social", name: "razonSocial" },
  render: () => (
    <div className="w-72">
      <FormInput label="Razón Social" name="razonSocial" required />
    </div>
  ),
};

export const InputWithError: Story = {
  args: { label: "CUIT", name: "cuit" },
  render: () => (
    <div className="w-72">
      <FormInput
        label="CUIT"
        name="cuit"
        required
        defaultValue="30-12345"
        error="El CUIT ingresado no es válido."
      />
    </div>
  ),
};

/** A form in flight -- fields pulse in place instead of popping in once
 * the record is fetched, so the layout doesn't jump. */
export const InputSkeleton: Story = {
  args: { label: "Razón Social", name: "razonSocial" },
  render: () => (
    <div className="w-72">
      <FormInput label="Razón Social" name="razonSocial" skeleton />
    </div>
  ),
};

/** FormField: the plain label-above wrapper for Select/Combobox children. */
export const WithSelect: Story = {
  args: { label: "Tipo", name: "tipo" },
  render: () => (
    <div className="w-72">
      <FormField label="Tipo" name="tipo" required>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar tipo…" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TERMINAL">Terminal</SelectItem>
            <SelectItem value="SUCURSAL">Sucursal</SelectItem>
          </SelectContent>
        </Select>
      </FormField>
    </div>
  ),
};

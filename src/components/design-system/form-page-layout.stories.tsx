import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField } from "./form-field";
import { FormPageLayout } from "./form-page-layout";
import { Input } from "./input";
import { ReadonlyField } from "./readonly-field";

const meta = {
  title: "Components/Layout/FormPageLayout",
  component: FormPageLayout,
  tags: ["autodocs"],
} satisfies Meta<typeof FormPageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale/[id]/assign-officer/page.tsx's own standalone page --
 * the "Asignar Oficial" form's non-Sheet fallback, back arrow + title +
 * description pulled from the real record it's acting on. */
export const Playground: Story = {
  args: {
    title: "Asignar Oficial",
    description: "Punto de Venta: Automotores del Sur S.A. (Código 10001)",
    backHref: "#",
    children: (
      <div className="grid gap-6 sm:grid-cols-2">
        <ReadonlyField
          label="Punto de Venta"
          value="Automotores del Sur S.A."
        />
        <ReadonlyField label="Código" value="10001" />
        <FormField label="Oficial" name="officerId" required>
          <Input placeholder="Seleccionar oficial…" />
        </FormField>
      </div>
    ),
  },
};

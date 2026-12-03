import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";
import { Switch } from "./switch";

const meta = {
  title: "Components/Inputs/Switch",
  component: Switch,
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {},
};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** points-of-sale-panel.tsx's own Estado toggle in the edit Sheet: the
 * checked state tints emerald (the same color the Activo/Inactivo Badge
 * itself uses) instead of the default lupita-blue, so the switch reads as
 * "this status" rather than just a generic accent-colored control. */
export const StatusToggle: Story = {
  render: () => (
    <div className="flex items-center gap-1.5">
      <Badge variant="success" className="min-w-20">
        Activo
      </Badge>
      <Switch
        defaultChecked
        className="data-[state=checked]:bg-emerald-600"
        aria-label="Inhabilitar punto de venta"
      />
    </div>
  ),
};

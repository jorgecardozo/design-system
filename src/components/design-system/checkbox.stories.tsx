import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox";

const meta = {
  title: "Components/Inputs/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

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

/** pos-form.tsx's own MKP/Vivere/Kaizen row. */
export const CharacteristicsRow: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox defaultChecked /> MKP
      </label>
      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox /> Vivere
      </label>
      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox /> Kaizen
      </label>
    </div>
  ),
};

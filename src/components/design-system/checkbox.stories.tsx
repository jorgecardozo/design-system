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

/** pos-form.tsx's own MKP/Vivere/Kaizen row -- htmlFor/id, not just
 * wrapping: Checkbox renders a Radix <button role="checkbox">, not a
 * real <input>, so only an explicit htmlFor/id pair actually associates
 * the label with it (the same pairing pos-form.tsx's real isVivere/
 * isKaizen fields use). */
export const CharacteristicsRow: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      <label htmlFor="mkp" className="flex cursor-pointer items-center gap-2">
        <Checkbox id="mkp" defaultChecked /> MKP
      </label>
      <label
        htmlFor="vivere"
        className="flex cursor-pointer items-center gap-2"
      >
        <Checkbox id="vivere" /> Vivere
      </label>
      <label
        htmlFor="kaizen"
        className="flex cursor-pointer items-center gap-2"
      >
        <Checkbox id="kaizen" /> Kaizen
      </label>
    </div>
  ),
};

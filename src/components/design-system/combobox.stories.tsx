import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { Combobox, type ComboboxOption } from "./combobox";

const GROUP_OPTIONS: ComboboxOption[] = [
  { label: "Grupo A", value: "1" },
  { label: "Grupo B", value: "2" },
  { label: "Grupo C", value: "3" },
];

// useArgs + updateArgs, not a local useState: a plain `const [value,
// setValue] = useState("")` works as a DEMO but is deaf to the Controls
// panel (editing `value` there did nothing, every field showed "-"),
// since nothing read args back. Has to be the literal function assigned
// to `render` below, not called from a separate React component --
// useArgs is a Storybook hook, only wired up for that one direct call
// (see DatePicker's own story for the same reasoning).
function renderCombobox() {
  const [{ value, disabled }, updateArgs] = useArgs<{
    value?: string;
    disabled?: boolean;
  }>();
  return (
    <Combobox
      options={GROUP_OPTIONS}
      value={value}
      disabled={disabled}
      onValueChange={(v) => updateArgs({ value: v })}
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
  args: { options: GROUP_OPTIONS, value: "" },
  argTypes: {
    value: { control: "select", options: ["", "1", "2", "3"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: renderCombobox,
};

export const WithValueSelected: Story = {
  args: { value: "2" },
  render: renderCombobox,
};

export const Disabled: Story = {
  args: { value: "", disabled: true },
  render: renderCombobox,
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

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";
import { DatePicker } from "./date-picker";

const meta = {
  title: "Components/Inputs/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: { value: "" },
  // Explicit, not relying on auto-inferred argTypes: the TS prop table
  // above (Description/Default columns) comes from docgen either way,
  // but the editable Control widget itself didn't show up without this.
  argTypes: {
    value: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

// useArgs + updateArgs (Storybook's own canonical pattern for a
// controlled component) instead of a plain local useState: that pattern
// -- the one this file used before -- works fine as a DEMO but renders
// completely deaf to the Controls panel, since a component rendered FROM
// render() never reads the args Controls edits. Routing the picked date
// back into args keeps both in sync: picking a date updates the Controls
// panel's `value` field live, and editing `value` from Controls actually
// moves the calendar's selection.
//
// useArgs is a Storybook hook, not a React one -- it only works called
// directly inside the function assigned as `render`, not from a nested
// React component render() returns as JSX (Storybook's hook context
// only wraps that one direct call). Sharing this plain function as every
// story's own `render` (not calling it FROM another render) keeps that
// true while still not repeating the body three times.
function renderDatePicker() {
  const [{ value, disabled }, updateArgs] = useArgs<{
    value?: string;
    disabled?: boolean;
  }>();
  return (
    <DatePicker
      value={value}
      disabled={disabled}
      onValueChange={(v) => updateArgs({ value: v })}
    />
  );
}

export const Playground: Story = {
  render: renderDatePicker,
};

export const WithValueSelected: Story = {
  args: { value: "2026-12-01" },
  render: renderDatePicker,
};

export const Disabled: Story = {
  args: { value: "", disabled: true },
  render: renderDatePicker,
};

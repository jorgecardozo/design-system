import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DatePicker } from "./date-picker";

function ControlledDatePicker() {
  const [value, setValue] = useState("");
  return <DatePicker value={value} onValueChange={setValue} />;
}

const meta = {
  title: "Components/Inputs/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => <ControlledDatePicker />,
};

export const WithValueSelected: Story = {
  render: () => <DatePicker value="2026-12-01" />,
};

export const Disabled: Story = {
  render: () => <DatePicker disabled />,
};

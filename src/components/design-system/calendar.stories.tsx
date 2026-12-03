import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Calendar } from "./calendar";

function ControlledCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    // inline-block: Calendar normally renders inside DatePicker's Popover,
    // a position:fixed/absolute element whose default width:auto shrinks
    // to fit its content. Rendered as a plain block here (not floating),
    // the browser instead stretches width:auto to 100% of this wide
    // Storybook canvas, and Calendar's own 1fr caption column absorbs
    // that extra space -- not a Calendar bug, just this story's container.
    <div className="inline-block">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border"
      />
    </div>
  );
}

const meta = {
  title: "Components/Inputs/Calendar",
  component: Calendar,
  tags: ["autodocs"],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => <ControlledCalendar />,
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { type FilterGroup, FilterPopover } from "./filter-popover";

const meta = {
  title: "Components/Overlays/FilterPopover",
  component: FilterPopover,
  tags: ["autodocs"],
} satisfies Meta<typeof FilterPopover>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale's own "Estado" filter, the one group UnifiedFilterBar
 * ever actually opens this with today -- genuinely interactive here
 * (pick a value, the badge count and selection update for real), since
 * the component already manages its own open/selection state. */
function Demo() {
  const [value, setValue] = useState("all");
  const groups: FilterGroup[] = [
    {
      id: "status",
      label: "Estado",
      options: [
        { label: "Todos", value: "all" },
        { label: "Activos", value: "active" },
        { label: "Inactivos", value: "inactive" },
      ],
      selectedValue: value,
      onSelect: setValue,
    },
  ];
  return (
    <FilterPopover
      groups={groups}
      activeCount={value === "all" ? 0 : 1}
      onClear={() => setValue("all")}
    />
  );
}

export const Playground: Story = {
  // render below ignores these -- only here to satisfy FilterPopover's
  // required props on the Story type.
  args: { groups: [], activeCount: 0 },
  render: () => <Demo />,
};

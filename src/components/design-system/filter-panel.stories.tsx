import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterPanel } from "./filter-panel";
import type { FilterField } from "./unified-filter-bar";

// points-of-sale/components/pos-filters.tsx's own real filter config.
const POS_FILTERS: FilterField[] = [
  {
    key: "query",
    label: "Búsqueda",
    type: "text",
    placeholder: "CUIT, razón social, código…",
  },
  {
    key: "status",
    label: "Estado",
    type: "select",
    options: [
      { label: "Todos", value: "all" },
      { label: "Activos", value: "active" },
      { label: "Inactivos", value: "inactive" },
    ],
    defaultValue: "all",
  },
];

const meta = {
  title: "Components/Layout/FilterPanel",
  component: FilterPanel,
  tags: ["autodocs"],
} satisfies Meta<typeof FilterPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale-panel.tsx's own usage, straight above its DataTable:
 * FilterChips (always empty here, see its own story) + UnifiedFilterBar
 * + filterBarActions (DataTable's ColumnsToggle there; a plain
 * placeholder here since it needs a live table instance to toggle). */
export const Playground: Story = {
  args: { filters: POS_FILTERS },
};

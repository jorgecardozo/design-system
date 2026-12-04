import type { Meta, StoryObj } from "@storybook/react-vite";
import { UnifiedFilterBar } from "./unified-filter-bar";

const meta = {
  title: "Components/Inputs/UnifiedFilterBar",
  component: UnifiedFilterBar,
  tags: ["autodocs"],
} satisfies Meta<typeof UnifiedFilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale's own filters: a text search + one select ("Estado")
 * behind the Filtros popover. Typing in the search box is genuinely
 * interactive (local state before its debounced URL commit); what it
 * commits to has nowhere real to land here, since the Storybook-only
 * next/navigation shim's URL is always empty -- see FilterChips' own
 * story for the fuller explanation. */
export const Playground: Story = {
  args: {
    filters: [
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
    ],
  },
};

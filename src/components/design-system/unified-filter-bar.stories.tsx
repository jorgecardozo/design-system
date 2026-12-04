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
 * behind the Filtros popover. Genuinely interactive end to end -- typing
 * debounces into a real (mocked, in-memory) URL, and picking a value
 * from Filtros actually commits too; see FilterChips' own story for the
 * chip that change would produce sitting next to this. */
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

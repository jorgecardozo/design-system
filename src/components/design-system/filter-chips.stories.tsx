import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterChips } from "./filter-chips";
import type { FilterField } from "./unified-filter-bar";

const FILTERS: FilterField[] = [
  { key: "query", label: "Búsqueda", type: "text" },
  {
    key: "status",
    label: "Estado",
    type: "select",
    options: [
      { label: "Activos", value: "active" },
      { label: "Inactivos", value: "inactive" },
    ],
  },
];

const meta = {
  title: "Components/Data Display/FilterChips",
  component: FilterChips,
  tags: ["autodocs"],
} satisfies Meta<typeof FilterChips>;

export default meta;
type Story = StoryObj<typeof meta>;

// FilterChips reads active filters straight from useSearchParams (the
// URL), which the Storybook-only next/navigation shim always reports as
// empty -- there's no real URL here to read one back from, so this
// renders null (no chips) no matter what filters/args it's given, same
// as the real component does on a page with nothing applied yet. Worth
// documenting explicitly rather than leaving an apparently-blank story
// unexplained.
export const Playground: Story = {
  args: { filters: FILTERS },
};

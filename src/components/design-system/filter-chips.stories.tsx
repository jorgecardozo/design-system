import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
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
// URL) -- empty by default, same as a page with nothing applied yet, so
// this renders nothing on its own. See FilterPanel's own story to see a
// chip actually get added (FilterChips has no UI of its own to ADD one,
// only to remove one via its own X -- that needs UnifiedFilterBar/
// FilterPopover alongside it, same as the real app).
export const Playground: Story = {
  args: { filters: FILTERS },
};

/** Same filters, with "status=active" pre-applied -- enough on its own
 * to show (and genuinely click the X to remove) one real chip, without
 * needing the Filtros popover alongside it just to get there. */
export const WithActiveFilter: Story = {
  args: { filters: FILTERS },
  render: (args) => {
    const router = useRouter();
    // biome-ignore lint/correctness/useExhaustiveDependencies: router is a fresh object every render from the mock's own useRouter() -- only needs to run once, on mount.
    useEffect(() => {
      router.push("/?status=active");
    }, []);
    return <FilterChips {...args} />;
  },
};

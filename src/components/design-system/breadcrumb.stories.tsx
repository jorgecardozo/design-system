import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumb } from "./breadcrumb";

const meta = {
  title: "Components/Layout/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale/[id]'s own breadcrumb: the list page links back, the
 * current page renders as plain text (no href on the last item). */
export const Playground: Story = {
  args: {
    items: [
      { label: "Puntos de Venta", href: "#" },
      { label: "Detalle del punto de venta" },
    ],
  },
};

/** officers/supervisor-history's own trail -- every real usage in the app
 * is exactly this shape (the list page, then the current page as plain
 * text), never deeper. */
export const SupervisorHistory: Story = {
  args: {
    items: [
      { label: "Oficiales", href: "#" },
      { label: "Historial de Supervisores" },
    ],
  },
};

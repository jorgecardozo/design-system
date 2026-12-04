import type { Meta, StoryObj } from "@storybook/react-vite";
import { Users } from "lucide-react";
import { RecordCount, Section, SectionSkeleton } from "./detail-section";
import { Typography } from "./typography";

const meta = {
  title: "Components/Data Display/DetailSection",
  component: Section,
  tags: ["autodocs"],
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale/[id]'s own "Historial de oficiales" section -- icon
 * chip + title + description, titleExtra for the record count. */
export const Playground: Story = {
  args: {
    icon: Users,
    title: "Historial de oficiales",
    description: "Oficiales asociados al punto de venta",
    titleExtra: <RecordCount count={3} />,
    children: (
      <Typography variant="body2" className="text-muted-foreground">
        (la tabla real va acá)
      </Typography>
    ),
  },
};

/** The same shell, loading -- a parent page's own loading.tsx renders
 * one of these per Section the real page has. */
export const Skeleton: Story = {
  args: Playground.args,
  render: () => <SectionSkeleton />,
};

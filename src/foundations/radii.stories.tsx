import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography } from "@/components/design-system/typography";

interface RadiusToken {
  name: string;
  className: string;
  usedBy: string;
}

// Grepped from src/components/design-system/*.tsx -- these are the only
// five radii the app actually uses, not an invented scale. rounded-lg
// dominates (33 occurrences) because it's the one deliberately unified
// radius for every interactive control (see button.tsx's own comment on
// why outline/secondary/ghost/xs/sm all collapsed onto it).
const RADII: RadiusToken[] = [
  {
    name: "rounded-sm (2px)",
    className: "rounded-sm",
    usedBy:
      "Tiny icon-only affordances: Dialog/Sheet close button, a Combobox list item",
  },
  {
    name: "rounded-md (6px)",
    className: "rounded-md",
    usedBy: "Badge, Skeleton, DropdownMenu items",
  },
  {
    name: "rounded-lg (8px)",
    className: "rounded-lg",
    usedBy:
      "Button, Input, Select, Combobox, DatePicker trigger, Avatar (square) -- the one unified radius for every interactive control",
  },
  {
    name: "rounded-xl (12px)",
    className: "rounded-xl",
    usedBy: "Card, and the Section shell every detail page uses",
  },
  {
    name: "rounded-full",
    className: "rounded-full",
    usedBy: "Avatar (circle shape)",
  },
];

function Swatch({ name, className, usedBy }: RadiusToken) {
  return (
    <div className="flex items-start gap-4 border-b py-4 last:border-0">
      <div
        className={`size-16 shrink-0 border-2 border-lupita-blue bg-lupita-blue/10 ${className}`}
      />
      <div>
        <Typography variant="body1" className="font-mono font-medium">
          {name}
        </Typography>
        <Typography variant="caption" className="mt-1 block">
          {usedBy}
        </Typography>
      </div>
    </div>
  );
}

const meta = {
  title: "Foundations/Radii",
  parameters: {
    docs: {
      description: {
        component:
          "Every border-radius utility actually used across the design system (grepped from source, not a theoretical scale) and which components use it.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllRadii: Story = {
  render: () => (
    <div>
      {RADII.map((token) => (
        <Swatch key={token.className} {...token} />
      ))}
    </div>
  ),
};

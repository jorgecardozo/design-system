import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography } from "@/components/design-system/typography";

interface ColorToken {
  name: string;
  var: string;
}

function Swatch({ name, var: cssVar }: ColorToken) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-16 w-full rounded-lg border"
        style={{ backgroundColor: `var(${cssVar})` }}
      />
      <Typography variant="body2" className="font-medium">
        {name}
      </Typography>
      <Typography variant="caption" className="font-mono">
        {cssVar}
      </Typography>
    </div>
  );
}

function Group({ title, tokens }: { title: string; tokens: ColorToken[] }) {
  return (
    <div className="mb-8">
      <Typography variant="h3" className="mb-3">
        {title}
      </Typography>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {tokens.map((token) => (
          <Swatch key={token.var} {...token} />
        ))}
      </div>
    </div>
  );
}

const BRAND: ColorToken[] = [
  { name: "Primary (Santander red)", var: "--primary" },
  { name: "Santander", var: "--color-santander" },
  { name: "Santander dark", var: "--color-santander-dark" },
  { name: "Santander light", var: "--color-santander-light" },
  { name: "Lupita blue", var: "--lupita-blue" },
  { name: "Lupita blue border", var: "--lupita-blue-border" },
];

const STATUS: ColorToken[] = [
  { name: "Destructive", var: "--destructive" },
  { name: "Success", var: "--success" },
  { name: "Warning", var: "--warning" },
  { name: "Info", var: "--info" },
];

const SURFACES: ColorToken[] = [
  { name: "Background", var: "--background" },
  { name: "Foreground", var: "--foreground" },
  { name: "Card", var: "--card" },
  { name: "Popover", var: "--popover" },
  { name: "Secondary", var: "--secondary" },
  { name: "Muted", var: "--muted" },
  { name: "Accent", var: "--accent" },
  { name: "Border", var: "--border" },
  { name: "Input", var: "--input" },
  { name: "Ring", var: "--ring" },
];

const SIDEBAR: ColorToken[] = [
  { name: "Sidebar", var: "--sidebar" },
  { name: "Sidebar foreground", var: "--sidebar-foreground" },
  { name: "Sidebar primary", var: "--sidebar-primary" },
  { name: "Sidebar accent", var: "--sidebar-accent" },
  { name: "Sidebar border", var: "--sidebar-border" },
];

const TABLE: ColorToken[] = [
  { name: "Table header", var: "--table-header" },
  { name: "Table border", var: "--table-border" },
];

const CHARTS: ColorToken[] = [
  { name: "Chart 1", var: "--chart-1" },
  { name: "Chart 2", var: "--chart-2" },
  { name: "Chart 3", var: "--chart-3" },
  { name: "Chart 4", var: "--chart-4" },
  { name: "Chart 5", var: "--chart-5" },
];

const meta = {
  title: "Foundations/Colors",
  parameters: {
    docs: {
      description: {
        component:
          "Every color token from globals.css, read live via CSS custom properties -- toggle the canvas background to light/dark above to see each token's actual dark-mode value, not just a static swatch.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Palette: Story = {
  render: () => (
    <div>
      <Group title="Brand" tokens={BRAND} />
      <Group title="Status" tokens={STATUS} />
      <Group title="Surfaces" tokens={SURFACES} />
      <Group title="Sidebar" tokens={SIDEBAR} />
      <Group title="Table" tokens={TABLE} />
      <Group title="Charts" tokens={CHARTS} />
    </div>
  ),
};

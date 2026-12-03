import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography, type TypographyVariant } from "./typography";

const meta = {
  title: "Design System/Typography",
  component: Typography,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "subtitle1",
        "subtitle2",
        "body1",
        "body2",
        "caption",
        "overline",
      ] satisfies TypographyVariant[],
    },
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: "body1",
    children: "Consultá la información de los puntos de venta",
  },
};

export const AllVariants: Story = {
  args: { children: "" },
  render: () => (
    <div className="flex flex-col gap-3">
      <Typography variant="h1">h1 — Puntos de Venta</Typography>
      <Typography variant="h2">h2 — Automotores del Sur S.A.</Typography>
      <Typography variant="h3">h3 — Datos del Punto de Venta</Typography>
      <Typography variant="h4">h4 — Datos del oficial</Typography>
      <Typography variant="h5">h5 — Encabezado chico</Typography>
      <Typography variant="h6">h6 — Encabezado más chico</Typography>
      <Typography variant="subtitle1">
        subtitle1 — Consultá la información de los puntos de venta
      </Typography>
      <Typography variant="subtitle2">
        subtitle2 — Información y asignaciones del oficial comercial
      </Typography>
      <Typography variant="body1">
        body1 — Texto de tabla, formularios y contenido general
      </Typography>
      <Typography variant="body2">
        body2 — Texto secundario, un poco más chico
      </Typography>
      <Typography variant="caption">
        caption — Oficial comercial / 3 registros
      </Typography>
      <Typography variant="overline">overline — RED COMERCIAL</Typography>
    </div>
  ),
};

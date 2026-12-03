import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Card } from "./card";
import { Typography } from "./typography";

const meta = {
  title: "Components/Data Display/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Card className="max-w-sm">
      <Typography variant="h3">Sesión requerida</Typography>
      <Typography variant="subtitle2" className="mt-1">
        Ingresá desde el portal de Login Unificado para acceder a Crudita.
      </Typography>
    </Card>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Card className="flex w-full max-w-sm flex-col items-center gap-4 text-center">
      <Typography variant="h3">Hubo un problema con tu ingreso</Typography>
      <Typography variant="subtitle2">
        Tu código de acceso es inválido o ya expiró.
      </Typography>
      <Button>Volver a intentar</Button>
    </Card>
  ),
};

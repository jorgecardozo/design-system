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

// Card itself only takes className/children (plain div props, see its
// own comment on why) -- the real knob worth exposing as a Control is
// the text, not a prop that doesn't exist. args here becomes the actual
// rendered children, unlike WithAction below (render ignores args
// entirely, so its own Controls panel stays empty -- that one's a fixed
// real-world recipe, not meant to be tweaked).
export const Playground: Story = {
  args: {
    className: "max-w-sm",
    children: (
      <>
        <Typography variant="h3">Sesión requerida</Typography>
        <Typography variant="subtitle2" className="mt-1">
          Ingresá desde el portal de Login Unificado para acceder a Crudita.
        </Typography>
      </>
    ),
  },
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

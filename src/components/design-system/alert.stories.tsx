import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./alert";

const meta = {
  title: "Components/Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    severity: {
      control: "select",
      options: ["success", "warning", "info", "error"],
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    severity: "info",
    title: "Sesión expirada",
    children: "Volvé a iniciar sesión para continuar.",
  },
};

export const AllSeverities: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert severity="success" title="Operación exitosa">
        Punto de venta creado correctamente.
      </Alert>
      <Alert severity="warning" title="Acceso restringido">
        No tenés permisos para realizar esta acción.
      </Alert>
      <Alert severity="info" title="Sesión expirada">
        Volvé a iniciar sesión para continuar.
      </Alert>
      <Alert severity="error" title="Error al comunicarse con el servidor">
        No se pudo conectar con el servicio. Intentá nuevamente.
      </Alert>
    </div>
  ),
};

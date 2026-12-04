import type { Meta, StoryObj } from "@storybook/react-vite";
import { ApiErrorBanner } from "./api-error-banner";

const meta = {
  title: "Components/Feedback/ApiErrorBanner",
  component: ApiErrorBanner,
  tags: ["autodocs"],
  argTypes: {
    errorType: {
      control: "select",
      options: [undefined, "permission", "auth", "not-found", "server"],
    },
  },
} satisfies Meta<typeof ApiErrorBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** points-of-sale-panel.tsx and officers-panel.tsx's own usage: no
 * errorType, the generic server-error treatment. */
export const Playground: Story = {
  args: { message: "Error 500: No se pudo conectar con el servidor." },
};

export const Permission: Story = {
  args: {
    message: "No tenés permisos para ver este recurso.",
    errorType: "permission",
  },
};

export const Auth: Story = {
  args: {
    message: "Tu sesión expiró. Iniciá sesión nuevamente.",
    errorType: "auth",
  },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "Components/Inputs/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    placeholder: "Buscar…",
    className: "w-64",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Buscar…",
    disabled: true,
    className: "w-64",
  },
};

export const Invalid: Story = {
  args: {
    defaultValue: "abc",
    "aria-invalid": true,
    className: "w-64",
  },
};

export const Skeleton: Story = {
  args: {
    skeleton: true,
    className: "w-64",
  },
};

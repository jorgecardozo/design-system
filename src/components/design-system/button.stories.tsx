import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "./button";

const meta = {
  title: "Components/Inputs/Button",
  component: Button,
  tags: ["autodocs"],
  args: { onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "default-outline",
        "blue",
        "blue-outline",
        "secondary",
        "secondary-outline",
        "ghost",
        "destructive",
        "destructive-outline",
        "link",
      ],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: "Guardar",
    variant: "default",
    size: "default",
  },
};

export const Loading: Story = {
  args: {
    children: "Guardando…",
    loading: true,
    loadingVariant: "spinner",
  },
};

/** loadingVariant="progress" -- label stays visible, an indeterminate bar
 * sweeps the bottom edge instead of a centered spinner. Same MercadoPago/
 * PersonalPay-style darkening either way. */
export const LoadingProgress: Story = {
  args: {
    children: "Guardar",
    loading: true,
    loadingVariant: "progress",
  },
};

function SimulatedSubmitDemo({
  loadingVariant,
}: {
  loadingVariant: "spinner" | "progress";
}) {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      variant="default-outline"
      loading={loading}
      loadingVariant={loadingVariant}
      onClick={() => {
        setLoading(true);
        // Stands in for a real request's own resolve -- in the app this
        // is whatever `await someAction()` takes, not a fixed timeout.
        // Both Loading/LoadingProgress above leave `loading` permanently
        // true just to hold the state still for a screenshot; click this
        // one to see what it actually looks like against a request that
        // starts and finishes, not an infinite loader. Long enough (a
        // slow endpoint, not a snappy one) to actually watch the spinner
        // spin and the fill sweep a few times before it resolves, rather
        // than blink past in under two seconds.
        setTimeout(() => setLoading(false), 5000);
      }}
    >
      Guardar
    </Button>
  );
}

/** Click it: simulates a real request's own lifecycle (starts loading,
 * resolves back to normal ~5s later -- a slow endpoint on purpose, long
 * enough to actually watch it) instead of Loading/LoadingProgress above,
 * which hold `loading` permanently true just to screenshot the state --
 * on their own those read as a stuck/infinite loader rather than a
 * button that's about to finish. */
export const SimulatedSubmit: Story = {
  args: { children: "Guardar" },
  render: () => (
    <div className="flex items-center gap-4">
      <SimulatedSubmitDemo loadingVariant="spinner" />
      <SimulatedSubmitDemo loadingVariant="progress" />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    children: "Guardar",
    disabled: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="default">Default</Button>
      <Button variant="default-outline">Default outline</Button>
      <Button variant="blue">Blue</Button>
      <Button variant="blue-outline">Blue outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="secondary-outline">Secondary outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="destructive-outline">Destructive outline</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

/** Same variants, loading=true -- checks the spinner reads clearly against
 * every background/text color (solid fills, outlines, ghost, link). */
export const AllVariantsLoading: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="default" loading>
        Default
      </Button>
      <Button variant="default-outline" loading>
        Default outline
      </Button>
      <Button variant="blue" loading>
        Blue
      </Button>
      <Button variant="blue-outline" loading>
        Blue outline
      </Button>
      <Button variant="secondary" loading>
        Secondary
      </Button>
      <Button variant="secondary-outline" loading>
        Secondary outline
      </Button>
      <Button variant="ghost" loading>
        Ghost
      </Button>
      <Button variant="destructive" loading>
        Destructive
      </Button>
      <Button variant="destructive-outline" loading>
        Destructive outline
      </Button>
      <Button variant="link" loading>
        Link
      </Button>
    </div>
  ),
};

/** Same variants, loadingVariant="progress" -- checks the sweep bar reads
 * (via currentColor) against every variant's own text color. */
export const AllVariantsLoadingProgress: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="default" loading loadingVariant="progress">
        Default
      </Button>
      <Button variant="default-outline" loading loadingVariant="progress">
        Default outline
      </Button>
      <Button variant="blue" loading loadingVariant="progress">
        Blue
      </Button>
      <Button variant="blue-outline" loading loadingVariant="progress">
        Blue outline
      </Button>
      <Button variant="secondary" loading loadingVariant="progress">
        Secondary
      </Button>
      <Button variant="secondary-outline" loading loadingVariant="progress">
        Secondary outline
      </Button>
      <Button variant="ghost" loading loadingVariant="progress">
        Ghost
      </Button>
      <Button variant="destructive" loading loadingVariant="progress">
        Destructive
      </Button>
      <Button variant="destructive-outline" loading loadingVariant="progress">
        Destructive outline
      </Button>
      <Button variant="link" loading loadingVariant="progress">
        Link
      </Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">xs</Button>
      <Button size="sm">sm</Button>
      <Button size="default">default</Button>
      <Button size="lg">lg</Button>
    </div>
  ),
};

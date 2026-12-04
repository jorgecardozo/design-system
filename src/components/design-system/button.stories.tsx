import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ReactNode, useState } from "react";
import { fn } from "storybook/test";
import { Button } from "./button";

const meta = {
  // Actions, not Inputs: Inputs is "things you type into" (Checkbox,
  // Select, DatePicker...) -- a Button triggers an action, it doesn't
  // collect a value.
  title: "Components/Actions/Button",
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
      options: [
        "default",
        "xs",
        "sm",
        "lg",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
      ],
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

/** Same variants, disabled=true -- unlike loading, disabled keeps the
 * label visible (just dims via disabled:opacity-50), so no LabeledButton
 * caption is needed here either. */
export const AllVariantsDisabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="default" disabled>
        Default
      </Button>
      <Button variant="default-outline" disabled>
        Default outline
      </Button>
      <Button variant="blue" disabled>
        Blue
      </Button>
      <Button variant="blue-outline" disabled>
        Blue outline
      </Button>
      <Button variant="secondary" disabled>
        Secondary
      </Button>
      <Button variant="secondary-outline" disabled>
        Secondary outline
      </Button>
      <Button variant="ghost" disabled>
        Ghost
      </Button>
      <Button variant="destructive" disabled>
        Destructive
      </Button>
      <Button variant="destructive-outline" disabled>
        Destructive outline
      </Button>
      <Button variant="link" disabled>
        Link
      </Button>
    </div>
  ),
};

// loadingVariant="spinner" hides the label (so it alone sizes the
// button -- see Button's own doc comment on why), which is exactly
// right for a real button but means a bare loading gallery like the
// two below can't show which variant is which at a glance, and an
// empty-looking outline box with no bold text in it can even read as
// "grayish" next to its own AllVariants sibling that DOES have bold
// text -- same white background either way, just emptier. A caption
// underneath (outside the button, not the hidden label inside it)
// fixes both at once.
function LabeledButton({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      {children}
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

/** Same variants, loading=true -- checks the spinner reads clearly against
 * every background/text color (solid fills, outlines, ghost, link). */
export const AllVariantsLoading: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(
        [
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
        ] as const
      ).map((variant) => (
        <LabeledButton key={variant} label={variant}>
          <Button variant={variant} loading>
            {variant}
          </Button>
        </LabeledButton>
      ))}
    </div>
  ),
};

/** Same variants, loadingVariant="progress" -- checks the sweep bar reads
 * (via currentColor) against every variant's own text color. No
 * LabeledButton here (unlike AllVariantsLoading above): "progress" keeps
 * the label visible inside the button itself, so a caption underneath
 * would just repeat the same text a second time. */
export const AllVariantsLoadingProgress: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(
        [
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
        ] as const
      ).map((variant) => (
        <Button
          key={variant}
          variant={variant}
          loading
          loadingVariant="progress"
        >
          {variant}
        </Button>
      ))}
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

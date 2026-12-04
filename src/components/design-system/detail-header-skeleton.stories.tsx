import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetailHeaderSkeleton } from "./detail-header-skeleton";

const meta = {
  title: "Components/Feedback/DetailHeaderSkeleton",
  component: DetailHeaderSkeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof DetailHeaderSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** officers/[id]/loading.tsx and points-of-sale/[id]/loading.tsx's own
 * shape -- the "Oficial/Supervisor vigente" chip placeholder shown by
 * default, since that's the *likely* shape even before the real data
 * confirms the relation exists. */
export const Playground: Story = {
  args: {},
};

/** A record with no secondary relation (e.g. a POS with no officer
 * assigned yet) -- just the identity card, no second avatar block. */
export const WithoutSecondaryAvatar: Story = {
  args: { withSecondaryAvatar: false },
};

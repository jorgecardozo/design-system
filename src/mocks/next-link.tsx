import type { ComponentProps } from "react";

// Storybook-only shim for `next/link`, same reasoning as next-navigation.ts:
// a plain <a>, no client-side prefetch/transition, just enough to render
// and carry an href for a story/demo. Aliased in vite.config.ts so the
// real component can be copied in unmodified.
export default function Link({
  href,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  return <a href={href} {...props} />;
}

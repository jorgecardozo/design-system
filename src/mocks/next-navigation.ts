// Storybook-only shim for `next/navigation`. DataTable (design-system/
// data-table/data-table.tsx) drives its pagination through the URL via
// usePathname/useRouter/useSearchParams -- real behavior in crudita-frontend
// itself, meaningless outside a Next.js App Router. Aliased in vite.config.ts
// so the component can be copied in unmodified; router.push just no-ops
// here instead of navigating, which is fine for a story/demo.
export function usePathname() {
  return "/";
}

export function useSearchParams() {
  return new URLSearchParams();
}

export function useRouter() {
  return {
    push: (..._args: unknown[]) => {},
    replace: (..._args: unknown[]) => {},
    back: () => {},
    forward: () => {},
    refresh: () => {},
    prefetch: (..._args: unknown[]) => {},
  };
}

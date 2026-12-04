import { useSyncExternalStore } from "react";

// Storybook-only shim for `next/navigation`. DataTable (design-system/
// data-table/data-table.tsx) and the filter family (UnifiedFilterBar/
// FilterChips/FilterPanel) all drive themselves through the URL via
// usePathname/useRouter/useSearchParams -- real behavior in
// crudita-frontend itself, meaningless outside a Next.js App Router.
// Aliased in vite.config.ts so each component can be copied in
// unmodified.
//
// Genuinely reactive, not just a static no-op: router.push/replace
// actually update a shared in-memory "URL" (module state, not the
// browser's real address bar) and re-render every component reading
// it via useSyncExternalStore, so e.g. picking a filter in
// FilterPopover's story really does make a chip appear in
// FilterChips, pagination really does update, etc. Scoped to one
// Storybook iframe at a time (each story gets its own, built fresh
// per navigation), so cross-story leakage isn't a concern in the
// normal "open one story" flow.
let currentPath = "/";
let currentSearch = "";
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function navigate(url: string) {
  const [path, search = ""] = url.split("?");
  currentPath = path || "/";
  currentSearch = search;
  emit();
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => currentPath);
}

export function useSearchParams() {
  const search = useSyncExternalStore(subscribe, () => currentSearch);
  return new URLSearchParams(search);
}

export function useRouter() {
  return {
    push: (url: string, _opts?: { scroll?: boolean }) => navigate(url),
    replace: (url: string, _opts?: { scroll?: boolean }) => navigate(url),
    back: () => {},
    forward: () => {},
    refresh: () => {},
    prefetch: (..._args: unknown[]) => {},
  };
}

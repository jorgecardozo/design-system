/// <reference path="./types/react-table.d.ts" />

// Public entry point for @santander/design-system. One barrel, not
// per-component subpaths (@santander/design-system/button) -- the goal
// is `import { Button, Table } from "@santander/design-system"`, a
// single import a consumer app needs. Every design-system/*.tsx file
// already exports its component AND that component's own prop types
// together (no separate *.types.ts here, unlike crudita-frontend's own
// Container+Template+Types split), so a flat `export *` per file picks
// up both without listing symbols by hand.
//
// Also imports dist/style.css's SOURCE (src/index.css) -- see
// tsup.config.ts's own onSuccess hook for how that becomes dist/style.css.
// Not re-exported here: CSS has no JS binding to export, a consumer
// imports it directly via `import "@santander/design-system/style.css"`.

export * from "./components/design-system/alert";
export * from "./components/design-system/alert-dialog";
export * from "./components/design-system/api-error-banner";
export * from "./components/design-system/avatar";
export * from "./components/design-system/badge";
export * from "./components/design-system/breadcrumb";
export * from "./components/design-system/button";
export * from "./components/design-system/calendar";
export * from "./components/design-system/card";
export * from "./components/design-system/checkbox";
export * from "./components/design-system/combobox";
export * from "./components/design-system/confirm-dialog";
export * from "./components/design-system/create-button";
export * from "./components/design-system/data-table/columns-toggle";
export * from "./components/design-system/data-table/data-table";
export * from "./components/design-system/date-picker";
export * from "./components/design-system/detail-header-skeleton";
export * from "./components/design-system/detail-section";
export * from "./components/design-system/dialog";
export * from "./components/design-system/document-dropzone";
export * from "./components/design-system/dropdown-menu";
export * from "./components/design-system/filter-chips";
export * from "./components/design-system/filter-panel";
export * from "./components/design-system/filter-popover";
export * from "./components/design-system/form-field";
export * from "./components/design-system/form-page-layout";
export * from "./components/design-system/input";
export * from "./components/design-system/page-header";
export * from "./components/design-system/page-skeleton";
export * from "./components/design-system/pagination";
export * from "./components/design-system/readonly-field";
export * from "./components/design-system/scroll-area";
export * from "./components/design-system/select";
export * from "./components/design-system/sheet";
export * from "./components/design-system/sidebar";
export * from "./components/design-system/skeleton";
export * from "./components/design-system/switch";
export * from "./components/design-system/table";
export * from "./components/design-system/table-skeleton";
export * from "./components/design-system/theme-provider";
export * from "./components/design-system/tooltip";
export * from "./components/design-system/typography";
export * from "./components/design-system/unified-filter-bar";
export * from "./components/design-system/version-badge";

// cn: the className-merge helper every component above already uses
// internally -- exported so a consuming app can compose its own
// wrapper classes the same way instead of hand-rolling clsx+twMerge.
export { cn } from "./lib/utils";

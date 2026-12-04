import type { Meta, StoryObj } from "@storybook/react-vite";
import type { VersionInfo } from "@/lib/version-utils";
import { VersionBadge } from "./version-badge";

// VersionBadge fetches GET /api/version itself on mount (real behavior,
// see its own comment) rather than taking the data as a prop -- mocking
// fetch here instead of forking a version that accepts data directly
// keeps the component byte-for-byte what crudita-frontend actually
// ships, exercising its real fetch -> processVersionData path instead
// of a parallel "Storybook-only" code path.
const FIXTURE: VersionInfo = {
  version: "v2.4.1",
  commit: "a1b2c3d4e5f6",
  shortCommit: "a1b2c3d",
  tagger: "jorge.cardozo",
  branch: "main",
  buildDate: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
  commitDate: new Date().toISOString(),
  buildTimestamp: Date.now(),
  environment: "production",
  contents: JSON.stringify({
    releaseNotes: "Mejoras en el flujo de asignación de oficiales.",
    features: [
      "Asignar Oficial ahora abre un side modal en vez de navegar",
      "Nueva columna Oficial en la tabla de Puntos de Venta",
    ],
    bugFixes: [
      "El switch de Estado se veía blanco en vez de verde cuando estaba activo",
    ],
    additionalInfo: "Próximo deploy: viernes 18hs.",
  }),
};

function mockFetch(payload: unknown) {
  // biome-ignore lint/suspicious/noExplicitAny: matching fetch's own loose return type is more noise than value for a story-only stub
  (globalThis.fetch as any) = () =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(payload) });
}

const meta = {
  title: "Components/Feedback/VersionBadge",
  component: VersionBadge,
  tags: ["autodocs"],
} satisfies Meta<typeof VersionBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The real root-layout usage: both AppConfig flags on, so the modal
 * shows branch/commit/environment/deployed-by alongside the always-shown
 * version/date/status/release-notes. Click the floating badge
 * (bottom-right) to open it. */
export const Playground: Story = {
  args: { showVersionInfo: true, showSensitiveVersionInfo: true },
  render: (args) => {
    mockFetch(FIXTURE);
    return <VersionBadge {...args} />;
  },
};

/** showSensitiveVersionInfo off -- branch/commit/environment/deployed-by
 * are hidden, everything else (version, date, status, release notes,
 * features, bug fixes) stays. */
export const WithoutSensitiveInfo: Story = {
  args: { showVersionInfo: true, showSensitiveVersionInfo: false },
  render: (args) => {
    mockFetch(FIXTURE);
    return <VersionBadge {...args} />;
  },
};

/** showVersionInfo off -- the flag crudita-frontend's own AppConfig can
 * disable outright; the component renders nothing at all. */
export const Hidden: Story = {
  args: { showVersionInfo: false, showSensitiveVersionInfo: false },
};

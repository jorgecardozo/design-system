# @santander/design-system

Librería interna de componentes React para las aplicaciones frontend de Santander Consumer (Crudita, Lupita y las que vengan). Es la fuente única de verdad visual: componentes, tokens de diseño, dark mode y fuentes Santander, documentados y probables en Storybook.

Se distribuye como paquete npm privado en AWS CodeArtifact (`sc-consumer` / `prendarios`, us-east-1).

## Qué contiene

- **~40 componentes de UI** en `src/components/design-system/`: alert, alert-dialog, api-error-banner, avatar, badge, breadcrumb, button, calendar, card, checkbox, combobox, confirm-dialog, create-button, date-picker, detail-header-skeleton, detail-section, dialog, document-dropzone, dropdown-menu, filter-chips, filter-panel, filter-popover, form-field, form-page-layout, input, page-header, page-skeleton, pagination, readonly-field, scroll-area, select, sheet, sidebar, skeleton, switch, table, table-skeleton, theme-provider, tooltip, typography, unified-filter-bar, version-badge.
- **DataTable completa** (`data-table/`): reordenar columnas arrastrando, pin de columnas, popover de filtros, chips de filtros activos, menú mostrar/ocultar columnas.
- **Tokens de diseño** en `src/foundations/`: paleta Santander, radios, íconos — documentados en Storybook.
- **Theming**: dark mode vía `theme-provider` (next-themes) + variantes de tokens; fuentes Santander embebidas en el CSS.
- **Storybook**: cada componente tiene su `.stories.tsx` al lado. `pnpm storybook` levanta la documentación interactiva en :6006.

## Cómo se usa en una app consumidora

```bash
pnpm run co:login                        # login a CodeArtifact (una vez por sesión, token ~12h)
pnpm add @santander/design-system@X.Y.Z  # o @latest
```

```ts
import { Button, DataTable, Sidebar } from '@santander/design-system'
import '@santander/design-system/style.css'
```

Todo el paquete se importa desde la raíz — no hay subpath imports por componente. El CSS embebido trae tokens y fuentes; es el único import de estilos necesario.

## Trabajar sobre el repo

```bash
pnpm install          # deps + hooks de git
pnpm storybook        # documentación interactiva de componentes
pnpm dev              # sandbox vite
pnpm test             # vitest
pnpm lint             # biome check
pnpm build            # typecheck + tsup (dist/) + css de tokens (dist/style.css)
```

Convención git (igual que lupita-frontend): branch `type/PROJ-123-descripcion`, commit `type: PROJ-123 Mensaje`, validado por los hooks de husky (`commit-msg`, `pre-commit`, `pre-push`).

## Publicar una versión

1. Bumpear `version` en `package.json` dentro del commit de release (`chore: PROJ-XXXX Release X.Y.Z`).
2. `git tag -a vX.Y.Z -m '<release notes>'` sobre ese commit y `git push --follow-tags`.
3. `pnpm deploy` — instala con `--frozen-lockfile`, buildea y publica en CodeArtifact.

Detalle completo del flujo de git, versionado y publish en `AGENTS.md`.

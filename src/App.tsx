import { Badge } from "@/components/design-system/badge";
import { Button } from "@/components/design-system/button";
import { Typography } from "@/components/design-system/typography";

// Not used by Storybook itself (stories import components directly) -- just
// a quick `pnpm dev` sanity check that the theme/components actually render.
function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-8">
      <Typography variant="h1">Design System</Typography>
      <Typography variant="subtitle2">
        Corré <code>pnpm storybook</code> para ver los componentes.
      </Typography>
      <div className="flex items-center gap-3">
        <Button>Botón</Button>
        <Badge variant="success">Activo</Badge>
      </div>
    </div>
  );
}

export default App;

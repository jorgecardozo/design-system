"use client";

import { Alert } from "@/components/design-system/alert";
import { Typography } from "@/components/design-system/typography";

// crudita-frontend's own copy imports this from @/lib/types instead --
// meaningless here, so the exact same string union is redeclared
// locally (src/lib/types.ts there is the source of truth, copy from
// there if it ever changes).
export type ActionErrorType = "permission" | "auth" | "not-found" | "server";

interface ApiErrorBannerProps {
  message: string;
  errorType?: ActionErrorType;
}

export function ApiErrorBanner({ message, errorType }: ApiErrorBannerProps) {
  if (errorType === "permission") {
    return (
      <Alert severity="warning" title="Acceso restringido">
        {message}
      </Alert>
    );
  }

  if (errorType === "auth") {
    return (
      <Alert severity="info" title="Sesión expirada">
        {message}
      </Alert>
    );
  }

  return (
    <Alert severity="error" title="Error al comunicarse con el servidor">
      <Typography variant="body2" className="break-all font-mono text-inherit">
        {message}
      </Typography>
    </Alert>
  );
}

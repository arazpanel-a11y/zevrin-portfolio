"use client";

import { useTheme } from "next-themes";
import { Toaster } from "sonner";
import type { ComponentProps } from "react";

export function AppToaster({ position }: Pick<ComponentProps<typeof Toaster>, "position">) {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      richColors
      closeButton
      position={position}
    />
  );
}

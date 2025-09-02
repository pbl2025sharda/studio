"use client";

import { ReactNode } from "react";
import { SosProvider } from "@/contexts/sos-context";
import { Toaster } from "@/components/ui/toaster";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SosProvider>
      {children}
      <Toaster />
    </SosProvider>
  );
}

"use client";

import { Toaster } from "@/components/ui/toaster";
import { UserProgressProvider } from "@/context/user-progress-context";
import type { ReactNode } from "react";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <UserProgressProvider>
      {children}
      <Toaster />
    </UserProgressProvider>
  );
}

"use client";

import { useEffect } from "react";
import { useUserStore } from "@/entities/user/model/store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useUserStore();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light-theme");
      root.classList.remove("dark-theme");
    } else {
      root.classList.add("dark-theme");
      root.classList.remove("light-theme");
    }
  }, [theme]);

  return <>{children}</>;
}


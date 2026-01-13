"use client";

import { useUserStore } from "@/entities/user/model/store";
import styles from "./ThemeToggle.module.scss";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useUserStore();

  return (
    <button onClick={toggleTheme} className={styles.toggle} aria-label="Переключить тему">
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
};


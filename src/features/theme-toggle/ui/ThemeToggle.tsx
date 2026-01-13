/**
 * Компонент переключения темы приложения
 * 
 * Отображает кнопку для переключения между темной и светлой темами.
 * Иконка меняется в зависимости от текущей темы:
 * - В темной теме показываем солнце ☀️ (чтобы переключить на светлую)
 * - В светлой теме показываем луну 🌙 (чтобы переключить на темную)
 */

"use client";

import { useUserStore } from "@/entities/user/model/store";
import styles from "./ThemeToggle.module.scss";

export const ThemeToggle = () => {
  // Получаем текущую тему и функцию для её переключения из глобального store
  const { theme, toggleTheme } = useUserStore();

  return (
    <button
      onClick={toggleTheme}
      className={styles.toggle}
      aria-label="Переключить тему"
    >
      {/* Показываем иконку в зависимости от текущей темы */}
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
};


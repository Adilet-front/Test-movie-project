/**
 * Компонент переключения темы приложения
 * 
 * Отображает кнопку для переключения между темной и светлой темами.
 * Иконка меняется в зависимости от текущей темы:
 * - В темной теме показываем солнце ☀️ (чтобы переключить на светлую)
 * - В светлой теме показываем луну 🌙 (чтобы переключить на темную)
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUserStore } from "@/entities/user/model/store";
import styles from "./ThemeToggle.module.scss";

export const ThemeToggle = () => {
  // Получаем текущую тему и функцию для её переключения из глобального store
  const { theme, toggleTheme } = useUserStore();
  const pathname = usePathname();

  const isFavoritesPage = pathname?.startsWith("/favorites");

  return (
    <div className={styles.wrapper}>
      {/* На всех страницах, кроме избранного, показываем ссылку "Избранное" */}
      {!isFavoritesPage && (
        <Link href="/favorites" className={styles.favoritesLink}>
          Избранное
        </Link>
      )}
      <button
        onClick={toggleTheme}
        className={styles.toggle}
        aria-label="Переключить тему"
      >
        {/* Показываем иконку в зависимости от текущей темы */}
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </div>
  );
};


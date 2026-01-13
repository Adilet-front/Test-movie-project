/**
 * Конфигурация темы приложения
 * 
 * Определяет возможные темы и тему по умолчанию.
 * Используется в Zustand store и ThemeProvider для управления темой.
 */

// Тип темы: может быть только "dark" или "light"
export type Theme = "dark" | "light";

// Тема по умолчанию при первом запуске приложения
export const DEFAULT_THEME: Theme = "dark";


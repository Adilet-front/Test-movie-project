/**
 * Глобальный store для настроек пользователя
 * 
 * Использует Zustand - легковесную библиотеку для управления состоянием.
 * Хранит настройки темы приложения (темная/светлая).
 * 
 * Zustand предпочтительнее Redux для простых случаев, так как:
 * - Меньше boilerplate кода
 * - Не требует провайдеров (хотя можно использовать)
 * - Проще в использовании
 * - Хорошо работает с TypeScript
 */

import { create } from "zustand";
import { Theme, DEFAULT_THEME } from "@/shared/config/theme";

interface UserState {
  theme: Theme; // Текущая тема приложения
  setTheme: (theme: Theme) => void; // Установить тему напрямую
  toggleTheme: () => void; // Переключить тему (темная ↔ светлая)
}

export const useUserStore = create<UserState>((set) => ({
  // Начальное состояние - тема по умолчанию
  theme: DEFAULT_THEME,
  
  // Функция для установки конкретной темы
  setTheme: (theme) => set({ theme }),
  
  // Функция для переключения темы (если темная → светлая, если светлая → темная)
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),
}));

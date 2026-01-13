/**
 * Провайдер темы приложения
 * 
 * Этот компонент синхронизирует состояние темы из Zustand store с CSS классами на корневом HTML элементе.
 * Когда тема меняется, мы добавляем/удаляем классы light-theme или dark-theme,
 * что позволяет CSS переменным автоматически меняться во всем приложении.
 * 
 * Используем useEffect, чтобы применять изменения только на клиенте (в браузере),
 * так как document недоступен во время серверного рендеринга Next.js.
 */

"use client";

import { useEffect } from "react";
import { useUserStore } from "@/entities/user/model/store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Получаем текущую тему из глобального store
  const { theme } = useUserStore();

  // При изменении темы обновляем классы на корневом HTML элементе
  useEffect(() => {
    const root = document.documentElement; // Получаем <html> элемент
    
    if (theme === "light") {
      root.classList.add("light-theme");
      root.classList.remove("dark-theme");
    } else {
      root.classList.add("dark-theme");
      root.classList.remove("light-theme");
    }
  }, [theme]); // Эффект срабатывает при изменении темы

  return <>{children}</>;
}


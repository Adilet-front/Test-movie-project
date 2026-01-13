/**
 * Провайдер React Query для всего приложения
 * 
 * React Query (TanStack Query) нужен для управления серверным состоянием:
 * - Кеширование данных от API
 * - Автоматическое обновление данных
 * - Управление состояниями загрузки и ошибок
 * - Оптимистичные обновления
 * 
 * QueryClient создается один раз при монтировании компонента и переиспользуется
 * для всех запросов в приложении. Используем useState с функцией-инициализатором,
 * чтобы создать client только один раз, даже если компонент перерендерится.
 */

"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export function ReactQueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Создаем QueryClient один раз при первом рендере
  // Используем функцию-инициализатор, чтобы избежать повторного создания при ре-рендерах
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

// src/features/auth-status/ui/AuthStatusWidget.tsx
"use client"; // Убедитесь, что компонент клиентский

import { useAuthStatusQuery } from "@/features/fetch-posts/api/postsApi";

export function AuthStatusWidget() {
  const { data, isLoading, isError, error } = useAuthStatusQuery();

  if (isLoading) {
    return <div>Проверка статуса API...</div>;
  }

  if (isError) {
    return <div>Ошибка при подключении к API: {error.message}</div>;
  }

  return (
    <div>
      <h2>Статус TheMovieDB API:</h2>
      <p>Сообщение: {data?.status_message}</p>
      <p>Успешно: {data?.success ? "Да" : "Нет"}</p>
      <p>Код статуса: {data?.status_code}</p>
    </div>
  );
}

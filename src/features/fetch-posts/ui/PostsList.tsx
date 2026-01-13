"use client";

// Импортируем правильный хук из правильного места
import { useAuthStatusQuery } from "@/features/fetch-posts/api/postsApi";

// Этот интерфейс Post теперь не нужен, так как мы используем AuthStatusResponse
/* interface Post {
  id: number;
  title: string;
} */

// Переименуем компонент в AuthStatusWidget, чтобы было понятнее
export const AuthStatusWidget = () => {
  // Хук возвращает данные типа AuthStatusResponse
  const { data, isLoading, isError } = useAuthStatusQuery();

  if (isLoading) return <div>Загрузка статуса API...</div>;
  if (isError) return <div>Произошла ошибка при подключении к API.</div>;

  // Теперь data — это объект, и мы обращаемся к его свойствам напрямую
  return (
    <div>
      <h2>Статус TheMovieDB API:</h2>
      <p>Успешно: **{data?.success ? "Да" : "Нет"}**</p>
      <p>Сообщение: {data?.status_message}</p>
    </div>
  );
};

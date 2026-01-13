/**
 * Главная страница приложения
 * 
 * Отображает:
 * - Кнопку переключения темы (в правом верхнем углу)
 * - Список популярных фильмов с поиском
 */

import { PopularMoviesList } from "@/features/movie-list/ui/PopularMoviesList";
import { ThemeToggle } from "@/features/theme-toggle/ui/ThemeToggle";

export default function Home() {
  return (
    <main>
      {/* Кнопка для переключения темы приложения */}
      <ThemeToggle />
      {/* Основной компонент со списком фильмов */}
      <PopularMoviesList />
    </main>
  );
}

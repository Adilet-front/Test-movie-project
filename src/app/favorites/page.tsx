/**
 * Страница избранных фильмов
 *
 * Роут: /favorites
 */

"use client";

import { FavoritesList } from "@/features/add-to-favorites/ui/FavoritesList";
import { ThemeToggle } from "@/features/theme-toggle/ui/ThemeToggle";

export default function FavoritesPage() {
  return (
    <main>
      {/* Кнопка и ссылка \"Избранное\" закреплены в правом верхнем углу */}
      <ThemeToggle />
      <FavoritesList />
    </main>
  );
}



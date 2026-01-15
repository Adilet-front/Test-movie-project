/**
 * Компонент карточки фильма
 * 
 * Отображает информацию о фильме:
 * - Постер фильма (или заглушка, если постера нет)
 * - Рейтинг фильма
 * - Название
 * - Год выхода
 * - Краткое описание
 * 
 * Карточка кликабельна и ведет на страницу детальной информации о фильме.
 */

"use client";

import { Movie } from "../api/moviesApi";
import Link from "next/link";
import { FavoriteButton } from "@/features/add-to-favorites/ui/FavoriteButton";
import styles from "./MovieCard.module.scss";

interface MovieCardProps {
  movie: Movie; // Данные о фильме для отображения
  className?: string;
}

// Базовый URL для получения изображений от TMDB API
// w500 означает ширину 500px (TMDB предоставляет разные размеры)
const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const MovieCard = ({ movie, className }: MovieCardProps) => {
  // Формируем полный URL постера, если он есть
  // TMDB возвращает только путь вида "/abc123.jpg", нужно добавить базовый URL
  const posterUrl = movie.poster_path
    ? `${POSTER_BASE_URL}${movie.poster_path}`
    : null;

  /**
   * Форматируем дату выхода фильма
   * Из формата "YYYY-MM-DD" извлекаем только год
   */
  const formatDate = (dateString: string) => {
    if (!dateString) return "Не указана";
    const date = new Date(dateString);
    return date.getFullYear();
  };

  const cardClassName = className ? `${styles.card} ${className}` : styles.card;

  return (
    <Link href={`/movie/${movie.id}`} className={cardClassName}>
      <div className={styles.posterWrapper}>
        {posterUrl ? (
          <img src={posterUrl} alt={movie.title} className={styles.poster} />
        ) : (
          <div className={styles.posterPlaceholder}>
            {movie.title.charAt(0)}
          </div>
        )}
        <div className={styles.rating}>{movie.vote_average.toFixed(1)}</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{movie.title}</h3>
        <div className={styles.meta}>
          <span className={styles.releaseDate}>{formatDate(movie.release_date)}</span>
          <FavoriteButton movie={movie} showLabel={false} />
        </div>
        {movie.overview && (
          <p className={styles.overview}>{movie.overview}</p>
        )}
      </div>
    </Link>
  );
};

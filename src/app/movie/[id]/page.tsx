/**
 * Страница детальной информации о фильме
 * 
 * Динамический маршрут Next.js: /movie/[id]
 * 
 * Отображает полную информацию о фильме:
 * - Большой постер и фоновое изображение (backdrop)
 * - Название, год, рейтинг, длительность
 * - Жанры
 * - Полное описание
 * - Список актеров с фотографиями
 * 
 * В Next.js 16 params является Promise, поэтому используем React.use()
 * для разворачивания Promise и получения id фильма.
 */

"use client";

import { useMovieDetailsQuery } from "@/entities/movies/api/moviesApi";
import { FavoriteButton } from "@/features/add-to-favorites/ui/FavoriteButton";
import { SimilarMoviesSection } from "@/features/similar-movies/ui/SimilarMoviesSection";
import { MovieTrailersButton } from "@/features/movie-trailers/ui/MovieTrailersButton";
import { ShareMovieButton } from "@/features/share-movie/ui/ShareMovieButton";
import { DonateSiteWidget } from "@/features/donate-site/ui/DonateSiteWidget";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { use } from "react";
import styles from "./MovieDetailsPage.module.scss";

export default function MovieDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>; // В Next.js 16 params - это Promise
}) {
  // Разворачиваем Promise с помощью React.use() для получения id фильма
  const { id } = use(params);
  const router = useRouter(); // Для навигации (кнопка "Назад")
  
  // Загружаем детальную информацию о фильме по ID
  const { data: movie, isLoading, error } = useMovieDetailsQuery(id);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка информации о фильме...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          Произошла ошибка при загрузке фильма. Попробуйте позже.
        </div>
        <button onClick={() => router.back()} className={styles.backButton}>
          Назад
        </button>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Фильм не найден</div>
        <button onClick={() => router.back()} className={styles.backButton}>
          Назад
        </button>
      </div>
    );
  }

  // Формируем полные URL для изображений
  // w1280 - это ширина backdrop изображения (фонового), w500 - постер
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  /**
   * Форматируем длительность фильма из минут в читаемый формат
   * Пример: 125 минут → "2ч 5м"
   */
  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}ч ${mins}м`;
  };

  // Получаем топ-10 актеров из списка всех актеров фильма
  const topCast = movie.credits?.cast.slice(0, 10) || [];

  return (
    <div className={styles.container}>
      {backdropUrl && (
        <div className={styles.backdrop}>
          <img src={backdropUrl} alt={movie.title} />
          <div className={styles.backdropOverlay} />
        </div>
      )}

      <div className={styles.content}>
        <button onClick={() => router.back()} className={styles.backButton}>
          ← Назад к списку
        </button>

        <div className={styles.movieInfo}>
          {posterUrl && (
            <div className={styles.poster}>
              <img src={posterUrl} alt={movie.title} />
            </div>
          )}

          <div className={styles.details}>
            <div className={styles.titleRow}>
            <h1 className={styles.title}>{movie.title}</h1>
              <FavoriteButton movie={movie} />
            </div>

            <div className={styles.meta}>
              <span className={styles.releaseDate}>
                {new Date(movie.release_date).getFullYear()}
              </span>
              {movie.runtime > 0 && (
                <span className={styles.runtime}>
                  {formatRuntime(movie.runtime)}
                </span>
              )}
              <div className={styles.rating}>
                ⭐ {movie.vote_average.toFixed(1)}
              </div>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className={styles.genres}>
                {movie.genres.map((genre) => (
                  <span key={genre.id} className={styles.genre}>
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className={styles.overview}>
              <h2>Описание</h2>
              <p>{movie.overview || "Описание отсутствует"}</p>
            </div>

            <div className={styles.actionsRow}>
              <MovieTrailersButton movieId={id} movieTitle={movie.title} />
              <ShareMovieButton movieId={id} movieTitle={movie.title} />
            </div>

            <DonateSiteWidget movieId={String(movie.id)} />

            {topCast.length > 0 && (
              <div className={styles.cast}>
                <h2>В главных ролях</h2>
                <div className={styles.castList}>
                  {topCast.map((actor) => (
                    <Link
                      key={actor.id}
                      href={`/person/${actor.id}`}
                      className={styles.castItem}
                    >
                      {actor.profile_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                          alt={actor.name}
                          className={styles.castPhoto}
                        />
                      ) : (
                        <div className={styles.castPhotoPlaceholder}>
                          {actor.name.charAt(0)}
                        </div>
                      )}
                      <div className={styles.castInfo}>
                        <div className={styles.castName}>{actor.name}</div>
                        <div className={styles.castCharacter}>
                          {actor.character}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <SimilarMoviesSection movieId={id} />
          </div>
        </div>
      </div>
    </div>
  );
}

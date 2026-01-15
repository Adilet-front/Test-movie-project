/**
 * Секция похожих фильмов на странице деталей
 */

"use client";

import { MovieCard } from "@/entities/movies/ui/MovieCard";
import { useSimilarMoviesQuery } from "@/entities/movies/api/moviesApi";
import styles from "./SimilarMoviesSection.module.scss";

interface SimilarMoviesSectionProps {
  movieId: string;
}

export const SimilarMoviesSection = ({
  movieId,
}: SimilarMoviesSectionProps) => {
  const { data, isLoading, isError } = useSimilarMoviesQuery(movieId);
  const movies = data?.results.slice(0, 12) || [];

  if (isError) {
    return null;
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Похожие фильмы</h2>
      {isLoading ? (
        <div className={styles.loading}>Загрузка похожих фильмов...</div>
      ) : movies.length === 0 ? (
        <div className={styles.empty}>Похожие фильмы не найдены</div>
      ) : (
        <div className={styles.list}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} className={styles.card} />
          ))}
        </div>
      )}
    </section>
  );
};

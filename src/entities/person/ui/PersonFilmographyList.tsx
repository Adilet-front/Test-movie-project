/**
 * Фильмография актера с локальной пагинацией.
 */

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PersonMovieCredit } from "../api/personApi";
import styles from "./PersonFilmographyList.module.scss";

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w342";
const PAGE_SIZE = 12;

interface PersonFilmographyListProps {
  credits: PersonMovieCredit[];
}

const formatYear = (dateValue?: string) => {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return date.getFullYear();
};

export const PersonFilmographyList = ({
  credits,
}: PersonFilmographyListProps) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleCredits = useMemo(
    () => credits.slice(0, visibleCount),
    [credits, visibleCount]
  );

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, credits.length));
  };

  return (
    <div className={styles.filmography}>
      <div className={styles.grid}>
        {visibleCredits.map((movie) => {
          const posterUrl = movie.poster_path
            ? `${POSTER_BASE_URL}${movie.poster_path}`
            : null;

          return (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}`}
              className={styles.card}
            >
              <div className={styles.posterWrapper}>
                {posterUrl ? (
                  <img
                    src={posterUrl}
                    alt={movie.title}
                    className={styles.poster}
                  />
                ) : (
                  <div className={styles.posterPlaceholder}>
                    {movie.title.charAt(0)}
                  </div>
                )}
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.title}>{movie.title}</h3>
                <div className={styles.meta}>
                  <span>{formatYear(movie.release_date)}</span>
                  {movie.character && (
                    <span className={styles.character}>{movie.character}</span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {credits.length > visibleCount && (
        <button className={styles.showMore} onClick={handleShowMore}>
          Показать еще
        </button>
      )}
    </div>
  );
};

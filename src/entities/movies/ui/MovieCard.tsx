"use client";

import { Movie } from "../api/moviesApi";
import Link from "next/link";
import styles from "./MovieCard.module.scss";

interface MovieCardProps {
  movie: Movie;
}

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const MovieCard = ({ movie }: MovieCardProps) => {
  const posterUrl = movie.poster_path
    ? `${POSTER_BASE_URL}${movie.poster_path}`
    : null;

  const formatDate = (dateString: string) => {
    if (!dateString) return "Не указана";
    const date = new Date(dateString);
    return date.getFullYear();
  };

  return (
    <Link href={`/movie/${movie.id}`} className={styles.card}>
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
        </div>
        {movie.overview && (
          <p className={styles.overview}>{movie.overview}</p>
        )}
      </div>
    </Link>
  );
};

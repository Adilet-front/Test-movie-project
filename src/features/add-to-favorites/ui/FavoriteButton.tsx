import React from "react";
import { FavoriteMovie, useFavoritesStore } from "../model/favoritesStore";
import styles from "./FavoriteButton.module.scss";

interface FavoriteButtonProps {
  movie: FavoriteMovie;
  showLabel?: boolean;
}

export const FavoriteButton = ({ movie, showLabel = true }: FavoriteButtonProps) => {
  const isFavorite = useFavoritesStore((state) => state.isFavorite(movie.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${styles.button} ${isFavorite ? styles.active : ""}`}
      aria-pressed={isFavorite}
    >
      <span className={styles.icon}>{isFavorite ? "♥" : "♡"}</span>
      {showLabel && (
        <span className={styles.label}>
          {isFavorite ? "В избранном" : "В избранное"}
        </span>
      )}
    </button>
  );
};


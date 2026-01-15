"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MovieCard } from "@/entities/movies/ui/MovieCard";
import { useFavoritesStore } from "../model/favoritesStore";
import styles from "./FavoritesList.module.scss";

export const FavoritesList = () => {
  const [isMounted, setIsMounted] = useState(false);
  const favorites = useFavoritesStore((state) => state.favorites);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={styles.loading}>
        <div className={styles.header}>
          <h1 className={styles.title}>Избранные фильмы</h1>
          <Link href="/" className={styles.backButton}>
            ← На главную
          </Link>
        </div>
        <p>Загрузка избранных фильмов...</p>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.header}>
          <h1 className={styles.title}>Избранные фильмы</h1>
          <Link href="/" className={styles.backButton}>
            ← На главную
          </Link>
        </div>
        <p>У вас пока нет избранных фильмов.</p>
        <p>Добавьте фильмы в избранное, чтобы они появились здесь.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Избранные фильмы</h1>
        <Link href="/" className={styles.backButton}>
          ← На главную
        </Link>
      </div>
      <div className={styles.grid}>
        {favorites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

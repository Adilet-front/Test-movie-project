"use client";

import {
  usePopularMoviesInfiniteQuery,
  useSearchMoviesInfiniteQuery,
  Movie,
} from "@/entities/movies/api/moviesApi";
import { MovieCard } from "@/entities/movies/ui/MovieCard";
import { useDebounce } from "@/shared/lib/useDebounce";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./PopularMoviesList.module.scss";

export const PopularMoviesList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const {
    data: popularData,
    error: popularError,
    isLoading: isLoadingPopular,
    fetchNextPage: fetchNextPopularPage,
    hasNextPage: hasNextPopularPage,
    isFetchingNextPage: isFetchingNextPopularPage,
  } = usePopularMoviesInfiniteQuery();

  const {
    data: searchData,
    error: searchError,
    isLoading: isLoadingSearch,
    fetchNextPage: fetchNextSearchPage,
    hasNextPage: hasNextSearchPage,
    isFetchingNextPage: isFetchingNextSearchPage,
  } = useSearchMoviesInfiniteQuery(debouncedSearchQuery);

  // Определяем, какой источник данных использовать
  const isSearchMode = debouncedSearchQuery.length > 0;
  const data = isSearchMode ? searchData : popularData;
  const error = isSearchMode ? searchError : popularError;
  const isLoading = isSearchMode ? isLoadingSearch : isLoadingPopular;
  const fetchNextPage = isSearchMode ? fetchNextSearchPage : fetchNextPopularPage;
  const hasNextPage = isSearchMode ? hasNextSearchPage : hasNextPopularPage;
  const isFetchingNextPage = isSearchMode
    ? isFetchingNextSearchPage
    : isFetchingNextPopularPage;

  const intersectionObserverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!intersectionObserverRef.current) return;
    if (!hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(intersectionObserverRef.current);

    return () => {
      if (intersectionObserverRef.current) {
        observer.unobserve(intersectionObserverRef.current);
      }
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  // Убираем дубликаты фильмов по id
  const allMovies = useMemo(() => {
    const movies = data?.pages.flatMap((page) => page.results) || [];
    const uniqueMoviesMap = new Map<number, Movie>();
    
    movies.forEach((movie) => {
      if (!uniqueMoviesMap.has(movie.id)) {
        uniqueMoviesMap.set(movie.id, movie);
      }
    });
    
    return Array.from(uniqueMoviesMap.values());
  }, [data]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          {isSearchMode ? `Результаты поиска: "${debouncedSearchQuery}"` : "Популярные фильмы"}
        </h1>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Поиск фильмов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {isLoading && (
        <div className={styles.loading}>Загрузка фильмов...</div>
      )}

      {error && (
        <div className={styles.error}>
          Произошла ошибка: {error.message}
        </div>
      )}

      {!isLoading && !error && allMovies.length === 0 && (
        <div className={styles.emptyState}>
          <h3>Фильмы не найдены</h3>
          <p>
            {isSearchMode
              ? "Попробуйте изменить поисковый запрос"
              : "Попробуйте обновить страницу"}
          </p>
        </div>
      )}

      {!isLoading && !error && allMovies.length > 0 && (
        <>
          <div className={styles.moviesGrid}>
            {allMovies.map((movie: Movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <div ref={intersectionObserverRef} className={styles.loadMoreTrigger}>
            {isFetchingNextPage && (
              <div className={styles.loadMoreText}>Загрузка...</div>
            )}
            {!hasNextPage && !isFetchingNextPage && allMovies.length > 0 && (
              <div className={styles.loadMoreText}>
                {isSearchMode
                  ? "Все результаты загружены"
                  : "Все популярные фильмы загружены"}
              </div>
            )}
            {hasNextPage && !isFetchingNextPage && (
              <button
                onClick={() => fetchNextPage()}
                className={styles.loadMoreButton}
              >
                Загрузить еще
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

/**
 * Компонент списка популярных фильмов с поиском
 * 
 * Этот компонент отображает список фильмов с возможностью:
 * - Просмотра популярных фильмов с бесконечной прокруткой
 * - Поиска фильмов по названию с debounce
 * - Автоматической загрузки следующих страниц при прокрутке
 * 
 * Использует Intersection Observer API для определения, когда пользователь
 * доскроллил до конца списка, чтобы загрузить следующую страницу.
 */

"use client";

import {
  useDiscoverMoviesInfiniteQuery,
  useSearchMoviesInfiniteQuery,
  Movie,
} from "@/entities/movies/api/moviesApi";
import { MovieCard } from "@/entities/movies/ui/MovieCard";
import { FilterPanel } from "@/features/movie-filters/ui/FilterPanel";
import { useMoviesFilterStore } from "@/features/movie-filters/model/filtersStore";
import { useDebounce } from "@/shared/lib/useDebounce";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./PopularMoviesList.module.scss";

export const PopularMoviesList = () => {
  // Состояние поисковой строки (обновляется при каждом нажатии клавиши)
  const [searchQuery, setSearchQuery] = useState("");
  
  // Отложенное значение поискового запроса (обновляется только через 500ms после последнего изменения)
  // Это нужно, чтобы не отправлять запросы на каждое нажатие клавиши
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { genreIds, yearFrom, yearTo, minRating, sortBy } = useMoviesFilterStore();

  // Загружаем фильмы через discover с параметрами фильтрации/сортировки (TMDB)
  const {
    data: discoverData,
    error: discoverError,
    isLoading: isLoadingDiscover,
    fetchNextPage: fetchNextDiscoverPage,
    hasNextPage: hasNextDiscoverPage,
    isFetchingNextPage: isFetchingNextDiscoverPage,
  } = useDiscoverMoviesInfiniteQuery({
    genreIds,
    yearFrom,
    yearTo,
    minRating,
    sortBy,
  });

  // Загружаем результаты поиска (активен только при наличии текста в поисковой строке)
  const {
    data: searchData,
    error: searchError,
    isLoading: isLoadingSearch,
    fetchNextPage: fetchNextSearchPage,
    hasNextPage: hasNextSearchPage,
    isFetchingNextPage: isFetchingNextSearchPage,
  } = useSearchMoviesInfiniteQuery(debouncedSearchQuery);

  /**
   * Определяем, какой источник данных использовать:
   * - Если есть поисковый запрос (после debounce) - показываем результаты поиска
   * - Если поисковый запрос пустой - показываем популярные фильмы
   */
  const isSearchMode = debouncedSearchQuery.length > 0;
  const data = isSearchMode ? searchData : discoverData;
  const error = isSearchMode ? searchError : discoverError;
  const isLoading = isSearchMode ? isLoadingSearch : isLoadingDiscover;
  const fetchNextPage = isSearchMode ? fetchNextSearchPage : fetchNextDiscoverPage;
  const hasNextPage = isSearchMode ? hasNextSearchPage : hasNextDiscoverPage;
  const isFetchingNextPage = isSearchMode
    ? isFetchingNextSearchPage
    : isFetchingNextDiscoverPage;

  // Ref для элемента-триггера, который определяет, когда нужно загрузить следующую страницу
  const intersectionObserverRef = useRef<HTMLDivElement>(null);

  /**
   * Настройка Intersection Observer для автоматической загрузки следующей страницы
   * 
   * Intersection Observer отслеживает, когда элемент-триггер появляется в области видимости.
   * Когда это происходит, мы автоматически загружаем следующую страницу фильмов.
   */
  useEffect(() => {
    if (!intersectionObserverRef.current) return;
    if (!hasNextPage || isFetchingNextPage) return; // Не загружаем, если страниц больше нет или уже идет загрузка

    const observer = new IntersectionObserver(
      (entries) => {
        // Если триггер виден на 10% (threshold: 0.1), загружаем следующую страницу
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 } // Загрузка начнется, когда элемент будет виден на 10%
    );

    observer.observe(intersectionObserverRef.current);

    // Очистка: отписываемся от наблюдения при размонтировании или изменении зависимостей
    return () => {
      if (intersectionObserverRef.current) {
        observer.unobserve(intersectionObserverRef.current);
      }
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  /**
   * Объединяем все страницы в один массив и убираем дубликаты
   * 
   * React Query возвращает данные в формате { pages: [page1, page2, ...] },
   * где каждый page содержит { results: [movies], page, total_pages }.
   * 
   * flatMap объединяет все results в один массив.
   * Map используется для удаления дубликатов по ID (на случай, если один и тот же фильм
   * попал в разные страницы при переключении между популярными и поиском).
   */
  const rawMovies = useMemo(() => {
    const movies = data?.pages.flatMap((page) => page.results) || [];
    const uniqueMoviesMap = new Map<number, Movie>();
    
    // Используем Map для хранения уникальных фильмов по ID
    // Если фильм с таким ID уже есть, пропускаем его
    movies.forEach((movie) => {
      if (!uniqueMoviesMap.has(movie.id)) {
        uniqueMoviesMap.set(movie.id, movie);
      }
    });
    
    return Array.from(uniqueMoviesMap.values());
  }, [data]);

  const allMovies = useMemo(() => {
    let result = [...rawMovies];

    // В режиме поиска применяем фильтры на клиенте (у /search/movie меньше возможностей)
    if (isSearchMode) {
      if (yearFrom) {
        result = result.filter((movie) => (movie.release_date || "").slice(0, 4) >= yearFrom);
      }
      if (yearTo) {
        result = result.filter((movie) => (movie.release_date || "").slice(0, 4) <= yearTo);
      }
      if (genreIds.length > 0) {
        result = result.filter((movie) =>
          (movie.genre_ids || []).some((id) => genreIds.includes(id))
        );
      }
    }

    if (minRating > 0) {
      result = result.filter((movie) => movie.vote_average >= minRating);
    }

    // Сортировку в режиме "популярные" делает API (discover), в режиме поиска — клиент
    if (isSearchMode) {
      result.sort((a, b) => {
        switch (sortBy) {
          case "vote_average.desc":
            return b.vote_average - a.vote_average;
          case "vote_average.asc":
            return a.vote_average - b.vote_average;
          case "primary_release_date.desc":
            return (b.release_date || "").localeCompare(a.release_date || "");
          case "primary_release_date.asc":
            return (a.release_date || "").localeCompare(b.release_date || "");
          case "popularity.asc":
          case "popularity.desc":
          default:
            return 0;
        }
      });
    }

    return result;
  }, [rawMovies, isSearchMode, genreIds, yearFrom, yearTo, minRating, sortBy]);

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
        <FilterPanel />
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

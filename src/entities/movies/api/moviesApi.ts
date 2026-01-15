/**
 * API для работы с фильмами через TMDB API
 * 
 * Этот модуль содержит все функции и хуки для получения данных о фильмах:
 * - Список популярных фильмов с пагинацией
 * - Детальная информация о фильме
 * - Поиск фильмов по названию
 * 
 * Использует React Query для кеширования и управления состоянием запросов.
 */

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { apiInstance } from "@/shared/api/instance";
import type { SortOption } from "@/features/movie-filters/model/filtersStore";

/**
 * Типы данных, которые мы получаем от TMDB API
 * Эти интерфейсы описывают структуру ответов от API
 */

// Базовая информация о фильме (используется в списках)
export interface Movie {
  id: number;
  title: string;
  overview: string; // Краткое описание фильма
  release_date: string; // Дата выхода в формате YYYY-MM-DD
  poster_path: string | null; // Путь к постеру (нужно добавить базовый URL)
  vote_average: number; // Средняя оценка от 0 до 10
  genre_ids?: number[]; // Массив ID жанров
}

// Жанр фильма
export interface Genre {
  id: number;
  name: string;
}

// Информация об актере в фильме
export interface Cast {
  id: number;
  name: string;
  character: string; // Имя персонажа, которого играет актер
  profile_path: string | null; // Путь к фотографии актера
}

// Расширенная информация о фильме (используется на странице деталей)
export interface MovieDetails extends Movie {
  backdrop_path: string | null; // Фоновое изображение для страницы деталей
  genres: Genre[]; // Массив объектов жанров (не только ID)
  runtime: number; // Длительность фильма в минутах
  production_companies: Array<{
    id: number;
    name: string;
    logo_path: string | null;
  }>;
  credits?: {
    cast: Cast[]; // Список актеров (запрашивается через append_to_response)
  };
}

// Ответ API для пагинированных списков
interface ApiPageResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface DiscoverMoviesParams {
  genreIds?: number[];
  yearFrom?: string;
  yearTo?: string;
  minRating?: number;
  sortBy?: SortOption;
}

/**
 * Функции для выполнения запросов к API
 * Эти функции используются внутри хуков React Query
 */

// Получение списка популярных фильмов с поддержкой пагинации
const fetchPopularMovies = async ({
  pageParam = 1,
}): Promise<ApiPageResponse> => {
  const response = await apiInstance.get("/movie/popular", {
    params: { page: pageParam },
  });
  return response.data;
};

// Получение детальной информации о фильме по его ID
// append_to_response позволяет получить дополнительную информацию (например, актеров) в одном запросе
const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
  const response = await apiInstance.get(`/movie/${movieId}`, {
    params: {
      append_to_response: "credits", // Запрашиваем информацию об актерах вместе с деталями фильма
    },
  });
  return response.data;
};

// Получение похожих фильмов по ID фильма
const fetchSimilarMovies = async (movieId: string): Promise<ApiPageResponse> => {
  const response = await apiInstance.get(`/movie/${movieId}/similar`);
  return response.data;
};

// Поиск фильмов по названию с поддержкой пагинации
const searchMovies = async ({
  pageParam = 1,
  query,
}: {
  pageParam?: number;
  query: string;
}): Promise<ApiPageResponse> => {
  const response = await apiInstance.get("/search/movie", {
    params: {
      query,
      page: pageParam,
    },
  });
  return response.data;
};

const fetchMovieGenres = async (): Promise<{ genres: Genre[] }> => {
  const response = await apiInstance.get("/genre/movie/list");
  return response.data;
};

const discoverMovies = async ({
  pageParam = 1,
  params,
}: {
  pageParam?: number;
  params: DiscoverMoviesParams;
}): Promise<ApiPageResponse> => {
  const response = await apiInstance.get("/discover/movie", {
    params: {
      page: pageParam,
      include_adult: false,
      include_video: false,
      with_genres: params.genreIds?.length ? params.genreIds.join(",") : undefined,
      "primary_release_date.gte": params.yearFrom ? `${params.yearFrom}-01-01` : undefined,
      "primary_release_date.lte": params.yearTo ? `${params.yearTo}-12-31` : undefined,
      "vote_average.gte": params.minRating && params.minRating > 0 ? params.minRating : undefined,
      sort_by: params.sortBy || "popularity.desc",
    },
  });
  return response.data;
};

/**
 * React Query хуки для использования в компонентах
 * Эти хуки автоматически управляют кешированием, обновлением и состояниями загрузки
 */

/**
 * Хук для получения списка популярных фильмов с бесконечной прокруткой
 * 
 * useInfiniteQuery позволяет загружать данные порциями (страницами) и автоматически
 * объединять их в один массив. Когда пользователь доскроллит до конца, можно загрузить следующую страницу.
 * 
 * @returns {Object} Объект с данными, состоянием загрузки, ошибками и функцией fetchNextPage
 */
export const usePopularMoviesInfiniteQuery = () => {
  return useInfiniteQuery({
    queryKey: ["popularMovies"], // Уникальный ключ для кеширования
    queryFn: fetchPopularMovies, // Функция для получения данных
    initialPageParam: 1, // Начальная страница
    // Функция, которая определяет, есть ли следующая страница и какой у неё номер
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined; // undefined означает, что страниц больше нет
    },
  });
};

/**
 * Хук для получения детальной информации о конкретном фильме
 * 
 * @param {string} movieId - ID фильма для получения деталей
 * @returns {Object} Объект с данными фильма, состоянием загрузки и ошибками
 * 
 * enabled: false означает, что запрос не выполнится, пока movieId не будет определен
 */
export const useMovieDetailsQuery = (movieId: string) => {
  return useQuery({
    queryKey: ["movieDetails", movieId], // Ключ включает ID, чтобы кеш был уникальным для каждого фильма
    queryFn: () => fetchMovieDetails(movieId),
    enabled: !!movieId, // Запрос выполнится только если movieId существует
  });
};

/**
 * Хук для получения похожих фильмов
 *
 * @param {string} movieId - ID фильма
 * @returns {Object} Объект с похожими фильмами и состоянием загрузки
 */
export const useSimilarMoviesQuery = (movieId: string) => {
  return useQuery({
    queryKey: ["similarMovies", movieId],
    queryFn: () => fetchSimilarMovies(movieId),
    enabled: !!movieId,
  });
};

/**
 * Хук для поиска фильмов по названию с бесконечной прокруткой
 * 
 * @param {string} query - Поисковый запрос (название фильма)
 * @returns {Object} Объект с результатами поиска, состоянием загрузки и функцией fetchNextPage
 * 
 * enabled: false означает, что запрос не выполнится, пока пользователь не введет хотя бы один символ
 */
export const useSearchMoviesInfiniteQuery = (query: string) => {
  return useInfiniteQuery({
    queryKey: ["searchMovies", query], // Ключ включает query, чтобы результаты поиска кешировались отдельно
    queryFn: ({ pageParam = 1 }) => searchMovies({ pageParam, query }),
    initialPageParam: 1,
    enabled: query.length > 0, // Поиск запускается только при наличии текста в поисковой строке
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
};

export const useMovieGenresQuery = () => {
  return useQuery({
    queryKey: ["movieGenres"],
    queryFn: fetchMovieGenres,
    staleTime: 1000 * 60 * 60, // 1 час
  });
};

export const useDiscoverMoviesInfiniteQuery = (params: DiscoverMoviesParams) => {
  return useInfiniteQuery({
    queryKey: ["discoverMovies", params],
    queryFn: ({ pageParam = 1 }) => discoverMovies({ pageParam, params }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
};

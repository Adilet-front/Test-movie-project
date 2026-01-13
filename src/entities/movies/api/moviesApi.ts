import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { apiInstance } from "@/shared/api/instance";

// Типы данных
export interface Movie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  vote_average: number;
  genre_ids?: number[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieDetails extends Movie {
  backdrop_path: string | null;
  genres: Genre[];
  runtime: number;
  production_companies: Array<{
    id: number;
    name: string;
    logo_path: string | null;
  }>;
  credits?: {
    cast: Cast[];
  };
}

interface ApiPageResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const fetchPopularMovies = async ({
  pageParam = 1,
}): Promise<ApiPageResponse> => {
  const response = await apiInstance.get("/movie/popular", {
    params: { page: pageParam },
  });
  return response.data;
};

const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
  const response = await apiInstance.get(`/movie/${movieId}`, {
    params: {
      append_to_response: "credits",
    },
  });
  return response.data;
};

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

export const usePopularMoviesInfiniteQuery = () => {
  return useInfiniteQuery({
    queryKey: ["popularMovies"],
    queryFn: fetchPopularMovies,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
};

export const useMovieDetailsQuery = (movieId: string) => {
  return useQuery({
    queryKey: ["movieDetails", movieId],
    queryFn: () => fetchMovieDetails(movieId),
    enabled: !!movieId,
  });
};

export const useSearchMoviesInfiniteQuery = (query: string) => {
  return useInfiniteQuery({
    queryKey: ["searchMovies", query],
    queryFn: ({ pageParam = 1 }) => searchMovies({ pageParam, query }),
    initialPageParam: 1,
    enabled: query.length > 0,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
};

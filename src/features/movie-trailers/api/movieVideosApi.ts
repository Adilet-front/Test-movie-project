/**
 * API для получения трейлеров и видео фильма через TMDB API
 */

import { useQuery } from "@tanstack/react-query";
import { apiInstance } from "@/shared/api/instance";

export interface MovieVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
}

interface MovieVideosResponse {
  id: number;
  results: MovieVideo[];
}

const fetchMovieVideos = async (movieId: string): Promise<MovieVideosResponse> => {
  const response = await apiInstance.get(`/movie/${movieId}/videos`);
  return response.data;
};

export const useMovieVideosQuery = (movieId: string) => {
  return useQuery({
    queryKey: ["movieVideos", movieId],
    queryFn: () => fetchMovieVideos(movieId),
    enabled: !!movieId,
  });
};

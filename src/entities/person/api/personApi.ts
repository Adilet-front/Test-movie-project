/**
 * API для работы с информацией об актерах через TMDB API
 *
 * Этот модуль содержит функции и хуки для получения данных об актерах:
 * - Детальная информация об актере
 * - Фильмография (credits)
 */

import { useQuery } from "@tanstack/react-query";
import { apiInstance } from "@/shared/api/instance";

export interface PersonDetails {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  place_of_birth: string | null;
  profile_path: string | null;
  known_for_department?: string;
}

export interface PersonMovieCredit {
  id: number;
  title: string;
  character?: string;
  release_date?: string;
  poster_path: string | null;
}

interface PersonMovieCreditsResponse {
  cast: PersonMovieCredit[];
  crew: PersonMovieCredit[];
}

const fetchPersonDetails = async (personId: string): Promise<PersonDetails> => {
  const response = await apiInstance.get(`/person/${personId}`);
  return response.data;
};

const fetchPersonMovieCredits = async (
  personId: string
): Promise<PersonMovieCreditsResponse> => {
  const response = await apiInstance.get(`/person/${personId}/movie_credits`);
  return response.data;
};

export const usePersonDetailsQuery = (personId: string) => {
  return useQuery({
    queryKey: ["personDetails", personId],
    queryFn: () => fetchPersonDetails(personId),
    enabled: !!personId,
  });
};

export const usePersonMovieCreditsQuery = (personId: string) => {
  return useQuery({
    queryKey: ["personMovieCredits", personId],
    queryFn: () => fetchPersonMovieCredits(personId),
    enabled: !!personId,
  });
};

// src/entities/movies/api/moviesApi.ts
import { useQuery } from "@tanstack/react-query";
// Убедитесь, что путь к instance.ts правильный, возможно, '@/shared/api/instance'
import { apiInstance } from "@/shared/api/instance";

// 1. Типизация ответа (контракт данных от сервера)
interface AuthStatusResponse {
  success: boolean;
  status_code: number;
  status_message: string;
}

// 2. Функция, которая выполняет запрос через Axios
const fetchAuthStatus = async (): Promise<AuthStatusResponse> => {
  // Axios автоматически обрабатывает JSON и возвращает данные в response.data
  const response = await apiInstance.get("/authentication");
  return response.data;
};

// 3. Хук React Query для использования в компонентах
export const useAuthStatusQuery = () => {
  return useQuery<AuthStatusResponse, Error>({
    queryKey: ["authStatus"], // Ключ кэша
    queryFn: fetchAuthStatus, // Функция запроса
    staleTime: 1000 * 60 * 5, // Опционально: кэш свеж в течение 5 минут
  });
};

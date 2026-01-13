import axios from "axios";

// Используйте переменную окружения!
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

if (!API_KEY && typeof window !== "undefined") {
  console.warn(
    "⚠️ NEXT_PUBLIC_TMDB_API_KEY не найден. Пожалуйста, создайте файл .env.local и добавьте ваш API ключ от TMDB."
  );
}

export const apiInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Добавляем интерсептор для автоматического добавления API ключа к каждому запросу
apiInstance.interceptors.request.use(
  (config) => {
    config.params = config.params || {};
    if (API_KEY) {
      config.params["api_key"] = API_KEY;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Добавляем интерсептор для обработки ошибок ответа
apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error(
        "❌ Ошибка авторизации TMDB API. Проверьте правильность API ключа."
      );
    }
    return Promise.reject(error);
  }
);

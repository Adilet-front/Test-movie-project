/**
 * Настройка Axios instance для работы с TMDB API
 * 
 * Этот файл создает единый экземпляр Axios для всех запросов к The Movie Database API.
 * Здесь настраивается базовый URL и автоматическое добавление API ключа к каждому запросу.
 */

import axios from "axios";

// Получаем API ключ из переменных окружения Next.js
// NEXT_PUBLIC_ префикс позволяет использовать переменную на клиенте
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Предупреждаем в консоли, если API ключ не найден (только на клиенте)
// Это поможет быстро обнаружить проблему при разработке
if (!API_KEY && typeof window !== "undefined") {
  console.warn(
    "⚠️ NEXT_PUBLIC_TMDB_API_KEY не найден. Пожалуйста, создайте файл .env.local и добавьте ваш API ключ от TMDB."
  );
}

/**
 * Создаем экземпляр Axios с базовыми настройками
 * Все запросы через этот instance будут автоматически отправляться на BASE_URL
 */
export const apiInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Интерсептор запросов: автоматически добавляет API ключ к каждому запросу
 * 
 * TMDB API требует передавать api_key как query параметр в каждом запросе.
 * Вместо того, чтобы добавлять его вручную в каждом месте, мы делаем это централизованно здесь.
 */
apiInstance.interceptors.request.use(
  (config) => {
    // Убеждаемся, что объект params существует
    config.params = config.params || {};
    // Добавляем API ключ, если он определен
    if (API_KEY) {
      config.params["api_key"] = API_KEY;
    }
    return config;
  },
  (error) => {
    // В случае ошибки запроса просто пробрасываем её дальше
    return Promise.reject(error);
  }
);

/**
 * Интерсептор ответов: обрабатывает ошибки от API
 * 
 * Особенно полезно для отслеживания проблем с авторизацией (неверный API ключ)
 */
apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Обрабатываем ошибку 401 (Unauthorized) - обычно это означает проблему с API ключом
    if (error.response?.status === 401) {
      console.error(
        "❌ Ошибка авторизации TMDB API. Проверьте правильность API ключа."
      );
    }
    // Пробрасываем ошибку дальше, чтобы компоненты могли её обработать
    return Promise.reject(error);
  }
);

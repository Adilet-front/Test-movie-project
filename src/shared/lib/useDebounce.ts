/**
 * Хук для debounce (задержки) значений
 * 
 * Используется для оптимизации запросов к API при вводе текста в поисковую строку.
 * Вместо отправки запроса на каждое нажатие клавиши, мы ждем, пока пользователь
 * перестанет печатать в течение указанного времени (delay).
 * 
 * Пример использования:
 * const debouncedQuery = useDebounce(searchQuery, 500);
 * // Теперь debouncedQuery обновится только через 500ms после последнего изменения searchQuery
 * 
 * @param {T} value - Значение, которое нужно "задержать"
 * @param {number} delay - Задержка в миллисекундах (по умолчанию 500ms)
 * @returns {T} Отложенное значение, которое обновляется только после задержки
 */
import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number = 500): T {
  // Храним отложенное значение в состоянии
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Устанавливаем таймер, который обновит значение после задержки
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Очищаем таймер, если значение изменилось до истечения задержки
    // Это гарантирует, что предыдущий таймер не выполнится
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Эффект перезапускается при изменении value или delay

  return debouncedValue;
}


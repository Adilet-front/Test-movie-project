/**
 * Корневой layout приложения Next.js
 *
 * Этот компонент оборачивает всё приложение и:
 * - Подключает глобальные стили
 * - Настраивает провайдеры (React Query, Theme)
 * - Определяет базовую структуру HTML документа
 *
 * Провайдеры должны быть обернуты в правильном порядке:
 * ThemeProvider снаружи, чтобы тема применялась ко всем компонентам
 * ReactQueryProvider внутри, чтобы все компоненты имели доступ к QueryClient
 */

import { ReactQueryProvider } from "./providers/ReactQueryProvider";
import { ThemeProvider } from "./providers/ThemeProvider";
import "./styles/globals.scss";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark-theme">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Movies Site - Популярные фильмы</title>
        <link rel="icon" type="image/png" href="/MovieIcons.png" />
      </head>
      <body>
        {/* ThemeProvider управляет темой всего приложения */}
        <ThemeProvider>
          {/* ReactQueryProvider предоставляет QueryClient для всех компонентов */}
          <ReactQueryProvider>{children}</ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

/**
 * Страница детальной информации об актере
 *
 * Динамический маршрут Next.js: /person/[id]
 */

"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import {
  usePersonDetailsQuery,
  usePersonMovieCreditsQuery,
} from "@/entities/person/api/personApi";
import { PersonProfile } from "@/entities/person/ui/PersonProfile";
import { PersonFilmographyList } from "@/entities/person/ui/PersonFilmographyList";
import styles from "./PersonDetailsPage.module.scss";

export default function PersonDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const {
    data: person,
    isLoading,
    error,
  } = usePersonDetailsQuery(id);

  const {
    data: creditsData,
    isLoading: creditsLoading,
    error: creditsError,
  } = usePersonMovieCreditsQuery(id);

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка информации об актере...</div>
      </div>
    );
  }

  if (error) {
    const notFound = isAxiosError(error) && error.response?.status === 404;
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          {notFound ? "Актер не найден" : "Произошла ошибка. Попробуйте позже."}
        </div>
        <button onClick={() => router.back()} className={styles.backButton}>
          Назад
        </button>
      </div>
    );
  }

  if (!person) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Актер не найден</div>
        <button onClick={() => router.back()} className={styles.backButton}>
          Назад
        </button>
      </div>
    );
  }

  const filmography = creditsData?.cast ?? [];

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <button onClick={() => router.back()} className={styles.backButton}>
          ← Назад к фильму
        </button>

        <PersonProfile person={person} />

        <section className={styles.filmographySection}>
          <h2 className={styles.sectionTitle}>Фильмография</h2>

          {creditsLoading && (
            <div className={styles.loadingInline}>Загрузка фильмографии...</div>
          )}

          {creditsError && (
            <div className={styles.errorInline}>
              Не удалось загрузить фильмографию.
            </div>
          )}

          {!creditsLoading && !creditsError && filmography.length === 0 && (
            <div className={styles.empty}>Фильмография отсутствует</div>
          )}

          {!creditsLoading && !creditsError && filmography.length > 0 && (
            <PersonFilmographyList credits={filmography} />
          )}
        </section>
      </div>
    </div>
  );
}

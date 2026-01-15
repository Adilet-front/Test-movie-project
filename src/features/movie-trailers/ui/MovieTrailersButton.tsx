/**
 * Кнопка и модальное окно для просмотра трейлеров фильма.
 */

"use client";

import { useEffect, useMemo, useState } from "react";
import { useMovieVideosQuery } from "../api/movieVideosApi";
import styles from "./MovieTrailersButton.module.scss";

const ALLOWED_TYPES = ["Trailer", "Teaser", "Clip", "Featurette"] as const;
const ALLOWED_TYPES_SET = new Set<string>(ALLOWED_TYPES);
const TYPE_ORDER: Record<string, number> = {
  Trailer: 1,
  Teaser: 2,
  Clip: 3,
  Featurette: 4,
};

interface MovieTrailersButtonProps {
  movieId: string;
  movieTitle: string;
}

export const MovieTrailersButton = ({
  movieId,
  movieTitle,
}: MovieTrailersButtonProps) => {
  const { data, isLoading, isError } = useMovieVideosQuery(movieId);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const videos = useMemo(() => {
    const list = data?.results ?? [];
    return list
      .filter(
        (video) => video.site === "YouTube" && ALLOWED_TYPES_SET.has(video.type)
      )
      .sort(
        (a, b) =>
          (TYPE_ORDER[a.type] ?? 99) - (TYPE_ORDER[b.type] ?? 99)
      );
  }, [data]);

  useEffect(() => {
    if (!selectedKey && videos.length > 0) {
      setSelectedKey(videos[0].key);
    }
  }, [videos, selectedKey]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (isLoading) {
    return (
      <button className={styles.button} disabled>
        Загрузка трейлеров...
      </button>
    );
  }

  if (isError || videos.length === 0) {
    return <div className={styles.unavailable}>Видео недоступно</div>;
  }

  const selectedVideo = videos.find((video) => video.key === selectedKey);

  return (
    <>
      <button className={styles.button} onClick={() => setIsOpen(true)}>
        Смотреть трейлер
      </button>

      {isOpen && (
        <div
          className={styles.overlay}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <div>
                <div className={styles.modalTitle}>Трейлеры: {movieTitle}</div>
                {selectedVideo && (
                  <div className={styles.modalSubtitle}>
                    {selectedVideo.name}
                  </div>
                )}
              </div>
              <button
                className={styles.closeButton}
                onClick={() => setIsOpen(false)}
                aria-label="Закрыть"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.playerWrapper}>
                {selectedVideo ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedVideo.key}`}
                    title={selectedVideo.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className={styles.emptyPlayer}>Видео не выбрано</div>
                )}
              </div>

              {videos.length > 1 && (
                <div className={styles.list}>
                  {videos.map((video) => (
                    <button
                      key={video.id}
                      className={
                        video.key === selectedKey
                          ? `${styles.listItem} ${styles.listItemActive}`
                          : styles.listItem
                      }
                      onClick={() => setSelectedKey(video.key)}
                    >
                      <span className={styles.listType}>{video.type}</span>
                      <span className={styles.listName}>{video.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

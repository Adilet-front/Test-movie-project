/**
 * Кнопка "Поделиться" с Web Share API и fallback на копирование.
 */

"use client";

import { useMemo, useState } from "react";
import styles from "./ShareMovieButton.module.scss";

interface ShareMovieButtonProps {
  movieId: string;
  movieTitle: string;
}

const buildAbsoluteUrl = (movieId: string) => {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}/movie/${movieId}`;
};

export const ShareMovieButton = ({
  movieId,
  movieTitle,
}: ShareMovieButtonProps) => {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const shareUrl = useMemo(() => buildAbsoluteUrl(movieId), [movieId]);

  const showStatus = (message: string) => {
    setStatusMessage(message);
    window.setTimeout(() => setStatusMessage(null), 2000);
  };

  const handleShare = async () => {
    if (!shareUrl) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: movieTitle,
          url: shareUrl,
        });
        showStatus("Ссылка отправлена");
        return;
      } catch {
        // Пользователь мог отменить диалог. Падаем на копирование.
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showStatus("Ссылка скопирована");
    } catch {
      showStatus("Не удалось скопировать ссылку");
    }
  };

  const socialLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(movieTitle);
    return [
      {
        label: "X",
        href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      },
      {
        label: "VK",
        href: `https://vk.com/share.php?url=${encodedUrl}`,
      },
    ];
  }, [shareUrl, movieTitle]);

  return (
    <div className={styles.wrapper}>
      <button className={styles.button} onClick={handleShare}>
        Поделиться
      </button>
      {statusMessage && <div className={styles.status}>{statusMessage}</div>}
      <div className={styles.socials}>
        {socialLinks.map((link) => (
          <a
            key={link.label}
            className={styles.socialButton}
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
};

/**
 * Профиль актера: фото, имя, биография и основные данные.
 */

"use client";

import type { PersonDetails } from "../api/personApi";
import styles from "./PersonProfile.module.scss";

const PHOTO_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface PersonProfileProps {
  person: PersonDetails;
}

const formatDate = (dateValue: string | null) => {
  if (!dateValue) return "Не указана";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Не указана";
  return date.toLocaleDateString("ru-RU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const PersonProfile = ({ person }: PersonProfileProps) => {
  const photoUrl = person.profile_path
    ? `${PHOTO_BASE_URL}${person.profile_path}`
    : null;

  return (
    <section className={styles.profile}>
      <div className={styles.photoWrapper}>
        {photoUrl ? (
          <img src={photoUrl} alt={person.name} className={styles.photo} />
        ) : (
          <div className={styles.photoPlaceholder}>
            {person.name.charAt(0)}
          </div>
        )}
      </div>

      <div className={styles.info}>
        <h1 className={styles.name}>{person.name}</h1>
        {person.known_for_department && (
          <div className={styles.department}>{person.known_for_department}</div>
        )}
        <div className={styles.meta}>
          <div>
            <span className={styles.metaLabel}>Дата рождения:</span>
            <span>{formatDate(person.birthday)}</span>
          </div>
          <div>
            <span className={styles.metaLabel}>Место рождения:</span>
            <span>{person.place_of_birth || "Не указано"}</span>
          </div>
        </div>
        <div className={styles.bio}>
          <h2>Биография</h2>
          <p>{person.biography || "Биография отсутствует"}</p>
        </div>
      </div>
    </section>
  );
};

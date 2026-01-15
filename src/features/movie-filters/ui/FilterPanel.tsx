import { useState } from "react";
import { useMovieGenresQuery } from "@/entities/movies/api/moviesApi";
import { useMoviesFilterStore } from "../model/filtersStore";
import styles from "./FilterPanel.module.scss";

export const FilterPanel = () => {
  const [isGenresOpen, setIsGenresOpen] = useState(false);
  const {
    genreIds,
    yearFrom,
    yearTo,
    minRating,
    sortBy,
    toggleGenreId,
    setYearFrom,
    setYearTo,
    setMinRating,
    setSortBy,
    reset,
  } = useMoviesFilterStore();

  const { data: genresData } = useMovieGenresQuery();
  const genres = genresData?.genres || [];

  const handleYearFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setYearFrom(value);
  };

  const handleYearToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setYearTo(value);
  };

  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (Number.isNaN(value)) return;
    setMinRating(Math.min(10, Math.max(0, value)));
  };

  const isDefault =
    genreIds.length === 0 &&
    yearFrom === "" &&
    yearTo === "" &&
    minRating === 0 &&
    sortBy === "popularity.desc";

  return (
    <div className={styles.panel}>
      <div className={`${styles.field} ${styles.genres}`}>
        <span className={styles.label}>Жанры</span>
        <details
          className={styles.genresDetails}
          onToggle={(event) => {
            const target = event.target as HTMLDetailsElement;
            setIsGenresOpen(target.open);
          }}
        >
          <summary className={styles.genresSummary}>
            {isGenresOpen
              ? "Закрыть"
              : genreIds.length > 0
                ? `Выбрано: ${genreIds.length}`
                : "Выбрать данные"}
          </summary>
          <div className={styles.dropdownContent}>
          <div className={styles.genresList}>
            {genres.map((genre) => (
              <label key={genre.id} className={styles.genreItem}>
                <input
                  className={styles.genreCheckbox}
                  type="checkbox"
                  checked={genreIds.includes(genre.id)}
                  onChange={() => toggleGenreId(genre.id)}
                />
                <span>{genre.name}</span>
              </label>
            ))}
            </div>
            <div className={styles.hint}>Можно выбрать несколько жанров</div>
          </div>
        </details>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Годы</span>
        <div className={styles.row}>
          <input
            className={styles.input}
            type="text"
            inputMode="numeric"
            placeholder="от 2010"
            value={yearFrom}
            onChange={handleYearFromChange}
          />
          <input
            className={styles.input}
            type="text"
            inputMode="numeric"
            placeholder="до 2025"
            value={yearTo}
            onChange={handleYearToChange}
          />
        </div>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Мин. рейтинг</span>
        <input
          className={styles.input}
          type="number"
          min={0}
          max={10}
          step={0.5}
          value={minRating}
          onChange={handleRatingChange}
        />
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Сортировка</span>
        <select
          className={styles.select}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
        >
          <option value="popularity.desc">Популярность (высокая → низкая)</option>
          <option value="popularity.asc">Популярность (низкая → высокая)</option>
          <option value="vote_average.desc">Рейтинг (высокий → низкий)</option>
          <option value="vote_average.asc">Рейтинг (низкий → высокий)</option>
          <option value="primary_release_date.desc">Дата (новые → старые)</option>
          <option value="primary_release_date.asc">Дата (старые → новые)</option>
        </select>
      </div>

      {!isDefault && (
        <button type="button" className={styles.resetButton} onClick={reset}>
          Сбросить
        </button>
      )}
    </div>
  );
};


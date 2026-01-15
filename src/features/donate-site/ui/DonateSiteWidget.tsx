/**
 * Виджет поддержки сайта (mock донат).
 */

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useDonateSiteStore } from "../model/store";
import { useCreateDonation } from "../model/useCreateDonation";
import { validateAmount } from "@/shared/lib/validateAmount";
import styles from "./DonateSiteWidget.module.scss";

const PRESET_AMOUNTS = [100, 300, 500];

interface DonateSiteWidgetProps {
  movieId?: string;
}

export const DonateSiteWidget = ({ movieId }: DonateSiteWidgetProps) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    presetAmount,
    customAmount,
    anonymous,
    setPresetAmount,
    setCustomAmount,
    toggleAnonymous,
    reset,
  } = useDonateSiteStore();

  const mutation = useCreateDonation();

  const resolvedAmount = useMemo(() => {
    const customValue = customAmount.trim();
    if (customValue) {
      return Number(customValue);
    }
    return presetAmount ?? 0;
  }, [customAmount, presetAmount]);

  const handleSubmit = async () => {
    setErrorMessage(null);
    const validation = validateAmount(resolvedAmount);

    if (!validation.isValid) {
      setErrorMessage(validation.error ?? "Введите корректную сумму");
      return;
    }

    try {
      const result = await mutation.mutateAsync({
        amountKgs: resolvedAmount,
        anonymous,
        movieId,
      });
      reset();
      router.push(result.checkoutUrl);
    } catch {
      setErrorMessage("Не удалось создать платеж. Попробуйте еще раз.");
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Поддержать сайт</h2>
          <p className={styles.subtitle}>
            Это безопасная имитация доната внутри приложения.
          </p>
        </div>
        <button
          className={styles.toggle}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? "Скрыть" : "Поддержать"}
        </button>
      </div>

      {isOpen && (
        <div className={styles.body}>
          <div className={styles.presetRow}>
            {PRESET_AMOUNTS.map((amount) => (
              <button
                key={amount}
                className={
                  presetAmount === amount && !customAmount
                    ? `${styles.presetButton} ${styles.presetButtonActive}`
                    : styles.presetButton
                }
                onClick={() => setPresetAmount(amount)}
              >
                {amount} KGS
              </button>
            ))}
          </div>

          <label className={styles.inputLabel}>
            Другая сумма
            <input
              className={styles.input}
              type="number"
              inputMode="numeric"
              min={10}
              max={100000}
              step={1}
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
              placeholder="Введите сумму в KGS"
            />
          </label>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={anonymous}
              onChange={toggleAnonymous}
            />
            Хочу остаться анонимным
          </label>

          {errorMessage && <div className={styles.error}>{errorMessage}</div>}

          <button
            className={styles.submit}
            onClick={handleSubmit}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Обработка..." : "Поддержать"}
          </button>
        </div>
      )}
    </section>
  );
};

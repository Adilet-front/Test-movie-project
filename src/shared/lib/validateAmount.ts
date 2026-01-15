export interface AmountValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateAmount = (amount: number): AmountValidationResult => {
  if (!Number.isFinite(amount)) {
    return { isValid: false, error: "Введите корректную сумму" };
  }

  if (!Number.isInteger(amount)) {
    return { isValid: false, error: "Сумма должна быть целым числом" };
  }

  if (amount < 10) {
    return { isValid: false, error: "Минимальная сумма — 10 KGS" };
  }

  if (amount > 100000) {
    return { isValid: false, error: "Максимальная сумма — 100000 KGS" };
  }

  return { isValid: true };
};

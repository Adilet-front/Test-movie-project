"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getMockDonateStatus } from "@/shared/api/mockDonate";

export default function SupportSuccessPage() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("pid") ?? "";

  const { data, isLoading, isError } = useQuery({
    queryKey: ["mockDonateStatus", paymentId],
    queryFn: () => getMockDonateStatus(paymentId),
    enabled: !!paymentId,
  });

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Спасибо за поддержку!</h1>
      {!paymentId && <p>Payment ID не указан.</p>}
      {paymentId && isLoading && <p>Загрузка статуса...</p>}
      {paymentId && isError && <p>Платеж не найден.</p>}
      {paymentId && data && (
        <div style={{ marginTop: "1rem" }}>
          <p>Статус: {data.status}</p>
          <p>Сумма: {data.amountKgs} KGS</p>
          <p>Анонимно: {data.anonymous ? "Да" : "Нет"}</p>
          <p>Movie ID: {data.movieId ?? "—"}</p>
        </div>
      )}
    </div>
  );
}

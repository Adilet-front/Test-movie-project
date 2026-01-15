"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  getMockDonateStatus,
  sendMockDonateWebhook,
} from "@/shared/api/mockDonate";

export default function MockCheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("pid") ?? "";
  const [actionError, setActionError] = useState<string | null>(null);

  const token = useMemo(
    () => process.env.NEXT_PUBLIC_MOCK_WEBHOOK_TOKEN || "",
    []
  );

  const { data, isLoading, isError } = useQuery({
    queryKey: ["mockDonateStatus", paymentId],
    queryFn: () => getMockDonateStatus(paymentId),
    enabled: !!paymentId,
  });

  const handleWebhook = async (status: "succeeded" | "canceled") => {
    if (!paymentId) return;
    if (!token) {
      setActionError("Отсутствует токен для webhook");
      return;
    }

    try {
      await sendMockDonateWebhook({ paymentId, status, token });
      router.push(`/support/${status === "succeeded" ? "success" : "fail"}?pid=${paymentId}`);
    } catch {
      setActionError("Не удалось отправить статус. Попробуйте еще раз.");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Mock checkout</h1>
      {!paymentId && <p>Payment ID не указан.</p>}

      {paymentId && isLoading && <p>Загрузка данных...</p>}
      {paymentId && isError && <p>Не удалось загрузить платеж.</p>}

      {paymentId && data && (
        <div style={{ marginTop: "1rem" }}>
          <p>Payment ID: {data.paymentId}</p>
          <p>Сумма: {data.amountKgs} KGS</p>
        </div>
      )}

      {actionError && <p style={{ color: "#ff6b6b" }}>{actionError}</p>}

      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
        <button onClick={() => handleWebhook("succeeded")}>
          Подтвердить (success)
        </button>
        <button onClick={() => handleWebhook("canceled")}>
          Отмена (cancel)
        </button>
      </div>
    </div>
  );
}

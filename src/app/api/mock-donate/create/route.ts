import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { validateAmount } from "@/shared/lib/validateAmount";
import { mockDonateStore } from "../store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      amountKgs?: number;
      anonymous?: boolean;
      movieId?: string;
    };

    const amountKgs = Number(body.amountKgs);
    const anonymous = Boolean(body.anonymous);

    const validation = validateAmount(amountKgs);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: validation.error ?? "Некорректная сумма" },
        { status: 400 }
      );
    }

    const paymentId = randomUUID();
    const record = {
      paymentId,
      amountKgs,
      anonymous,
      movieId: body.movieId,
      status: "created" as const,
      createdAt: new Date().toISOString(),
    };

    mockDonateStore.set(paymentId, record);

    return NextResponse.json({
      paymentId,
      checkoutUrl: `/mock-checkout?pid=${paymentId}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Невалидный запрос" },
      { status: 400 }
    );
  }
}

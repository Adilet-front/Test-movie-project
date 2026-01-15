import { NextResponse } from "next/server";
import { mockDonateStore } from "../store";

const getExpectedToken = () =>
  process.env.MOCK_WEBHOOK_TOKEN ||
  process.env.NEXT_PUBLIC_MOCK_WEBHOOK_TOKEN ||
  "";

export async function POST(request: Request) {
  const token = request.headers.get("x-mock-token");
  const expectedToken = getExpectedToken();

  if (!expectedToken || token !== expectedToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      paymentId?: string;
      status?: "succeeded" | "canceled";
    };

    if (!body.paymentId || !body.status) {
      return NextResponse.json(
        { error: "Некорректные данные" },
        { status: 400 }
      );
    }

    const record = mockDonateStore.get(body.paymentId);
    if (!record) {
      return NextResponse.json({ error: "Не найдено" }, { status: 404 });
    }

    mockDonateStore.set(body.paymentId, {
      ...record,
      status: body.status,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Невалидный запрос" },
      { status: 400 }
    );
  }
}

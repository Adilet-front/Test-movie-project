import { NextResponse } from "next/server";
import { mockDonateStore } from "../store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const paymentId = searchParams.get("pid");

  if (!paymentId) {
    return NextResponse.json(
      { error: "Не указан paymentId" },
      { status: 400 }
    );
  }

  const record = mockDonateStore.get(paymentId);
  if (!record) {
    return NextResponse.json({ error: "Не найдено" }, { status: 404 });
  }

  return NextResponse.json(record);
}

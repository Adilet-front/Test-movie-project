import { http } from "./http";

export type MockDonateStatus = "created" | "succeeded" | "canceled";

export interface MockDonateRecord {
  paymentId: string;
  amountKgs: number;
  anonymous: boolean;
  movieId?: string;
  status: MockDonateStatus;
  createdAt: string;
}

export interface CreateMockDonatePayload {
  amountKgs: number;
  anonymous: boolean;
  movieId?: string;
}

export interface CreateMockDonateResponse {
  paymentId: string;
  checkoutUrl: string;
}

export const createMockDonate = async (
  payload: CreateMockDonatePayload
): Promise<CreateMockDonateResponse> => {
  const response = await http.post<CreateMockDonateResponse>(
    "/api/mock-donate/create",
    payload
  );
  return response.data;
};

export const getMockDonateStatus = async (
  paymentId: string
): Promise<MockDonateRecord> => {
  const response = await http.get<MockDonateRecord>(
    "/api/mock-donate/status",
    {
      params: { pid: paymentId },
    }
  );
  return response.data;
};

export const sendMockDonateWebhook = async (payload: {
  paymentId: string;
  status: "succeeded" | "canceled";
  token: string;
}) => {
  const response = await http.post(
    "/api/mock-donate/webhook",
    { paymentId: payload.paymentId, status: payload.status },
    {
      headers: {
        "x-mock-token": payload.token,
      },
    }
  );
  return response.data as { ok: true };
};

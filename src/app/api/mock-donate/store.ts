export type MockDonateStatus = "created" | "succeeded" | "canceled";

export interface MockDonateRecord {
  paymentId: string;
  amountKgs: number;
  anonymous: boolean;
  movieId?: string;
  status: MockDonateStatus;
  createdAt: string;
}

const getStore = () => {
  const globalForMockDonate = globalThis as typeof globalThis & {
    __mockDonateStore?: Map<string, MockDonateRecord>;
  };

  if (!globalForMockDonate.__mockDonateStore) {
    globalForMockDonate.__mockDonateStore = new Map();
  }

  return globalForMockDonate.__mockDonateStore;
};

export const mockDonateStore = getStore();

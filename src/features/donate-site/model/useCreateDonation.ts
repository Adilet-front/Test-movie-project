import { useMutation } from "@tanstack/react-query";
import { createMockDonate, type CreateMockDonatePayload } from "@/shared/api/mockDonate";

export const useCreateDonation = () => {
  return useMutation({
    mutationFn: (payload: CreateMockDonatePayload) => createMockDonate(payload),
  });
};

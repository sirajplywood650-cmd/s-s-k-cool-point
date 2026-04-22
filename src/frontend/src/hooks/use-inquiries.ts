import type { ContactInquiry, InquiryInput } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// In-memory store for inquiries
let inquiriesStore: ContactInquiry[] = [
  {
    id: "i1",
    name: "Suresh Babu",
    phone: "9988776655",
    email: "suresh@example.com",
    inquiryType: "ProductQuery",
    message:
      "I am looking for a 1.5 ton split AC under 15000 rupees. Do you have any refurbished options?",
    createdAt: BigInt(Date.now() - 172800000),
  },
  {
    id: "i2",
    name: "Anitha Sundaram",
    phone: "9765432100",
    email: "anitha@example.com",
    inquiryType: "ServiceQuery",
    message:
      "Need annual maintenance for 2 ACs at my home. What is the package cost?",
    createdAt: BigInt(Date.now() - 86400000),
  },
];

export function useAllInquiries() {
  return useQuery<ContactInquiry[]>({
    queryKey: ["inquiries"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return [...inquiriesStore];
    },
  });
}

export function useInquiry(id: string) {
  return useQuery<ContactInquiry | undefined>({
    queryKey: ["inquiry", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return inquiriesStore.find((i) => i.id === id);
    },
    enabled: !!id,
  });
}

export function useInquiryMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: InquiryInput): Promise<ContactInquiry> => {
      await new Promise((r) => setTimeout(r, 500));
      const inquiry: ContactInquiry = {
        ...input,
        id: `i${Date.now()}`,
        createdAt: BigInt(Date.now()),
      };
      inquiriesStore = [...inquiriesStore, inquiry];
      return inquiry;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["inquiries"] });
    },
  });
}

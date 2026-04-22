import { u as useQuery } from "./useQuery-B8--5N3I.js";
import { o as useQueryClient } from "./index-Cl7grLw6.js";
import { u as useMutation } from "./useMutation-BM057aiJ.js";
let inquiriesStore = [
  {
    id: "i1",
    name: "Suresh Babu",
    phone: "9988776655",
    email: "suresh@example.com",
    inquiryType: "ProductQuery",
    message: "I am looking for a 1.5 ton split AC under 15000 rupees. Do you have any refurbished options?",
    createdAt: BigInt(Date.now() - 1728e5)
  },
  {
    id: "i2",
    name: "Anitha Sundaram",
    phone: "9765432100",
    email: "anitha@example.com",
    inquiryType: "ServiceQuery",
    message: "Need annual maintenance for 2 ACs at my home. What is the package cost?",
    createdAt: BigInt(Date.now() - 864e5)
  }
];
function useAllInquiries() {
  return useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return [...inquiriesStore];
    }
  });
}
function useInquiryMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      await new Promise((r) => setTimeout(r, 500));
      const inquiry = {
        ...input,
        id: `i${Date.now()}`,
        createdAt: BigInt(Date.now())
      };
      inquiriesStore = [...inquiriesStore, inquiry];
      return inquiry;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["inquiries"] });
    }
  });
}
export {
  useAllInquiries as a,
  useInquiryMutation as u
};

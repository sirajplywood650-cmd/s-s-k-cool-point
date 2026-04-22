import type { BookingInput, ServiceBooking } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// In-memory store for bookings (will be replaced with actor calls when backend is wired)
let bookingsStore: ServiceBooking[] = [
  {
    id: "b1",
    customerName: "Rajesh Kumar",
    phone: "9876543210",
    serviceType: "Installation",
    acModel: "Daikin 1.5T",
    address: "12, Anna Nagar, Chennai - 600040",
    preferredDate: "2026-04-22",
    preferredTime: "10:00 AM",
    status: "Confirmed",
    notes: "New installation in living room",
    createdAt: BigInt(Date.now() - 86400000),
  },
  {
    id: "b2",
    customerName: "Meena Devi",
    phone: "9123456789",
    serviceType: "Repair",
    acModel: "LG 1T Window",
    address: "5, T Nagar, Chennai - 600017",
    preferredDate: "2026-04-23",
    preferredTime: "2:00 PM",
    status: "Pending",
    notes: "AC not cooling properly",
    createdAt: BigInt(Date.now() - 43200000),
  },
];

export function useAllBookings() {
  return useQuery<ServiceBooking[]>({
    queryKey: ["bookings"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return [...bookingsStore];
    },
  });
}

export function useBooking(id: string) {
  return useQuery<ServiceBooking | undefined>({
    queryKey: ["booking", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return bookingsStore.find((b) => b.id === id);
    },
    enabled: !!id,
  });
}

export function useBookingMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: BookingInput): Promise<ServiceBooking> => {
      await new Promise((r) => setTimeout(r, 500));
      const booking: ServiceBooking = {
        ...input,
        id: `b${Date.now()}`,
        status: "Pending",
        createdAt: BigInt(Date.now()),
      };
      bookingsStore = [...bookingsStore, booking];
      return booking;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: ServiceBooking["status"];
    }) => {
      await new Promise((r) => setTimeout(r, 300));
      bookingsStore = bookingsStore.map((b) =>
        b.id === id ? { ...b, status } : b,
      );
      return id;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllBookings, useUpdateBookingStatus } from "@/hooks/use-bookings";
import type { ServiceBooking } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";

const STATUS_COLORS: Record<ServiceBooking["status"], string> = {
  Pending: "bg-warning/10 text-warning border-warning/30",
  Confirmed: "bg-primary/10 text-primary border-primary/30",
  TechnicianAssigned:
    "bg-secondary/40 text-secondary-foreground border-secondary/30",
  Completed: "bg-success/10 text-success border-success/30",
};

export default function AdminBookings() {
  const { data: bookings, isLoading } = useAllBookings();
  const updateStatus = useUpdateBookingStatus();

  const handleStatusChange = async (
    id: string,
    status: ServiceBooking["status"],
  ) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success("Booking status updated.");
    } catch {
      toast.error("Failed to update status.");
    }
  };

  return (
    <div className="container py-8">
      <Link
        to="/admin"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6"
        data-ocid="admin_bookings.back.link"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Service Bookings</h1>
        <Badge variant="secondary" className="font-semibold">
          {bookings?.length ?? 0} total
        </Badge>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton
              key={i}
              className="h-32 rounded-lg"
              data-ocid={`admin_bookings.loading_state.${i}`}
            />
          ))}
        </div>
      ) : bookings && bookings.length > 0 ? (
        <div className="space-y-4" data-ocid="admin_bookings.list">
          {bookings.map((booking, i) => (
            <Card key={booking.id} data-ocid={`admin_bookings.item.${i + 1}`}>
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-display font-bold text-base">
                        {booking.customerName}
                      </h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${STATUS_COLORS[booking.status]}`}
                      >
                        {booking.status}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {booking.serviceType.replace(/([A-Z])/g, " $1").trim()}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {booking.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {booking.preferredDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {booking.preferredTime}
                      </span>
                      {booking.acModel && (
                        <span className="flex items-center gap-1">
                          <Wrench className="w-3 h-3" />
                          {booking.acModel}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground flex items-start gap-1">
                      <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      {booking.address}
                    </p>
                    {booking.notes && (
                      <p className="text-xs text-foreground/70 italic">
                        "{booking.notes}"
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Select
                      value={booking.status}
                      onValueChange={(v) =>
                        handleStatusChange(
                          booking.id,
                          v as ServiceBooking["status"],
                        )
                      }
                    >
                      <SelectTrigger
                        className="w-44 h-8 text-xs"
                        data-ocid={`admin_bookings.status.${i + 1}`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Confirmed">Confirmed</SelectItem>
                        <SelectItem value="TechnicianAssigned">
                          Technician Assigned
                        </SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div
          className="text-center py-20 space-y-3"
          data-ocid="admin_bookings.empty_state"
        >
          <p className="text-4xl">📋</p>
          <p className="font-display font-bold text-lg">No bookings yet</p>
          <p className="text-muted-foreground text-sm">
            Service bookings from customers will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

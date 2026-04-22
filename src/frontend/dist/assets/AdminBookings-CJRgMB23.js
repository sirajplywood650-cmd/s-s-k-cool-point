import { j as jsxRuntimeExports, L as Link, S as Skeleton, P as Phone, b as MapPin } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BL3NqRgr.js";
import { b as useAllBookings, c as useUpdateBookingStatus, a as ue } from "./index-BPXMPTLm.js";
import { A as ArrowLeft } from "./arrow-left-CwvHlzwu.js";
import { C as Calendar } from "./calendar-5BX9Zxev.js";
import { C as Clock } from "./clock-Bj9wZC1f.js";
import { W as Wrench } from "./wrench-Q9QpgMjg.js";
import "./useQuery-B8--5N3I.js";
import "./useMutation-BM057aiJ.js";
const STATUS_COLORS = {
  Pending: "bg-warning/10 text-warning border-warning/30",
  Confirmed: "bg-primary/10 text-primary border-primary/30",
  TechnicianAssigned: "bg-secondary/40 text-secondary-foreground border-secondary/30",
  Completed: "bg-success/10 text-success border-success/30"
};
function AdminBookings() {
  const { data: bookings, isLoading } = useAllBookings();
  const updateStatus = useUpdateBookingStatus();
  const handleStatusChange = async (id, status) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      ue.success("Booking status updated.");
    } catch {
      ue.error("Failed to update status.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/admin",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6",
        "data-ocid": "admin_bookings.back.link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          " Back to Dashboard"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "Service Bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "font-semibold", children: [
        (bookings == null ? void 0 : bookings.length) ?? 0,
        " total"
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-32 rounded-lg",
        "data-ocid": `admin_bookings.loading_state.${i}`
      },
      i
    )) }) : bookings && bookings.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "admin_bookings.list", children: bookings.map((booking, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": `admin_bookings.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base", children: booking.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs px-2 py-0.5 rounded-full border font-semibold ${STATUS_COLORS[booking.status]}`,
              children: booking.status
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: booking.serviceType.replace(/([A-Z])/g, " $1").trim() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
            booking.phone
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
            booking.preferredDate
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
            booking.preferredTime
          ] }),
          booking.acModel && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-3 h-3" }),
            booking.acModel
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-start gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 mt-0.5 flex-shrink-0" }),
          booking.address
        ] }),
        booking.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground/70 italic", children: [
          '"',
          booking.notes,
          '"'
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: booking.status,
          onValueChange: (v) => handleStatusChange(
            booking.id,
            v
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-44 h-8 text-xs",
                "data-ocid": `admin_bookings.status.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Pending", children: "Pending" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Confirmed", children: "Confirmed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "TechnicianAssigned", children: "Technician Assigned" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Completed", children: "Completed" })
            ] })
          ]
        }
      ) })
    ] }) }) }, booking.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 space-y-3",
        "data-ocid": "admin_bookings.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl", children: "📋" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg", children: "No bookings yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Service bookings from customers will appear here." })
        ]
      }
    )
  ] });
}
export {
  AdminBookings as default
};

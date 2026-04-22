import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, S as Skeleton, P as Phone } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { a as useAllInquiries } from "./use-inquiries-BJD4EBx3.js";
import { A as ArrowLeft } from "./arrow-left-CwvHlzwu.js";
import { C as Clock } from "./clock-Bj9wZC1f.js";
import "./useQuery-B8--5N3I.js";
import "./useMutation-BM057aiJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
const INQUIRY_TYPE_COLOR = {
  General: "bg-muted text-muted-foreground",
  ProductQuery: "bg-primary/10 text-primary",
  ServiceQuery: "bg-secondary/40 text-secondary-foreground",
  Complaint: "bg-destructive/10 text-destructive"
};
const INQUIRY_TYPE_LABEL = {
  General: "General",
  ProductQuery: "Product Query",
  ServiceQuery: "Service Query",
  Complaint: "Complaint"
};
function formatDate(ts) {
  return new Date(Number(ts)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function AdminInquiries() {
  const { data: inquiries, isLoading } = useAllInquiries();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/admin",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6",
        "data-ocid": "admin_inquiries.back.link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          " Back to Dashboard"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "Customer Inquiries" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "font-semibold", children: [
        (inquiries == null ? void 0 : inquiries.length) ?? 0,
        " total"
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-28 rounded-lg",
        "data-ocid": `admin_inquiries.loading_state.${i}`
      },
      i
    )) }) : inquiries && inquiries.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "admin_inquiries.list", children: inquiries.map((inquiry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": `admin_inquiries.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-start justify-between gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base", children: inquiry.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs px-2 py-0.5 rounded-full font-semibold ${INQUIRY_TYPE_COLOR[inquiry.inquiryType]}`,
            children: INQUIRY_TYPE_LABEL[inquiry.inquiryType]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
          inquiry.phone
        ] }),
        inquiry.email && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3 h-3" }),
          inquiry.email
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
          formatDate(inquiry.createdAt)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-relaxed border-l-2 border-primary/30 pl-3 mt-1", children: inquiry.message })
    ] }) }) }) }, inquiry.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 space-y-3",
        "data-ocid": "admin_inquiries.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl", children: "📬" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg", children: "No inquiries yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Customer messages and inquiries will appear here." })
        ]
      }
    )
  ] });
}
export {
  AdminInquiries as default
};

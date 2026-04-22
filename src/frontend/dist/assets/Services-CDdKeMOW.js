import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, L as Link, P as Phone } from "./index-Cl7grLw6.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { S as ShieldCheck } from "./shield-check-BEWOs8WJ.js";
import { W as Wrench } from "./wrench-Q9QpgMjg.js";
import { Z as Zap } from "./zap-DzPe0xDn.js";
import { C as Clock } from "./clock-Bj9wZC1f.js";
import { A as ArrowRight } from "./arrow-right-BcntLQRz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 3h.01", key: "159qn6" }],
  ["path", { d: "M7 5h.01", key: "1hq22a" }],
  ["path", { d: "M11 7h.01", key: "1osv80" }],
  ["path", { d: "M3 7h.01", key: "1xzrh3" }],
  ["path", { d: "M7 9h.01", key: "19b3jx" }],
  ["path", { d: "M3 11h.01", key: "1eifu7" }],
  ["rect", { width: "4", height: "4", x: "15", y: "5", key: "mri9e4" }],
  ["path", { d: "m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2", key: "aib6hk" }],
  ["path", { d: "m13 14 8-2", key: "1d7bmk" }],
  ["path", { d: "m13 19 8-2", key: "1y2vml" }]
];
const SprayCan = createLucideIcon("spray-can", __iconNode);
const SERVICES_DATA = [
  {
    id: "installation",
    title: "AC Installation",
    description: "Professional installation of split, window, and inverter ACs with full copper piping, wall bracket, and outdoor unit placement.",
    icon: "Zap",
    price: "₹1500",
    duration: "2–4 hours",
    includes: [
      "Indoor and outdoor unit mounting",
      "Copper pipe installation (up to 3m)",
      "Electrical connections",
      "Gas leak test",
      "Demo and first run"
    ]
  },
  {
    id: "repair",
    title: "AC Repair",
    description: "Fast diagnosis and repair for all AC brands. Cooling issues, compressor problems, remote faults, PCB repairs and more.",
    icon: "Wrench",
    price: "₹1500",
    duration: "1–3 hours",
    includes: [
      "Free diagnosis visit",
      "Genuine spare parts",
      "Cooling performance check"
    ]
  },
  {
    id: "maintenance",
    title: "Annual Maintenance",
    description: "Comprehensive yearly AMC covering 2 services — keeps your AC running efficiently and prevents expensive breakdowns.",
    icon: "ShieldCheck",
    price: "₹1500",
    duration: "2–3 hours per visit",
    includes: [
      "2 preventive services/year",
      "Filter cleaning & coil wash",
      "Gas pressure check",
      "Priority booking",
      "Minor part replacements free"
    ]
  },
  {
    id: "gas-refill",
    title: "Gas Refill / Recharge",
    description: "R22, R32, R410A refrigerant top-up for all brands. Leak check included with every gas refill service.",
    icon: "Droplets",
    price: "₹1500",
    duration: "1–2 hours",
    includes: [
      "Refrigerant level check",
      "Leak detection test",
      "Gas top-up / full recharge",
      "Cooling capacity test after"
    ]
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    description: "High-pressure jet cleaning of indoor unit, filters, coils, and blower to remove dust, mould, and bacteria.",
    icon: "SprayCan",
    price: "₹1500",
    duration: "1–1.5 hours",
    includes: [
      "Filter removal and wash",
      "Coil jet cleaning",
      "Blower fan cleaning",
      "Drain tray cleaning",
      "Anti-bacterial foam treatment"
    ]
  }
];
const ICON_MAP = {
  Zap,
  Wrench,
  ShieldCheck,
  Droplets,
  SprayCan
};
function Services() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Expert Technicians" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "AC Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm max-w-xl", children: "From installation to annual maintenance — our certified team handles all brands across Chennai." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "services.list",
          children: SERVICES_DATA.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Wrench;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "group hover:shadow-elevated transition-smooth",
                "data-ocid": `services.item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base leading-tight", children: service.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary", children: service.price }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                          " ",
                          service.duration
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: service.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: service.includes.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-center gap-2 text-xs text-foreground/70",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" }),
                        item
                      ]
                    },
                    item
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2 border-t border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        size: "sm",
                        className: "flex-1 text-xs font-semibold",
                        "data-ocid": `services.book.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: "Book Now" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        variant: "outline",
                        size: "sm",
                        className: "text-xs",
                        "data-ocid": `services.detail.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Link,
                          {
                            to: "/services/$serviceId",
                            params: { serviceId: service.id },
                            children: [
                              "Details ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 ml-1" })
                            ]
                          }
                        )
                      }
                    )
                  ] })
                ] })
              },
              service.id
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 rounded-xl bg-primary/5 border border-primary/20 p-6 flex flex-col md:flex-row items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg", children: "Need Emergency AC Repair?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Call us now — same-day service available across Chennai." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            className: "font-bold flex-shrink-0",
            "data-ocid": "services.emergency_call.primary_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "tel:+919884012345", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 mr-2" }),
              " Call +91 98840 12345"
            ] })
          }
        )
      ] })
    ] })
  ] });
}
const Services$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  SERVICES_DATA,
  default: Services
}, Symbol.toStringTag, { value: "Module" }));
export {
  Droplets as D,
  SERVICES_DATA as S,
  SprayCan as a,
  Services$1 as b
};

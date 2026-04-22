import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, L as Link, a as Snowflake, b as MapPin, P as Phone, M as MessageCircle } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { C as CircleCheckBig } from "./circle-check-big-BqZVXVfm.js";
import { C as Clock } from "./clock-Bj9wZC1f.js";
import { S as Star } from "./star-BR32WB76.js";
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
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const TEAM = [
  {
    name: "S. Suresh Kumar",
    role: "Founder & Master Technician",
    exp: "15+ years",
    spec: "All brands, specialised in inverter ACs"
  },
  {
    name: "K. Selvam",
    role: "Senior Service Engineer",
    exp: "10+ years",
    spec: "Installation, gas refill, PCB repairs"
  },
  {
    name: "R. Pradeep",
    role: "Technician",
    exp: "7+ years",
    spec: "Repair, maintenance, deep cleaning"
  }
];
const WHY_US = [
  {
    icon: CircleCheckBig,
    title: "Certified Technicians",
    desc: "All technicians are company-trained and background verified."
  },
  {
    icon: Award,
    title: "Genuine Parts",
    desc: "Only OEM-approved spare parts used in every repair."
  },
  {
    icon: Clock,
    title: "On-Time Service",
    desc: "We value your time — punctuality is our promise."
  },
  {
    icon: Star,
    title: "Transparent Pricing",
    desc: "No hidden charges. Full quote before any work begins."
  },
  {
    icon: Users,
    title: "2000+ Happy Customers",
    desc: "Trusted by homes and businesses across Chennai since 2009."
  },
  {
    icon: Snowflake,
    title: "All Brands Covered",
    desc: "Daikin, LG, Samsung, Voltas, Hitachi, Carrier and 40+ more."
  }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary text-secondary-foreground border-0 mb-4", children: "Est. 2009" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl font-extrabold leading-tight mb-4", children: [
        "Chennai's Most Trusted",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "AC Solutions Partner"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 leading-relaxed text-base mb-6", children: "S.S.K.COOL.POINT started in Ambattur, Chennai with one mission — make quality air conditioning accessible and affordable for every family. Today, we serve 2000+ happy customers across the city, offering new ACs, refurbished units, expert repairs, and full-service maintenance." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold",
            "data-ocid": "about.contact_us.primary_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: "Contact Us" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            variant: "outline",
            className: "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
            "data-ocid": "about.our_services.secondary_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", children: "Our Services" })
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 bg-background", "data-ocid": "about.why_us.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Why SSK COOL POINT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mb-8", children: "What Sets Us Apart" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: WHY_US.map((item, i) => {
        const Icon = item.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "hover:shadow-sm transition-smooth",
            "data-ocid": `about.why_us.item.${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm mb-1", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: item.desc })
              ] })
            ] })
          },
          item.title
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 bg-muted/30 border-t border-border",
        "data-ocid": "about.team.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Our People" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mb-8", children: "Meet Our Team" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: TEAM.map((member, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": `about.team.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 text-center space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-primary", children: member.name[0] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base", children: member.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: member.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "mt-2 text-xs", children: member.exp })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground border-t border-border pt-3", children: member.spec })
          ] }) }, member.name)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 bg-background border-t border-border",
        "data-ocid": "about.location.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Find Us" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Visit Our Shop" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Shop Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Shop No. 5, Krishna Nagar,",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Ambattur, Chennai - 600053"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5 text-primary mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Phone / WhatsApp" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "tel:+919884012345",
                      className: "text-primary hover:underline",
                      children: "+91 98840 12345"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-primary mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Working Hours" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Monday–Saturday: 9:00 AM – 7:00 PM",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Sunday: 10:00 AM – 4:00 PM"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                className: "font-semibold",
                "data-ocid": "about.whatsapp.primary_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://wa.me/919884012345",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 mr-2" }),
                      " WhatsApp for Quick Reply"
                    ]
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/30 border border-border p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base mb-4", children: "Service Area — Chennai & Surroundings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: [
              "Ambattur",
              "Anna Nagar",
              "Padi",
              "Kolathur",
              "Perambur",
              "Villivakkam",
              "Thirumangalam",
              "Mogappair",
              "Avadi",
              "Redhills",
              "Korattur",
              "Madhavaram",
              "Manali",
              "Poonamallee",
              "Valasaravakkam",
              "Koyambedu",
              "Arumbakkam"
            ].map((area) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20",
                children: area
              },
              area
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "Don't see your area? Call us — we likely cover it!" })
          ] })
        ] }) })
      }
    )
  ] });
}
export {
  About as default
};

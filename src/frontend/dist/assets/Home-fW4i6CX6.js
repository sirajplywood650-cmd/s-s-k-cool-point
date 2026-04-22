import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, L as Link, S as Skeleton, a as Snowflake, P as Phone, M as MessageCircle } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { u as useFeaturedProducts } from "./use-products-DJCSboEv.js";
import { A as ArrowRight } from "./arrow-right-BcntLQRz.js";
import { C as CircleCheckBig } from "./circle-check-big-BqZVXVfm.js";
import { C as Clock } from "./clock-Bj9wZC1f.js";
import { S as ShieldCheck } from "./shield-check-BEWOs8WJ.js";
import { W as Wrench } from "./wrench-Q9QpgMjg.js";
import { Z as Zap } from "./zap-DzPe0xDn.js";
import { S as Star } from "./star-BR32WB76.js";
import "./useQuery-B8--5N3I.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
function savingsPercent(price, original) {
  return Math.round((original - price) / original * 100);
}
function ProductCard({ product, index }) {
  const savings = product.originalPrice ? savingsPercent(product.price, product.originalPrice) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", "data-ocid": `featured.item.${index + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "group overflow-hidden hover:shadow-elevated transition-smooth cursor-pointer border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] bg-muted overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: product.imageUrl,
          alt: product.name,
          className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
          onError: (e) => {
            e.target.src = "/assets/images/placeholder.svg";
          }
        }
      ),
      savings > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "savings-overlay", children: [
        "SAVE ",
        savings,
        "%"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: product.condition === "New" ? "condition-overlay-new" : "condition-overlay-refurb",
          children: product.condition === "New" ? "NEW" : "REFURBISHED"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1", children: [
        product.brand,
        " · ",
        product.acType,
        " · ",
        product.capacityTons,
        "T"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground line-clamp-1 mb-2", children: product.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-bold text-primary", children: [
          "₹",
          product.price.toLocaleString("en-IN")
        ] }),
        product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through", children: [
          "₹",
          product.originalPrice.toLocaleString("en-IN")
        ] })
      ] }),
      !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "mt-2 text-xs", children: "Out of Stock" })
    ] })
  ] }) });
}
const SERVICES_PREVIEW = [
  {
    icon: Wrench,
    title: "AC Repair",
    desc: "Fast diagnosis, genuine parts, same-day fix for most issues.",
    price: "₹1500"
  },
  {
    icon: ShieldCheck,
    title: "Annual Maintenance",
    desc: "Keep your AC running at peak efficiency year-round.",
    price: "₹1500"
  },
  {
    icon: Zap,
    title: "AC Installation",
    desc: "Professional installation with full piping and testing.",
    price: "₹1500"
  }
];
const TESTIMONIALS = [
  {
    name: "Rajesh K.",
    area: "Anna Nagar",
    stars: 5,
    text: "Got a refurbished Daikin 1.5T for just ₹14,000. Works like new! Saved almost ₹25,000 compared to buying new."
  },
  {
    name: "Priya S.",
    area: "Ambattur",
    stars: 5,
    text: "Quick service booking, technician came on time. Deep cleaning done perfectly. Very professional team."
  },
  {
    name: "Anand M.",
    area: "Perambur",
    stars: 5,
    text: "Needed urgent repair — called SSK COOL POINT and they fixed my AC within 3 hours. Highly recommended!"
  }
];
const STATS = [
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "2000+", label: "Happy Customers", icon: ThumbsUp },
  { value: "50+", label: "AC Brands Served", icon: ShieldCheck },
  { value: "24h", label: "Service Response", icon: CircleCheckBig }
];
function Home() {
  const { data: featured, isLoading } = useFeaturedProducts();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative bg-primary overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-foreground translate-x-1/2 -translate-y-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary-foreground -translate-x-1/2 translate-y-1/2" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container relative py-16 lg:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-primary-foreground space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary text-secondary-foreground border-0 font-semibold text-xs px-3", children: "🏆 15+ Years Trusted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-success text-success-foreground border-0 font-semibold text-xs px-3", children: "💰 Save Up to 60% on Second-Hand" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl lg:text-5xl font-extrabold leading-tight", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "Affordable" }),
              " AC",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "Solutions for Every Home"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-primary-foreground/80 text-lg leading-relaxed", children: "Chennai's trusted AC store — new units, premium refurbished ACs, expert repairs & installation. All at prices that won't break your budget." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                size: "lg",
                className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold shadow-md",
                "data-ocid": "hero.shop_refurbished.primary_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/catalog/used", children: [
                  "Shop Refurbished & Save",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                size: "lg",
                variant: "outline",
                className: "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
                "data-ocid": "hero.view_new_acs.secondary_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", children: "View New ACs" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-sm text-primary-foreground/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-success" }),
              " Free Installation Quote"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-success" }),
              " Same-Day Service"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/hero-ac-technician.dim_600x500.jpg",
            alt: "AC Technician at work",
            className: "w-full max-w-md rounded-2xl shadow-elevated object-cover",
            onError: (e) => {
              e.target.style.display = "none";
            }
          }
        ) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/20 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: STATS.map((stat) => {
      const Icon = stat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 justify-center lg:justify-start",
          "data-ocid": `stats.${stat.label.toLowerCase().replace(/\s+/g, "_")}.card`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-extrabold text-xl text-foreground leading-none", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
            ] })
          ]
        },
        stat.label
      );
    }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-success/10 border-b border-success/30",
        "data-ocid": "secondhand.banner.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-center md:text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-center md:justify-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-savings", children: "HOT DEAL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-success", children: "Limited Stock!" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl lg:text-3xl font-extrabold text-foreground", children: [
              "Second-Hand ACs Starting at",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-success", children: "₹25,000" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-lg", children: "All refurbished units are professionally serviced and gas recharged. Save up to 60% compared to new." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 justify-center md:justify-start text-xs font-medium text-foreground/70", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-success" }),
                "Compressor Tested"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-success" }),
                "Gas Recharged"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-success" }),
                "Full Service Done"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "bg-success text-success-foreground hover:bg-success/90 font-bold shadow-md flex-shrink-0",
              "data-ocid": "secondhand.cta.primary_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/catalog/used", children: [
                "Browse Second-Hand ACs",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
              ] })
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 bg-background", "data-ocid": "featured.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Our Collection" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: "Featured AC Units" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            variant: "outline",
            size: "sm",
            "data-ocid": "featured.view_all.link",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/catalog", children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5 ml-1" })
            ] })
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Skeleton,
        {
          className: "h-72 rounded-lg",
          "data-ocid": `featured.loading_state.${i}`
        },
        i
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: featured == null ? void 0 : featured.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i }, product.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 bg-muted/30 border-t border-border",
        "data-ocid": "services_preview.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "What We Do" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: "Expert AC Services" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 max-w-md mx-auto text-sm", children: "From installation to deep cleaning — our certified technicians handle everything." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: SERVICES_PREVIEW.map((service, i) => {
            const Icon = service.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "group hover:shadow-md transition-smooth",
                "data-ocid": `service_preview.item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base mb-1", children: service.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: service.desc })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-2 border-t border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary", children: service.price }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        variant: "ghost",
                        size: "sm",
                        className: "text-xs",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/services", children: [
                          "Book Now ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 ml-1" })
                        ] })
                      }
                    )
                  ] })
                ] })
              },
              service.title
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              "data-ocid": "services_preview.view_all.primary_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/services", children: [
                "View All Services ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
              ] })
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 bg-background border-t border-border",
        "data-ocid": "testimonials.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Customer Love" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: "What Our Customers Say" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "bg-muted/20",
              "data-ocid": `testimonial.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: Array.from({ length: t.stars }, (_, j) => j).map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4 fill-warning text-warning"
                  },
                  j
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80 leading-relaxed italic", children: [
                  '"',
                  t.text,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-2 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary", children: t.name[0] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold", children: t.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      t.area,
                      ", Chennai"
                    ] })
                  ] })
                ] })
              ] })
            },
            t.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-primary", "data-ocid": "cta.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container text-center space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Snowflake, { className: "w-6 h-6 text-primary-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl lg:text-3xl font-bold text-primary-foreground", children: "Ready for Cool, Comfortable Air?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 max-w-md mx-auto text-sm", children: "Call us today for a free consultation or WhatsApp us to get a quick quote on any AC unit or service." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            className: "bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold",
            "data-ocid": "cta.call_now.primary_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "tel:+919884012345", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 mr-2" }),
              " Call Now"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            className: "bg-success text-success-foreground hover:bg-success/90 font-bold",
            "data-ocid": "cta.whatsapp.primary_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://wa.me/919884012345",
                target: "_blank",
                rel: "noopener noreferrer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 mr-2" }),
                  " WhatsApp Us"
                ]
              }
            )
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  Home as default
};

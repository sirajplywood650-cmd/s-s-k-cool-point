import { r as reactExports, j as jsxRuntimeExports, S as Skeleton, B as Button, L as Link } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BL3NqRgr.js";
import { a as useProducts } from "./use-products-DJCSboEv.js";
import { C as CircleCheckBig } from "./circle-check-big-BqZVXVfm.js";
import { S as SlidersHorizontal } from "./sliders-horizontal-CS3czmYL.js";
import "./useQuery-B8--5N3I.js";
function savingsPercent(price, original) {
  return Math.round((original - price) / original * 100);
}
function CatalogUsed() {
  const [acType, setAcType] = reactExports.useState("all");
  const { data: products, isLoading } = useProducts({
    condition: "Refurbished",
    acType: acType !== "all" ? acType : void 0
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-success/10 border-b border-success/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-savings", children: "BEST VALUE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-success", children: "Save Up to 60%!" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Second-Hand AC Units" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm max-w-xl", children: "All refurbished units professionally serviced and tested. Same cooling performance at a fraction of new price." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 text-xs font-medium", children: ["Compressor Tested", "Gas Recharged", "Full Service Done"].map(
        (feat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "flex items-center gap-1 bg-success/10 text-success px-3 py-1.5 rounded-full border border-success/30",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5" }),
              " ",
              feat
            ]
          },
          feat
        )
      ) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 mb-6",
          "data-ocid": "catalog_used.filter.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Filter by:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: acType, onValueChange: setAcType, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-36",
                  "data-ocid": "catalog_used.type.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "AC Type" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Types" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Split", children: "Split" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Window", children: "Window" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Inverter", children: "Inverter" })
              ] })
            ] })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Skeleton,
        {
          className: "h-72 rounded-lg",
          "data-ocid": `catalog_used.loading_state.${i}`
        },
        i
      )) }) : products && products.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
          "data-ocid": "catalog_used.list",
          children: products.map((product, i) => {
            const savings = product.originalPrice ? savingsPercent(product.price, product.originalPrice) : 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "group overflow-hidden hover:shadow-elevated transition-smooth",
                "data-ocid": `catalog_used.item.${i + 1}`,
                children: [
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
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "condition-overlay-refurb", children: "REFURBISHED" }),
                    !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "secondary",
                        className: "text-xs font-bold",
                        children: "Out of Stock"
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: [
                      product.brand,
                      " · ",
                      product.acType,
                      " ·",
                      " ",
                      product.capacityTons,
                      "T"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground line-clamp-2", children: product.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: product.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 pt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-bold text-success", children: [
                        "₹",
                        product.price.toLocaleString("en-IN")
                      ] }),
                      product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through", children: [
                          "₹",
                          product.originalPrice.toLocaleString("en-IN")
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-success/10 text-success border-success/30 text-xs font-bold px-1.5 py-0", children: [
                          "-",
                          savings,
                          "%"
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        size: "sm",
                        className: "w-full bg-success text-success-foreground hover:bg-success/90 text-xs h-8 font-semibold mt-1",
                        "data-ocid": `catalog_used.enquire.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: "Enquire Now" })
                      }
                    )
                  ] })
                ]
              },
              product.id
            );
          })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-20 space-y-3",
          "data-ocid": "catalog_used.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl", children: "🔄" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg", children: "No refurbished units found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Try adjusting your filters or check back soon for new stock." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setAcType("all"), children: "Clear Filters" })
          ]
        }
      )
    ] })
  ] });
}
export {
  CatalogUsed as default
};

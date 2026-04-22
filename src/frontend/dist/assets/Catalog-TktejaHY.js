import { r as reactExports, j as jsxRuntimeExports, L as Link, S as Skeleton, B as Button } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BL3NqRgr.js";
import { a as useProducts } from "./use-products-DJCSboEv.js";
import { A as ArrowRight } from "./arrow-right-BcntLQRz.js";
import { S as SlidersHorizontal } from "./sliders-horizontal-CS3czmYL.js";
import "./useQuery-B8--5N3I.js";
function Catalog() {
  const [acType, setAcType] = reactExports.useState("all");
  const { data: products, isLoading } = useProducts({
    condition: "New",
    acType: acType !== "all" ? acType : void 0
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Our Catalog" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "New AC Units" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm max-w-xl", children: "Brand-new air conditioners from top brands — with full manufacturer warranty and professional installation." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/catalog/used",
          className: "text-sm text-success font-semibold flex items-center gap-1 w-fit hover:underline",
          "data-ocid": "catalog.view_used.link",
          children: [
            "💰 Looking for second-hand? Save up to 60%",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 mb-6",
          "data-ocid": "catalog.filter.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Filter by:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: acType, onValueChange: setAcType, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", "data-ocid": "catalog.type.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "AC Type" }) }),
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
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Skeleton,
        {
          className: "h-72 rounded-lg",
          "data-ocid": `catalog.loading_state.${i}`
        },
        i
      )) }) : products && products.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
          "data-ocid": "catalog.list",
          children: products.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "group overflow-hidden hover:shadow-elevated transition-smooth",
              "data-ocid": `catalog.item.${i + 1}`,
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
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "condition-overlay-new", children: "NEW" }),
                  !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-bold", children: "Out of Stock" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: [
                    product.brand,
                    " · ",
                    product.acType,
                    " · ",
                    product.capacityTons,
                    "T"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground line-clamp-2", children: product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: product.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-bold text-primary", children: [
                      "₹",
                      product.price.toLocaleString("en-IN")
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        size: "sm",
                        variant: "outline",
                        className: "text-xs h-7",
                        "data-ocid": `catalog.enquire.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: "Enquire" })
                      }
                    )
                  ] })
                ] })
              ]
            },
            product.id
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-20 space-y-3",
          "data-ocid": "catalog.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl", children: "❄️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg", children: "No units found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Try adjusting your filters or browse all products." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: () => setAcType("all"), children: "Clear Filters" })
          ]
        }
      )
    ] })
  ] });
}
export {
  Catalog as default
};

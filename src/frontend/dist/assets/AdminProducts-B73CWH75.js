import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, S as Skeleton } from "./index-Cl7grLw6.js";
import { B as Badge } from "./badge-DWVQ8v1J.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { a as useProducts } from "./use-products-DJCSboEv.js";
import { A as ArrowLeft } from "./arrow-left-CwvHlzwu.js";
import { P as Package } from "./package-CzszY6rF.js";
import "./useQuery-B8--5N3I.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function AdminProducts() {
  const { data: products, isLoading } = useProducts();
  const [editingId, setEditingId] = reactExports.useState(null);
  function handleEdit(id) {
    setEditingId(editingId === id ? null : id);
  }
  function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    console.log("Delete product", id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/admin",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6",
        "data-ocid": "admin_products.back.link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          " Back to Dashboard"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "AC Products" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "font-semibold",
          "data-ocid": "admin_products.add.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
            " Add Product"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-40 rounded-lg",
        "data-ocid": `admin_products.loading_state.${i}`
      },
      i
    )) }) : products && products.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
        "data-ocid": "admin_products.list",
        children: products.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            "data-ocid": `admin_products.item.${i + 1}`,
            className: editingId === product.id ? "ring-2 ring-primary" : "",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] bg-muted rounded-md overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.imageUrl,
                  alt: product.name,
                  className: "w-full h-full object-cover",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm line-clamp-1", children: product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${product.condition === "New" ? "bg-primary/10 text-primary" : "bg-success/10 text-success"}`,
                      children: product.condition === "New" ? "NEW" : "REFURB"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  product.brand,
                  " · ",
                  product.acType,
                  " · ",
                  product.capacityTons,
                  "T"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary mt-1", children: [
                  "₹",
                  product.price.toLocaleString("en-IN")
                ] }),
                !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-[10px] mt-1", children: "Out of Stock" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 text-xs h-7",
                    onClick: () => handleEdit(product.id),
                    "data-ocid": `admin_products.edit_button.${i + 1}`,
                    children: editingId === product.id ? "Close" : "Edit"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "text-xs h-7 text-destructive hover:text-destructive",
                    onClick: () => handleDelete(product.id),
                    "data-ocid": `admin_products.delete_button.${i + 1}`,
                    children: "Delete"
                  }
                )
              ] })
            ] })
          },
          product.id
        ))
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 space-y-3",
        "data-ocid": "admin_products.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-12 h-12 mx-auto text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg", children: "No products yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Add your first AC product listing." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "admin_products.add_first.primary_button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
            " Add First Product"
          ] })
        ]
      }
    )
  ] });
}
export {
  AdminProducts as default
};

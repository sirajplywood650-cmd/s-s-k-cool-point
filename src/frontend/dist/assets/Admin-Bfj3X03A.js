import { c as createLucideIcon, n as useInternetIdentity, o as useQueryClient, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link } from "./index-Cl7grLw6.js";
import { C as Card, a as CardContent } from "./card-BBsZBW4x.js";
import { L as Label, I as Input } from "./label-CUC5sBJL.js";
import { u as useQuery } from "./useQuery-B8--5N3I.js";
import { u as useMutation } from "./useMutation-BM057aiJ.js";
import { S as ShieldCheck } from "./shield-check-BEWOs8WJ.js";
import { C as Calendar } from "./calendar-5BX9Zxev.js";
import { P as Package } from "./package-CzszY6rF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
const STORAGE_KEY = "ssk_admin_principals";
function getStoredPrincipals() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return new Set(JSON.parse(raw));
  } catch {
  }
  return /* @__PURE__ */ new Set();
}
function storePrincipals(set) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}
function useAdminCheck() {
  const { identity, loginStatus } = useInternetIdentity();
  return useQuery({
    queryKey: ["admin", identity == null ? void 0 : identity.getPrincipal().toText()],
    queryFn: async () => {
      if (!identity) return false;
      const principal = identity.getPrincipal().toText();
      return getStoredPrincipals().has(principal);
    },
    enabled: loginStatus === "success" && !!identity
  });
}
function useRegisterAdmin() {
  const { identity } = useInternetIdentity();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!identity) throw new Error("Not authenticated");
      const principal = identity.getPrincipal().toText();
      const principals = getStoredPrincipals();
      principals.add(principal);
      storePrincipals(principals);
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin"] });
    }
  });
}
const ADMIN_PASSWORD = "sskadmin2026";
function Admin() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { data: isAdmin } = useAdminCheck();
  const registerAdmin = useRegisterAdmin();
  const [password, setPassword] = reactExports.useState("");
  const [authError, setAuthError] = reactExports.useState("");
  const handleAdminAccess = async (e) => {
    e.preventDefault();
    if (password !== ADMIN_PASSWORD) {
      setAuthError("Incorrect password. Please try again.");
      return;
    }
    if (!identity) {
      setAuthError("Please login first.");
      return;
    }
    await registerAdmin.mutateAsync();
    setPassword("");
    setAuthError("");
  };
  if (loginStatus !== "success" || !identity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-20 flex flex-col items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "w-full max-w-md", "data-ocid": "admin.login.card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 space-y-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "Admin Access" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Sign in with Internet Identity to continue" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "lg",
          className: "w-full font-semibold",
          onClick: () => login(),
          "data-ocid": "admin.login.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 mr-2" }),
            " Login with Internet Identity"
          ]
        }
      )
    ] }) }) });
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-20 flex flex-col items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "w-full max-w-md", "data-ocid": "admin.password.card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold", children: "Admin Authentication" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Enter the admin password to access the dashboard" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAdminAccess, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "apass", children: "Admin Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "apass",
              type: "password",
              placeholder: "Enter admin password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              required: true,
              "data-ocid": "admin.password.input"
            }
          ),
          authError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "admin.password.error_state",
              children: authError
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "w-full font-semibold",
            disabled: registerAdmin.isPending,
            "data-ocid": "admin.password.submit_button",
            children: registerAdmin.isPending ? "Verifying..." : "Access Dashboard"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "w-full text-xs text-muted-foreground",
          onClick: clear,
          "data-ocid": "admin.logout.secondary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5 mr-1.5" }),
            " Logout"
          ]
        }
      )
    ] }) }) });
  }
  const DASHBOARD_LINKS = [
    {
      to: "/admin/bookings",
      icon: Calendar,
      label: "Service Bookings",
      desc: "View and manage all service requests",
      color: "bg-primary/10 text-primary"
    },
    {
      to: "/admin/products",
      icon: Package,
      label: "AC Products",
      desc: "Add, edit, or remove AC listings",
      color: "bg-success/10 text-success"
    },
    {
      to: "/admin/inquiries",
      icon: MessageSquare,
      label: "Inquiries",
      desc: "View customer messages and queries",
      color: "bg-secondary/40 text-secondary-foreground"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest mb-1", children: "Admin Panel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-6 h-6" }),
          " Dashboard"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: clear,
          "data-ocid": "admin.logout.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 mr-2" }),
            " Logout"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-3 gap-5",
        "data-ocid": "admin.dashboard.section",
        children: DASHBOARD_LINKS.map((link, i) => {
          const Icon = link.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: link.to,
              "data-ocid": `admin.dashboard.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "hover:shadow-elevated transition-smooth group cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex items-start gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${link.color}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base group-hover:text-primary transition-colors", children: link.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: link.desc })
                ] })
              ] }) })
            },
            link.to
          );
        })
      }
    )
  ] });
}
export {
  Admin as default
};

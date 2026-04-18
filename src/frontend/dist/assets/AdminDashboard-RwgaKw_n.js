import { r as reactExports, a as useAdminStore, j as jsxRuntimeExports, c as ue } from "./index-ZBUK4wVs.js";
import { u as useProjects, a as useCreateProject, b as useUpdateProject, c as useDeleteProject, X } from "./useProjects-BemaTbFB.js";
import { a as createLucideIcon, F as Film, m as motion, A as AnimatePresence } from "./proxy-CaE__vzk.js";
import { S as Star } from "./star-BYGhq2Ha.js";
import { S as Sparkles } from "./sparkles-CpWFpcPg.js";
import { E as Eye } from "./eye-B5JvBpQB.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
const CATEGORIES = [
  "Cinematic Reel",
  "Advertisement",
  "YouTube",
  "Wedding",
  "Brand Film"
];
const EMPTY_FORM = {
  title: "",
  category: "Cinematic Reel",
  description: "",
  videoUrl: "",
  thumbnailUrl: "",
  clientName: "",
  featured: false,
  order: BigInt(0)
};
const CATEGORY_COLORS = {
  "Cinematic Reel": "oklch(0.72 0.16 54 / 0.15)",
  Advertisement: "oklch(0.65 0.14 200 / 0.15)",
  YouTube: "oklch(0.60 0.22 25 / 0.15)",
  Wedding: "oklch(0.65 0.12 330 / 0.15)",
  "Brand Film": "oklch(0.62 0.18 270 / 0.15)"
};
const CATEGORY_TEXT = {
  "Cinematic Reel": "oklch(0.72 0.16 54)",
  Advertisement: "oklch(0.65 0.14 200)",
  YouTube: "oklch(0.72 0.22 25)",
  Wedding: "oklch(0.72 0.12 330)",
  "Brand Film": "oklch(0.72 0.18 270)"
};
function ProjectForm({
  initial,
  onSave,
  onCancel,
  isPending
}) {
  const [form, setForm] = reactExports.useState(
    initial ? {
      title: initial.title,
      category: initial.category,
      description: initial.description,
      videoUrl: initial.videoUrl,
      thumbnailUrl: initial.thumbnailUrl,
      clientName: initial.clientName,
      featured: initial.featured,
      order: initial.order
    } : EMPTY_FORM
  );
  const [focusedField, setFocusedField] = reactExports.useState(null);
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.videoUrl.trim()) {
      ue.error("Title and Video URL are required.");
      return;
    }
    if (initial) {
      onSave({ ...form, id: initial.id });
    } else {
      onSave(form);
    }
  }
  const inputStyle = (fieldId) => ({
    background: "oklch(0.09 0 0)",
    border: `1px solid ${focusedField === fieldId ? "oklch(0.72 0.16 54 / 0.6)" : "oklch(0.20 0 0)"}`,
    boxShadow: focusedField === fieldId ? "0 0 0 3px oklch(0.72 0.16 54 / 0.08)" : "none",
    transition: "all 0.2s ease"
  });
  const fieldClass = "w-full px-3.5 py-2.5 rounded-lg text-foreground placeholder:text-muted-foreground/35 text-sm font-body focus:outline-none";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.form,
    {
      initial: { opacity: 0, y: -8 },
      animate: { opacity: 1, y: 0 },
      onSubmit: handleSubmit,
      className: "space-y-4",
      "data-ocid": "project-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "form-title", className: "text-label text-xs block", children: "Title *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "form-title",
                type: "text",
                value: form.title,
                onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
                onFocus: () => setFocusedField("title"),
                onBlur: () => setFocusedField(null),
                placeholder: "e.g. Golden Hour Reel",
                className: fieldClass,
                style: inputStyle("title")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "form-client", className: "text-label text-xs block", children: "Client Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "form-client",
                type: "text",
                value: form.clientName,
                onChange: (e) => setForm((f) => ({ ...f, clientName: e.target.value })),
                onFocus: () => setFocusedField("clientName"),
                onBlur: () => setFocusedField(null),
                placeholder: "Brand / Creator Name",
                className: fieldClass,
                style: inputStyle("clientName")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "form-category", className: "text-label text-xs block", children: "Category *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "form-category",
              value: form.category,
              onChange: (e) => setForm((f) => ({ ...f, category: e.target.value })),
              onFocus: () => setFocusedField("category"),
              onBlur: () => setFocusedField(null),
              className: fieldClass,
              style: inputStyle("category"),
              "data-ocid": "project-category-select",
              children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, style: { background: "oklch(0.09 0 0)" }, children: c }, c))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "form-description", className: "text-label text-xs block", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: "form-description",
              value: form.description,
              onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
              onFocus: () => setFocusedField("desc"),
              onBlur: () => setFocusedField(null),
              placeholder: "Brief description of this project...",
              rows: 2,
              className: `${fieldClass} resize-none`,
              style: inputStyle("desc")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "form-videoUrl", className: "text-label text-xs block", children: "Video URL * (YouTube / Vimeo)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "form-videoUrl",
                type: "url",
                value: form.videoUrl,
                onChange: (e) => setForm((f) => ({ ...f, videoUrl: e.target.value })),
                onFocus: () => setFocusedField("videoUrl"),
                onBlur: () => setFocusedField(null),
                placeholder: "https://youtube.com/watch?v=...",
                className: fieldClass,
                style: inputStyle("videoUrl")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: "form-thumbUrl", className: "text-label text-xs block", children: [
              "Thumbnail URL",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "normal-case font-normal opacity-60", children: "(optional)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "form-thumbUrl",
                type: "url",
                value: form.thumbnailUrl,
                onChange: (e) => setForm((f) => ({ ...f, thumbnailUrl: e.target.value })),
                onFocus: () => setFocusedField("thumb"),
                onBlur: () => setFocusedField(null),
                placeholder: "https://...",
                className: fieldClass,
                style: inputStyle("thumb")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              role: "switch",
              "aria-checked": form.featured,
              "aria-labelledby": "featured-label",
              onClick: () => setForm((f) => ({ ...f, featured: !f.featured })),
              className: "relative w-10 h-5.5 rounded-full transition-smooth focus-gold flex-shrink-0",
              style: {
                background: form.featured ? "oklch(0.72 0.16 54)" : "oklch(0.20 0 0)",
                width: "40px",
                height: "22px"
              },
              "data-ocid": "project-featured-toggle",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "absolute top-0.5 rounded-full transition-smooth",
                  style: {
                    width: "18px",
                    height: "18px",
                    background: form.featured ? "oklch(0.07 0 0)" : "oklch(0.40 0 0)",
                    left: form.featured ? "calc(100% - 20px)" : "2px",
                    transition: "left 0.2s ease, background 0.2s ease"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              id: "featured-label",
              className: "text-sm font-body cursor-pointer select-none",
              style: { color: "oklch(0.75 0 0)" },
              children: "Feature on homepage"
            }
          ),
          form.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs font-body font-semibold px-2 py-0.5 rounded-full",
              style: {
                background: "oklch(0.72 0.16 54 / 0.15)",
                color: "oklch(0.72 0.16 54)",
                border: "1px solid oklch(0.72 0.16 54 / 0.3)"
              },
              children: "★ Featured"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 pt-2",
            style: { borderTop: "1px solid oklch(0.18 0 0)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.button,
                {
                  type: "submit",
                  disabled: isPending,
                  whileHover: { scale: isPending ? 1 : 1.02 },
                  whileTap: { scale: 0.98 },
                  className: "px-6 py-2.5 rounded-lg font-body font-semibold text-sm focus-gold relative overflow-hidden",
                  style: {
                    background: "oklch(0.72 0.16 54)",
                    color: "oklch(0.07 0 0)",
                    boxShadow: "0 2px 16px oklch(0.72 0.16 54 / 0.3)",
                    opacity: isPending ? 0.6 : 1,
                    cursor: isPending ? "not-allowed" : "pointer"
                  },
                  "data-ocid": "project-save-btn",
                  children: isPending ? "Saving…" : initial ? "Save Changes" : "Add Project"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onCancel,
                  className: "px-6 py-2.5 rounded-lg font-body font-medium text-sm transition-smooth focus-gold",
                  style: {
                    border: "1px solid oklch(0.22 0 0)",
                    color: "oklch(0.55 0 0)"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "oklch(0.85 0 0)";
                    e.currentTarget.style.borderColor = "oklch(0.32 0 0)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "oklch(0.55 0 0)";
                    e.currentTarget.style.borderColor = "oklch(0.22 0 0)";
                  },
                  "data-ocid": "project-cancel-btn",
                  children: "Cancel"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function AdminDashboard() {
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editingProject, setEditingProject] = reactExports.useState(null);
  const [deleteConfirm, setDeleteConfirm] = reactExports.useState(null);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const clearToken = useAdminStore((s) => s.clearToken);
  const { data: projects, isLoading } = useProjects();
  const { mutate: createProject, isPending: isCreating } = useCreateProject();
  const { mutate: updateProject, isPending: isUpdating } = useUpdateProject();
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();
  const filteredProjects = reactExports.useMemo(() => {
    if (!projects) return [];
    return projects.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.clientName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [projects, activeCategory, searchQuery]);
  function handleCreate(data) {
    createProject(data, {
      onSuccess: () => {
        ue.success("Project added to portfolio.");
        setShowForm(false);
      },
      onError: () => ue.error("Failed to add project.")
    });
  }
  function handleUpdate(data) {
    updateProject(data, {
      onSuccess: () => {
        ue.success("Project updated.");
        setEditingProject(null);
      },
      onError: () => ue.error("Failed to update project.")
    });
  }
  function handleDelete(id) {
    deleteProject(id, {
      onSuccess: () => {
        ue.success("Project removed.");
        setDeleteConfirm(null);
      },
      onError: () => ue.error("Failed to delete project.")
    });
  }
  const stats = [
    {
      label: "Total Projects",
      value: (projects == null ? void 0 : projects.length) ?? 0,
      icon: Film,
      color: "oklch(0.72 0.16 54)",
      bg: "oklch(0.72 0.16 54 / 0.1)"
    },
    {
      label: "Featured",
      value: (projects == null ? void 0 : projects.filter((p) => p.featured).length) ?? 0,
      icon: Star,
      color: "oklch(0.72 0.16 54)",
      bg: "oklch(0.72 0.16 54 / 0.1)"
    },
    {
      label: "Categories",
      value: new Set(projects == null ? void 0 : projects.map((p) => p.category)).size,
      icon: LayoutGrid,
      color: "oklch(0.65 0.14 200)",
      bg: "oklch(0.65 0.14 200 / 0.1)"
    }
  ];
  const isFormOpen = showForm || !!editingProject;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: { background: "oklch(0.07 0 0)", colorScheme: "dark" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed top-0 left-0 right-0 h-px pointer-events-none z-50",
            style: {
              background: "linear-gradient(90deg, transparent, oklch(0.72 0.16 54 / 0.5) 40%, oklch(0.72 0.16 54 / 0.8) 50%, oklch(0.72 0.16 54 / 0.5) 60%, transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "header",
          {
            className: "sticky top-0 z-40 px-6 py-3.5",
            style: {
              background: "oklch(0.09 0 0 / 0.95)",
              borderBottom: "1px solid oklch(0.72 0.16 54 / 0.15)",
              backdropFilter: "blur(20px)"
            },
            "data-ocid": "admin-header",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-9 h-9 rounded-lg flex items-center justify-center",
                    style: {
                      background: "oklch(0.72 0.16 54 / 0.12)",
                      border: "1px solid oklch(0.72 0.16 54 / 0.3)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-4.5 h-4.5 text-accent" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display italic text-xl text-foreground", children: [
                    "Aurex ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Studio" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-body font-semibold tracking-widest uppercase px-2 py-0.5 rounded",
                      style: {
                        background: "oklch(0.72 0.16 54 / 0.1)",
                        color: "oklch(0.72 0.16 54 / 0.8)",
                        border: "1px solid oklch(0.72 0.16 54 / 0.2)"
                      },
                      children: "Admin"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5 text-accent/30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: clearToken,
                    className: "flex items-center gap-2 text-sm font-body transition-smooth focus-gold rounded-lg px-3 py-2",
                    style: { color: "oklch(0.45 0 0)" },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.color = "oklch(0.65 0.22 25)";
                      e.currentTarget.style.background = "oklch(0.65 0.22 25 / 0.08)";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.color = "oklch(0.45 0 0)";
                      e.currentTarget.style.background = "transparent";
                    },
                    "data-ocid": "admin-logout-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
                      "Logout"
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.08, duration: 0.4 },
              className: "relative rounded-xl p-5 flex items-center gap-4 overflow-hidden",
              style: {
                background: "oklch(0.10 0 0)",
                border: "1px solid oklch(0.16 0 0)"
              },
              "data-ocid": `admin-stat-${s.label.toLowerCase().replace(/\s/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0",
                    style: { background: s.bg, border: `1px solid ${s.color}33` },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "w-5 h-5", style: { color: s.color } })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "font-display italic text-3xl leading-none",
                      style: { color: "oklch(0.92 0 0)" },
                      children: s.value
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-label text-xs mt-1", children: s.label })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-0 right-0 w-16 h-16 pointer-events-none",
                    style: {
                      background: `radial-gradient(circle at 100% 0%, ${s.color}18 0%, transparent 70%)`
                    }
                  }
                )
              ]
            },
            s.label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.25, duration: 0.4 },
              className: "rounded-2xl overflow-hidden",
              style: {
                background: "oklch(0.10 0 0)",
                border: "1px solid oklch(0.16 0 0)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-6 py-4 flex items-center justify-between gap-4",
                    style: { borderBottom: "1px solid oklch(0.15 0 0)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display italic text-xl text-foreground flex items-center gap-2", children: [
                        "Projects",
                        projects && projects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs font-body font-semibold px-2 py-0.5 rounded-full",
                            style: {
                              background: "oklch(0.72 0.16 54 / 0.1)",
                              color: "oklch(0.72 0.16 54)",
                              border: "1px solid oklch(0.72 0.16 54 / 0.25)"
                            },
                            children: projects.length
                          }
                        )
                      ] }),
                      !isFormOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 ml-auto", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "relative hidden sm:flex items-center",
                            "data-ocid": "admin-search",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Search,
                                {
                                  className: "absolute left-3 w-3.5 h-3.5 pointer-events-none",
                                  style: { color: "oklch(0.40 0 0)" }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "input",
                                {
                                  type: "text",
                                  value: searchQuery,
                                  onChange: (e) => setSearchQuery(e.target.value),
                                  placeholder: "Search projects…",
                                  className: "pl-9 pr-3 py-2 rounded-lg text-sm font-body focus:outline-none w-44",
                                  style: {
                                    background: "oklch(0.13 0 0)",
                                    border: "1px solid oklch(0.20 0 0)",
                                    color: "oklch(0.85 0 0)"
                                  }
                                }
                              ),
                              searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => setSearchQuery(""),
                                  className: "absolute right-2",
                                  style: { color: "oklch(0.45 0 0)" },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.button,
                          {
                            type: "button",
                            onClick: () => setShowForm(true),
                            whileHover: { scale: 1.02 },
                            whileTap: { scale: 0.98 },
                            className: "flex items-center gap-2 px-4 py-2 rounded-lg font-body font-semibold text-sm focus-gold",
                            style: {
                              background: "oklch(0.72 0.16 54)",
                              color: "oklch(0.07 0 0)",
                              boxShadow: "0 2px 16px oklch(0.72 0.16 54 / 0.3)"
                            },
                            "data-ocid": "admin-add-project-btn",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                              "Add Project"
                            ]
                          }
                        )
                      ] })
                    ]
                  }
                ),
                !isFormOpen && projects && projects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "px-6 py-3 flex items-center gap-2 flex-wrap",
                    style: { borderBottom: "1px solid oklch(0.14 0 0)" },
                    children: ["All", ...CATEGORIES].map((cat) => {
                      const isActive = activeCategory === cat;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setActiveCategory(cat),
                          className: "text-xs font-body font-semibold px-3 py-1 rounded-full transition-smooth focus-gold",
                          style: {
                            background: isActive ? cat === "All" ? "oklch(0.72 0.16 54)" : CATEGORY_COLORS[cat] ?? "oklch(0.72 0.16 54 / 0.15)" : "oklch(0.14 0 0)",
                            color: isActive ? cat === "All" ? "oklch(0.07 0 0)" : CATEGORY_TEXT[cat] ?? "oklch(0.72 0.16 54)" : "oklch(0.45 0 0)",
                            border: `1px solid ${isActive ? "transparent" : "oklch(0.20 0 0)"}`
                          },
                          "data-ocid": "admin-category-filter",
                          children: cat
                        },
                        cat
                      );
                    })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isFormOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, height: 0 },
                    animate: { opacity: 1, height: "auto" },
                    exit: { opacity: 0, height: 0 },
                    className: "overflow-hidden",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "px-6 py-6",
                        style: {
                          borderBottom: "1px solid oklch(0.14 0 0)",
                          background: "oklch(0.09 0 0)"
                        },
                        "data-ocid": showForm ? "admin-add-form" : "admin-edit-form",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "w-1 h-6 rounded-full",
                                style: { background: "oklch(0.72 0.16 54)" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-lg text-foreground", children: showForm ? "New Project" : `Edit: ${editingProject == null ? void 0 : editingProject.title}` })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ProjectForm,
                            {
                              initial: editingProject ?? void 0,
                              onSave: showForm ? handleCreate : handleUpdate,
                              onCancel: () => {
                                setShowForm(false);
                                setEditingProject(null);
                              },
                              isPending: showForm ? isCreating : isUpdating
                            }
                          )
                        ]
                      }
                    )
                  }
                ) }),
                isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-6 space-y-3", children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-16 rounded-lg animate-pulse",
                    style: { background: "oklch(0.13 0 0)" }
                  },
                  k
                )) }) : !filteredProjects.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-6 py-16 text-center",
                    "data-ocid": "admin-empty-state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center",
                          style: {
                            background: "oklch(0.72 0.16 54 / 0.08)",
                            border: "1px solid oklch(0.72 0.16 54 / 0.2)"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-7 h-7 text-accent/50" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-xl text-foreground mb-2", children: searchQuery || activeCategory !== "All" ? "No matching projects" : "No projects yet" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(0.45 0 0)" }, children: searchQuery || activeCategory !== "All" ? "Try adjusting your filters" : 'Click "Add Project" to add your first project.' })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "divide-y",
                    style: { borderColor: "oklch(0.13 0 0)" },
                    "data-ocid": "admin-project-list",
                    children: filteredProjects.map((project, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, x: -8 },
                        animate: { opacity: 1, x: 0 },
                        transition: { delay: index * 0.04 },
                        className: "px-6 py-4 flex items-center gap-4 group",
                        style: { borderColor: "oklch(0.13 0 0)" },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.background = "oklch(0.12 0 0)";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.background = "transparent";
                        },
                        "data-ocid": "admin-project-row",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "w-16 h-11 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center",
                              style: {
                                background: "oklch(0.14 0 0)",
                                border: "1px solid oklch(0.18 0 0)"
                              },
                              children: project.thumbnailUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: project.thumbnailUrl,
                                  alt: project.title,
                                  className: "w-full h-full object-cover"
                                }
                              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Film,
                                {
                                  className: "w-4 h-4",
                                  style: { color: "oklch(0.30 0 0)" }
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-medium text-foreground truncate text-sm", children: project.title }),
                              project.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "text-xs font-body font-semibold px-2 py-0.5 rounded-full flex-shrink-0",
                                  style: {
                                    background: "oklch(0.72 0.16 54 / 0.12)",
                                    color: "oklch(0.72 0.16 54)",
                                    border: "1px solid oklch(0.72 0.16 54 / 0.25)"
                                  },
                                  children: "★ Featured"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "text-xs font-body font-semibold px-2 py-0.5 rounded",
                                  style: {
                                    background: CATEGORY_COLORS[project.category] ?? "oklch(0.16 0 0)",
                                    color: CATEGORY_TEXT[project.category] ?? "oklch(0.65 0 0)"
                                  },
                                  children: project.category
                                }
                              ),
                              project.clientName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "text-xs",
                                  style: { color: "oklch(0.42 0 0)" },
                                  children: project.clientName
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block flex-shrink-0 w-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-xs truncate block",
                              style: { color: "oklch(0.35 0 0)" },
                              title: project.videoUrl,
                              children: project.videoUrl.replace(/^https?:\/\/(www\.)?/, "")
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-shrink-0", children: [
                            project.videoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "a",
                              {
                                href: project.videoUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "p-2 rounded-lg transition-smooth focus-gold",
                                style: { color: "oklch(0.38 0 0)" },
                                onMouseEnter: (e) => {
                                  e.currentTarget.style.color = "oklch(0.72 0.16 54)";
                                  e.currentTarget.style.background = "oklch(0.72 0.16 54 / 0.08)";
                                },
                                onMouseLeave: (e) => {
                                  e.currentTarget.style.color = "oklch(0.38 0 0)";
                                  e.currentTarget.style.background = "transparent";
                                },
                                "aria-label": "Preview video",
                                "data-ocid": "admin-preview-btn",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => {
                                  setEditingProject(project);
                                  setShowForm(false);
                                },
                                className: "p-2 rounded-lg transition-smooth focus-gold",
                                style: { color: "oklch(0.38 0 0)" },
                                onMouseEnter: (e) => {
                                  e.currentTarget.style.color = "oklch(0.85 0 0)";
                                  e.currentTarget.style.background = "oklch(0.20 0 0)";
                                },
                                onMouseLeave: (e) => {
                                  e.currentTarget.style.color = "oklch(0.38 0 0)";
                                  e.currentTarget.style.background = "transparent";
                                },
                                "aria-label": "Edit project",
                                "data-ocid": "admin-edit-btn",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: deleteConfirm === project.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              motion.div,
                              {
                                initial: { opacity: 0, scale: 0.9 },
                                animate: { opacity: 1, scale: 1 },
                                exit: { opacity: 0, scale: 0.9 },
                                className: "flex items-center gap-1.5 ml-1",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => handleDelete(project.id),
                                      disabled: isDeleting,
                                      className: "px-3 py-1.5 text-xs rounded-lg font-body font-semibold focus-gold transition-smooth",
                                      style: {
                                        background: "oklch(0.65 0.22 25 / 0.15)",
                                        color: "oklch(0.72 0.22 25)",
                                        border: "1px solid oklch(0.65 0.22 25 / 0.35)"
                                      },
                                      "data-ocid": "admin-confirm-delete-btn",
                                      children: "Delete"
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => setDeleteConfirm(null),
                                      className: "p-1.5 rounded-lg focus-gold transition-smooth",
                                      style: { color: "oklch(0.45 0 0)" },
                                      onMouseEnter: (e) => {
                                        e.currentTarget.style.color = "oklch(0.75 0 0)";
                                      },
                                      onMouseLeave: (e) => {
                                        e.currentTarget.style.color = "oklch(0.45 0 0)";
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                                    }
                                  )
                                ]
                              },
                              "confirm"
                            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                              motion.button,
                              {
                                type: "button",
                                onClick: () => setDeleteConfirm(project.id),
                                className: "p-2 rounded-lg transition-smooth focus-gold",
                                style: { color: "oklch(0.38 0 0)" },
                                onMouseEnter: (e) => {
                                  e.currentTarget.style.color = "oklch(0.72 0.22 25)";
                                  e.currentTarget.style.background = "oklch(0.65 0.22 25 / 0.08)";
                                },
                                onMouseLeave: (e) => {
                                  e.currentTarget.style.color = "oklch(0.38 0 0)";
                                  e.currentTarget.style.background = "transparent";
                                },
                                "aria-label": "Delete project",
                                "data-ocid": "admin-delete-btn",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                              },
                              "delete"
                            ) })
                          ] })
                        ]
                      },
                      project.id.toString()
                    ))
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  AdminDashboard as default
};

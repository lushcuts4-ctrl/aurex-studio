import { a as useAdminStore, r as reactExports, b as useNavigate, j as jsxRuntimeExports, c as ue } from "./index-ZBUK4wVs.js";
import { a as createLucideIcon, b as useMutation, u as useActor$1, c as createActor, m as motion, F as Film, A as AnimatePresence } from "./proxy-CaE__vzk.js";
import { S as Sparkles } from "./sparkles-CpWFpcPg.js";
import { E as Eye } from "./eye-B5JvBpQB.js";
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
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
function useActor() {
  return useActor$1(
    createActor
  );
}
function isSome(option) {
  return option.__kind__ === "Some";
}
function useAdminLogin() {
  const { actor } = useActor();
  const setToken = useAdminStore((s) => s.setToken);
  return useMutation({
    mutationFn: async ({
      username,
      password
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminLogin(username, password);
      if (isSome(result)) {
        return result.value;
      }
      throw new Error("Invalid credentials");
    },
    onSuccess: (token) => {
      if (token) setToken(token);
    }
  });
}
function AdminLogin() {
  const [username, setUsername] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [focusedField, setFocusedField] = reactExports.useState(null);
  const navigate = useNavigate();
  const { mutate: login, isPending } = useAdminLogin();
  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      ue.error("Please enter both username and password.");
      return;
    }
    login(
      { username, password },
      {
        onSuccess: () => {
          ue.success("Welcome back — Aurex Admin.");
          void navigate({ to: "/admin/dashboard" });
        },
        onError: () => {
          ue.error("Invalid credentials. Access denied.");
        }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden grain-overlay",
      style: { colorScheme: "dark" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 50% at 50% 100%, oklch(0.72 0.16 54 / 0.06) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 40% 30% at 20% 20%, oklch(0.72 0.16 54 / 0.03) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-[0.025]",
            style: {
              backgroundImage: "linear-gradient(oklch(0.96 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.96 0 0) 1px, transparent 1px)",
              backgroundSize: "80px 80px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-0 w-48 h-48 pointer-events-none",
            style: {
              background: "conic-gradient(from 180deg at 0% 0%, oklch(0.72 0.16 54 / 0.08) 0deg, transparent 90deg)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 right-0 w-48 h-48 pointer-events-none",
            style: {
              background: "conic-gradient(from 0deg at 100% 100%, oklch(0.72 0.16 54 / 0.08) 0deg, transparent 90deg)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 32 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            className: "w-full max-w-md relative z-10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: -16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.1, duration: 0.5 },
                  className: "text-center mb-10",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { scale: 0.8, opacity: 0 },
                        animate: { scale: 1, opacity: 1 },
                        transition: {
                          delay: 0.15,
                          duration: 0.4,
                          type: "spring",
                          stiffness: 200
                        },
                        className: "inline-flex items-center justify-center w-16 h-16 rounded-xl mb-5 relative",
                        style: {
                          background: "oklch(0.11 0 0)",
                          border: "1px solid oklch(0.72 0.16 54 / 0.35)",
                          boxShadow: "0 0 32px oklch(0.72 0.16 54 / 0.12), inset 0 0 16px oklch(0.72 0.16 54 / 0.04)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-7 h-7 text-accent" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "absolute -inset-px rounded-xl pointer-events-none",
                              style: {
                                background: "linear-gradient(135deg, oklch(0.72 0.16 54 / 0.2) 0%, transparent 50%, oklch(0.72 0.16 54 / 0.05) 100%)"
                              }
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        transition: { delay: 0.25, duration: 0.5 },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display italic text-3xl text-foreground mb-1 tracking-tight", children: [
                            "Aurex ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Studio" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "h-px w-8",
                                style: { background: "oklch(0.72 0.16 54 / 0.4)" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-label text-xs text-muted-foreground", children: "Admin Access" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "h-px w-8",
                                style: { background: "oklch(0.72 0.16 54 / 0.4)" }
                              }
                            )
                          ] })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.2, duration: 0.5 },
                  className: "relative rounded-2xl overflow-hidden",
                  style: {
                    background: "oklch(0.10 0 0)",
                    border: "1px solid oklch(0.72 0.16 54 / 0.22)",
                    boxShadow: "0 24px 64px oklch(0 0 0 / 0.5), 0 0 0 1px oklch(0.72 0.16 54 / 0.06)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute top-0 left-0 right-0 h-px",
                        style: {
                          background: "linear-gradient(90deg, transparent 0%, oklch(0.72 0.16 54 / 0.6) 40%, oklch(0.72 0.16 54 / 0.8) 50%, oklch(0.72 0.16 54 / 0.6) 60%, transparent 100%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-3 mb-7 pb-5",
                          style: { borderBottom: "1px solid oklch(0.22 0 0 / 0.8)" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "w-9 h-9 rounded-lg flex items-center justify-center",
                                style: {
                                  background: "oklch(0.72 0.16 54 / 0.12)",
                                  border: "1px solid oklch(0.72 0.16 54 / 0.3)"
                                },
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-accent" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-body font-semibold text-foreground leading-none mb-1", children: "Secure Login" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Authorized personnel only" })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5 text-accent/40" }) })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "form",
                        {
                          onSubmit: handleSubmit,
                          className: "space-y-5",
                          "data-ocid": "admin-login-form",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "username", className: "text-label text-xs block", children: "Username" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "input",
                                {
                                  id: "username",
                                  type: "text",
                                  autoComplete: "username",
                                  value: username,
                                  onChange: (e) => setUsername(e.target.value),
                                  onFocus: () => setFocusedField("username"),
                                  onBlur: () => setFocusedField(null),
                                  placeholder: "Enter username",
                                  className: "w-full px-4 py-3 rounded-lg text-foreground placeholder:text-muted-foreground/35 text-sm font-body focus:outline-none transition-smooth",
                                  style: {
                                    background: "oklch(0.14 0 0)",
                                    border: `1px solid ${focusedField === "username" ? "oklch(0.72 0.16 54 / 0.6)" : "oklch(0.22 0 0)"}`,
                                    boxShadow: focusedField === "username" ? "0 0 0 3px oklch(0.72 0.16 54 / 0.08)" : "none"
                                  },
                                  "data-ocid": "admin-username-input"
                                }
                              ) })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "password", className: "text-label text-xs block", children: "Password" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "input",
                                  {
                                    id: "password",
                                    type: showPassword ? "text" : "password",
                                    autoComplete: "current-password",
                                    value: password,
                                    onChange: (e) => setPassword(e.target.value),
                                    onFocus: () => setFocusedField("password"),
                                    onBlur: () => setFocusedField(null),
                                    placeholder: "••••••••",
                                    className: "w-full px-4 py-3 pr-12 rounded-lg text-foreground placeholder:text-muted-foreground/35 text-sm font-body focus:outline-none transition-smooth",
                                    style: {
                                      background: "oklch(0.14 0 0)",
                                      border: `1px solid ${focusedField === "password" ? "oklch(0.72 0.16 54 / 0.6)" : "oklch(0.22 0 0)"}`,
                                      boxShadow: focusedField === "password" ? "0 0 0 3px oklch(0.72 0.16 54 / 0.08)" : "none"
                                    },
                                    "data-ocid": "admin-password-input"
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => setShowPassword((v) => !v),
                                    className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors-smooth rounded focus-gold",
                                    "aria-label": showPassword ? "Hide password" : "Show password",
                                    children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                                  }
                                )
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              motion.button,
                              {
                                type: "submit",
                                disabled: isPending,
                                whileHover: { scale: isPending ? 1 : 1.01 },
                                whileTap: { scale: isPending ? 1 : 0.99 },
                                className: "w-full py-3.5 rounded-lg font-body font-semibold text-sm mt-2 relative overflow-hidden focus-gold",
                                style: {
                                  background: isPending ? "oklch(0.60 0.14 54)" : "oklch(0.72 0.16 54)",
                                  color: "oklch(0.07 0 0)",
                                  boxShadow: isPending ? "none" : "0 4px 24px oklch(0.72 0.16 54 / 0.35), 0 1px 0 oklch(0.82 0.16 54 / 0.5) inset",
                                  cursor: isPending ? "not-allowed" : "pointer",
                                  transition: "all 0.3s ease"
                                },
                                "data-ocid": "admin-login-submit",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    motion.span,
                                    {
                                      initial: { opacity: 0 },
                                      animate: { opacity: 1 },
                                      exit: { opacity: 0 },
                                      className: "flex items-center justify-center gap-2",
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            className: "w-4 h-4 rounded-full border-2 border-t-transparent animate-spin",
                                            style: {
                                              borderColor: "oklch(0.07 0 0 / 0.4)",
                                              borderTopColor: "oklch(0.07 0 0)"
                                            }
                                          }
                                        ),
                                        "Authenticating…"
                                      ]
                                    },
                                    "loading"
                                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    motion.span,
                                    {
                                      initial: { opacity: 0 },
                                      animate: { opacity: 1 },
                                      exit: { opacity: 0 },
                                      children: "Sign In to Dashboard"
                                    },
                                    "text"
                                  ) }),
                                  !isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      className: "absolute inset-0 pointer-events-none",
                                      style: {
                                        background: "linear-gradient(105deg, transparent 40%, oklch(1 0 0 / 0.12) 50%, transparent 60%)"
                                      }
                                    }
                                  )
                                ]
                              }
                            )
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 0.5, duration: 0.5 },
                  className: "text-center text-xs mt-6",
                  style: { color: "oklch(0.52 0 0 / 0.7)" },
                  children: "This panel is restricted to Aurex Studio administrators only."
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  AdminLogin as default
};

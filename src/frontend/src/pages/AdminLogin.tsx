import { useAdminLogin } from "@/hooks/useAdmin";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Film, Lock, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const navigate = useNavigate();
  const { mutate: login, isPending } = useAdminLogin();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toast.error("Please enter both username and password.");
      return;
    }
    login(
      { username, password },
      {
        onSuccess: () => {
          toast.success("Welcome back — Aurex Admin.");
          void navigate({ to: "/admin/dashboard" });
        },
        onError: () => {
          toast.error("Invalid credentials. Access denied.");
        },
      },
    );
  }

  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden grain-overlay"
      style={{ colorScheme: "dark" }}
    >
      {/* Cinematic ambient layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, oklch(0.72 0.16 54 / 0.06) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 30% at 20% 20%, oklch(0.72 0.16 54 / 0.03) 0%, transparent 60%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.96 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.96 0 0) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Corner decorations */}
      <div
        className="absolute top-0 left-0 w-48 h-48 pointer-events-none"
        style={{
          background:
            "conic-gradient(from 180deg at 0% 0%, oklch(0.72 0.16 54 / 0.08) 0deg, transparent 90deg)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-48 h-48 pointer-events-none"
        style={{
          background:
            "conic-gradient(from 0deg at 100% 100%, oklch(0.72 0.16 54 / 0.08) 0deg, transparent 90deg)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.15,
              duration: 0.4,
              type: "spring",
              stiffness: 200,
            }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-xl mb-5 relative"
            style={{
              background: "oklch(0.11 0 0)",
              border: "1px solid oklch(0.72 0.16 54 / 0.35)",
              boxShadow:
                "0 0 32px oklch(0.72 0.16 54 / 0.12), inset 0 0 16px oklch(0.72 0.16 54 / 0.04)",
            }}
          >
            <Film className="w-7 h-7 text-accent" />
            <div
              className="absolute -inset-px rounded-xl pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.16 54 / 0.2) 0%, transparent 50%, oklch(0.72 0.16 54 / 0.05) 100%)",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <h1 className="font-display italic text-3xl text-foreground mb-1 tracking-tight">
              Aurex <span className="text-accent">Studio</span>
            </h1>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div
                className="h-px w-8"
                style={{ background: "oklch(0.72 0.16 54 / 0.4)" }}
              />
              <p className="text-label text-xs text-muted-foreground">
                Admin Access
              </p>
              <div
                className="h-px w-8"
                style={{ background: "oklch(0.72 0.16 54 / 0.4)" }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Login card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.10 0 0)",
            border: "1px solid oklch(0.72 0.16 54 / 0.22)",
            boxShadow:
              "0 24px 64px oklch(0 0 0 / 0.5), 0 0 0 1px oklch(0.72 0.16 54 / 0.06)",
          }}
        >
          {/* Card top shimmer line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, oklch(0.72 0.16 54 / 0.6) 40%, oklch(0.72 0.16 54 / 0.8) 50%, oklch(0.72 0.16 54 / 0.6) 60%, transparent 100%)",
            }}
          />

          <div className="p-8">
            {/* Card header */}
            <div
              className="flex items-center gap-3 mb-7 pb-5"
              style={{ borderBottom: "1px solid oklch(0.22 0 0 / 0.8)" }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: "oklch(0.72 0.16 54 / 0.12)",
                  border: "1px solid oklch(0.72 0.16 54 / 0.3)",
                }}
              >
                <Lock className="w-4 h-4 text-accent" />
              </div>
              <div>
                <h2 className="text-sm font-body font-semibold text-foreground leading-none mb-1">
                  Secure Login
                </h2>
                <p className="text-xs text-muted-foreground">
                  Authorized personnel only
                </p>
              </div>
              <div className="ml-auto">
                <Sparkles className="w-3.5 h-3.5 text-accent/40" />
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="admin-login-form"
            >
              {/* Username field */}
              <div className="space-y-2">
                <label htmlFor="username" className="text-label text-xs block">
                  Username
                </label>
                <div className="relative">
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setFocusedField("username")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter username"
                    className="w-full px-4 py-3 rounded-lg text-foreground placeholder:text-muted-foreground/35 text-sm font-body focus:outline-none transition-smooth"
                    style={{
                      background: "oklch(0.14 0 0)",
                      border: `1px solid ${focusedField === "username" ? "oklch(0.72 0.16 54 / 0.6)" : "oklch(0.22 0 0)"}`,
                      boxShadow:
                        focusedField === "username"
                          ? "0 0 0 3px oklch(0.72 0.16 54 / 0.08)"
                          : "none",
                    }}
                    data-ocid="admin-username-input"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-label text-xs block">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-12 rounded-lg text-foreground placeholder:text-muted-foreground/35 text-sm font-body focus:outline-none transition-smooth"
                    style={{
                      background: "oklch(0.14 0 0)",
                      border: `1px solid ${focusedField === "password" ? "oklch(0.72 0.16 54 / 0.6)" : "oklch(0.22 0 0)"}`,
                      boxShadow:
                        focusedField === "password"
                          ? "0 0 0 3px oklch(0.72 0.16 54 / 0.08)"
                          : "none",
                    }}
                    data-ocid="admin-password-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors-smooth rounded focus-gold"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={isPending}
                whileHover={{ scale: isPending ? 1 : 1.01 }}
                whileTap={{ scale: isPending ? 1 : 0.99 }}
                className="w-full py-3.5 rounded-lg font-body font-semibold text-sm mt-2 relative overflow-hidden focus-gold"
                style={{
                  background: isPending
                    ? "oklch(0.60 0.14 54)"
                    : "oklch(0.72 0.16 54)",
                  color: "oklch(0.07 0 0)",
                  boxShadow: isPending
                    ? "none"
                    : "0 4px 24px oklch(0.72 0.16 54 / 0.35), 0 1px 0 oklch(0.82 0.16 54 / 0.5) inset",
                  cursor: isPending ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                }}
                data-ocid="admin-login-submit"
              >
                <AnimatePresence mode="wait">
                  {isPending ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2"
                    >
                      <span
                        className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
                        style={{
                          borderColor: "oklch(0.07 0 0 / 0.4)",
                          borderTopColor: "oklch(0.07 0 0)",
                        }}
                      />
                      Authenticating…
                    </motion.span>
                  ) : (
                    <motion.span
                      key="text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Sign In to Dashboard
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Shimmer effect */}
                {!isPending && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(105deg, transparent 40%, oklch(1 0 0 / 0.12) 50%, transparent 60%)",
                    }}
                  />
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center text-xs mt-6"
          style={{ color: "oklch(0.52 0 0 / 0.7)" }}
        >
          This panel is restricted to Aurex Studio administrators only.
        </motion.p>
      </motion.div>
    </div>
  );
}

import { useAdminStore } from "@/store/adminStore";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { ContactSection } from "./ContactSection";

interface LayoutProps {
  children: React.ReactNode;
  fullWidth?: boolean;
}

const navLinks = [
  { label: "Work", id: "featured-work" },
  { label: "Services", id: "services" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

function AurexWordmark({ condensed = false }: { condensed?: boolean }) {
  return (
    <span className="flex flex-col leading-none select-none">
      <span
        className="font-display font-bold not-italic tracking-[0.18em] text-foreground uppercase"
        style={{
          fontSize: condensed ? "1.15rem" : "1.35rem",
          letterSpacing: "0.22em",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
        }}
      >
        AUREX
        {!condensed && (
          <span
            className="inline-block ml-2 align-middle"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              fontSize: "0.65rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "oklch(0.72 0.16 54)",
              verticalAlign: "middle",
              paddingBottom: "2px",
            }}
          >
            STUDIO
          </span>
        )}
      </span>
      {/* Gold line accent below wordmark */}
      <span
        className="block mt-[3px]"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, oklch(0.72 0.16 54 / 0.9) 0%, oklch(0.72 0.16 54 / 0.2) 80%, transparent 100%)",
          width: condensed ? "100%" : "80%",
        }}
      />
    </span>
  );
}

function NavLink({
  to,
  id,
  label,
  isActive,
  onClick,
  index,
}: {
  to?: string;
  id?: string;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  index: number;
}) {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  function handleAnchorClick() {
    if (id) {
      if (currentPath !== "/") {
        // Navigate home first, then scroll after render
        navigate({ to: "/" }).then(() => {
          setTimeout(
            () =>
              document
                .getElementById(id)
                ?.scrollIntoView({ behavior: "smooth" }),
            400,
          );
        });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
    onClick?.();
  }

  const baseClass =
    "relative text-sm font-body font-medium tracking-wide transition-colors-smooth focus-gold rounded-sm px-1 py-0.5 group outline-none";
  const colorClass = isActive
    ? "text-accent"
    : "text-foreground/65 hover:text-foreground";

  const inner = (
    <>
      {label}
      {/* Animated gold underline */}
      <span
        className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ease-out"
        style={{ background: "oklch(0.72 0.16 54)" }}
        aria-hidden="true"
      />
      {isActive && (
        <span
          className="absolute bottom-0 left-0 h-[1px] w-full"
          style={{ background: "oklch(0.72 0.16 54)" }}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (id) {
    return (
      <motion.button
        type="button"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 + index * 0.07, duration: 0.4 }}
        className={`${baseClass} ${colorClass}`}
        onClick={handleAnchorClick}
        data-ocid={`nav-${label.toLowerCase()}`}
      >
        {inner}
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 + index * 0.07, duration: 0.4 }}
    >
      <Link
        to={to!}
        className={`${baseClass} ${colorClass}`}
        data-ocid={`nav-${label.toLowerCase()}`}
      >
        {inner}
      </Link>
    </motion.div>
  );
}

export function Layout({ children, fullWidth = false }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const isAdmin = useAdminStore((s) => s.isAdmin);
  const clearToken = useAdminStore((s) => s.clearToken);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Trap focus and close on Escape for mobile drawer
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const isAdminArea = currentPath.startsWith("/admin");
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Header ───────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
        style={{
          background: scrolled
            ? "oklch(0.07 0 0 / 0.88)"
            : "oklch(0.07 0 0 / 0.6)",
          backdropFilter: "blur(18px) saturate(1.5)",
          WebkitBackdropFilter: "blur(18px) saturate(1.5)",
          borderBottom: "1px solid oklch(0.72 0.16 54 / 0.18)",
          boxShadow: scrolled ? "0 4px 32px oklch(0 0 0 / 0.35)" : "none",
        }}
        data-ocid="nav"
      >
        <div
          className={`${fullWidth ? "px-6" : "max-w-7xl mx-auto px-6"} flex items-center justify-between`}
        >
          {/* ── Wordmark Logo ── */}
          <Link
            to="/"
            className="group focus-gold rounded-sm outline-none"
            data-ocid="nav-logo"
            aria-label="Aurex Studio — home"
          >
            <motion.div
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group-hover:[--logo-glow:1]"
              style={
                {
                  "--logo-glow": "0",
                  textShadow: "0 0 0px oklch(0.72 0.16 54 / 0)",
                  transition: "text-shadow 0.3s ease",
                } as React.CSSProperties
              }
            >
              {/* Desktop full mark */}
              <span className="hidden sm:block">
                <AurexWordmark />
              </span>
              {/* Mobile condensed */}
              <span className="sm:hidden">
                <AurexWordmark condensed />
              </span>
            </motion.div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map(({ id, label }, i) => (
              <NavLink
                key={label}
                id={id}
                label={label}
                isActive={false}
                index={i}
              />
            ))}

            {isAdmin ? (
              <>
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                >
                  <Link
                    to="/admin/dashboard"
                    className={`relative text-sm font-body font-medium tracking-wide transition-colors-smooth focus-gold rounded-sm px-1 py-0.5 group outline-none ${
                      currentPath.startsWith("/admin/dashboard")
                        ? "text-accent"
                        : "text-foreground/65 hover:text-foreground"
                    }`}
                    data-ocid="nav-admin"
                  >
                    Admin
                    <span
                      className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ease-out"
                      style={{ background: "oklch(0.72 0.16 54)" }}
                    />
                  </Link>
                </motion.div>
                <motion.button
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  type="button"
                  onClick={clearToken}
                  className="text-sm font-body text-muted-foreground hover:text-destructive transition-colors-smooth focus-gold rounded-sm px-1 py-0.5"
                  data-ocid="nav-logout"
                >
                  Logout
                </motion.button>
              </>
            ) : (
              !isAdminArea && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38, duration: 0.4 }}
                >
                  <Link
                    to="/admin/login"
                    className="text-xs text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors-smooth focus-gold rounded-sm px-1 py-0.5"
                    data-ocid="nav-admin-login"
                  >
                    Admin
                  </Link>
                </motion.div>
              )
            )}

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="relative px-5 py-2 text-sm font-body font-semibold tracking-wide rounded-sm focus-gold overflow-hidden gold-shimmer"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.16 54) 0%, oklch(0.65 0.18 48) 100%)",
                color: "oklch(0.07 0 0)",
                boxShadow:
                  "0 2px 16px oklch(0.72 0.16 54 / 0.25), 0 0 0 1px oklch(0.72 0.16 54 / 0.5)",
                transition: "box-shadow 0.3s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 4px 28px oklch(0.72 0.16 54 / 0.45), 0 0 0 1px oklch(0.72 0.16 54 / 0.8)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 2px 16px oklch(0.72 0.16 54 / 0.25), 0 0 0 1px oklch(0.72 0.16 54 / 0.5)";
              }}
              data-ocid="nav-cta"
            >
              Get In Touch
            </motion.button>
          </nav>

          {/* Mobile toggle */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden w-10 h-10 flex items-center justify-center focus-gold rounded-sm outline-none"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="nav-mobile-toggle"
            style={{ color: "oklch(0.72 0.16 54)" }}
          >
            {menuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="3" x2="17" y2="17" />
                <line x1="17" y1="3" x2="3" y2="17" />
              </svg>
            ) : (
              <svg
                width="22"
                height="16"
                viewBox="0 0 22 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="0" y1="1" x2="22" y2="1" />
                <line x1="4" y1="8" x2="22" y2="8" />
                <line x1="8" y1="15" x2="22" y2="15" />
              </svg>
            )}
          </motion.button>
        </div>
      </motion.header>

      {/* ── Mobile Full-Height Drawer ─────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: "oklch(0 0 0 / 0.6)" }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            {/* Drawer panel */}
            <motion.div
              key="drawer-panel"
              ref={drawerRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 md:hidden w-72 flex flex-col"
              style={{
                background: "oklch(0.09 0 0 / 0.97)",
                backdropFilter: "blur(24px)",
                borderLeft: "1px solid oklch(0.72 0.16 54 / 0.2)",
              }}
              data-ocid="nav-mobile-menu"
              aria-label="Navigation menu"
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between px-6 py-5"
                style={{
                  borderBottom: "1px solid oklch(0.72 0.16 54 / 0.15)",
                }}
              >
                <AurexWordmark />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center focus-gold rounded-sm outline-none"
                  aria-label="Close menu"
                  style={{ color: "oklch(0.72 0.16 54)" }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="1" y1="1" x2="15" y2="15" />
                    <line x1="15" y1="1" x2="1" y2="15" />
                  </svg>
                </button>
              </div>

              {/* Nav items — staggered */}
              <nav className="flex-1 flex flex-col gap-1 px-5 pt-6">
                {navLinks.map(({ id, label }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + i * 0.08,
                      duration: 0.35,
                    }}
                  >
                    <button
                      type="button"
                      className="w-full text-left px-3 py-3 text-base font-body font-medium text-foreground/75 hover:text-accent transition-colors-smooth rounded-sm focus-gold outline-none tracking-wide"
                      onClick={() => {
                        setMenuOpen(false);
                        if (currentPath !== "/") {
                          window.location.href = `/#${id}`;
                        } else {
                          setTimeout(
                            () =>
                              document
                                .getElementById(id)
                                ?.scrollIntoView({ behavior: "smooth" }),
                            300,
                          );
                        }
                      }}
                      data-ocid={`nav-mobile-${label.toLowerCase()}`}
                    >
                      {label}
                    </button>
                  </motion.div>
                ))}

                {isAdmin && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.38, duration: 0.35 }}
                    >
                      <Link
                        to="/admin/dashboard"
                        className="block px-3 py-3 text-base font-body font-medium text-foreground/75 hover:text-accent transition-colors-smooth rounded-sm focus-gold outline-none"
                        onClick={() => setMenuOpen(false)}
                        data-ocid="nav-mobile-admin"
                      >
                        Admin Dashboard
                      </Link>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.44, duration: 0.35 }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          clearToken();
                          setMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-3 text-base font-body text-muted-foreground hover:text-destructive transition-colors-smooth rounded-sm focus-gold outline-none"
                        data-ocid="nav-mobile-logout"
                      >
                        Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </nav>

              {/* Drawer CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="px-5 pb-8"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setTimeout(
                      () =>
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" }),
                      300,
                    );
                  }}
                  className="w-full py-3 text-sm font-body font-semibold tracking-widest uppercase rounded-sm focus-gold"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.16 54) 0%, oklch(0.65 0.18 48) 100%)",
                    color: "oklch(0.07 0 0)",
                    boxShadow: "0 4px 20px oklch(0.72 0.16 54 / 0.3)",
                  }}
                  data-ocid="nav-mobile-cta"
                >
                  Get In Touch
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <main className="flex-1">{children}</main>

      {/* ── Contact Section ──────────────────────────────────────── */}
      <ContactSection />

      {/* ── Premium Footer ───────────────────────────────────────── */}
      <footer
        className="relative"
        style={{
          background: "oklch(0.06 0 0)",
          borderTop: "1px solid oklch(0.72 0.16 54 / 0.35)",
        }}
      >
        {/* Gold gradient top line */}
        <div
          aria-hidden="true"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, oklch(0.72 0.16 54 / 0.6) 30%, oklch(0.72 0.16 54 / 0.9) 50%, oklch(0.72 0.16 54 / 0.6) 70%, transparent 100%)",
            marginTop: "-1px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {/* Col 1 — Brand */}
            <div className="flex flex-col gap-3">
              <div className="mb-1">
                <AurexWordmark />
              </div>
              <p className="text-sm font-body text-muted-foreground leading-relaxed max-w-[220px]">
                Precision. Creativity. Impact. — Engineering visual experiences
                that demand attention.
              </p>
              <p
                className="text-xs font-body mt-1"
                style={{ color: "oklch(0.52 0 0)" }}
              >
                Near Khadim Rasool, Loha Mandi
                <br />
                Brahmnipura, Bahraich, UP 271801
              </p>
            </div>

            {/* Col 2 — Contact */}
            <div className="flex flex-col gap-3">
              <h4
                className="text-label text-xs mb-1"
                style={{ color: "oklch(0.72 0.16 54 / 0.8)" }}
              >
                Connect
              </h4>
              <a
                href="https://wa.me/918303403819"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth group"
                data-ocid="footer-whatsapp"
              >
                <FaWhatsapp
                  className="w-4 h-4 flex-shrink-0 group-hover:text-accent transition-colors-smooth"
                  style={{ color: "oklch(0.72 0.16 54 / 0.6)" }}
                />
                +91 8303403819
              </a>
              <a
                href="https://instagram.com/official.aurexstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth group"
                data-ocid="footer-instagram"
              >
                <FaInstagram
                  className="w-4 h-4 flex-shrink-0 group-hover:text-accent transition-colors-smooth"
                  style={{ color: "oklch(0.72 0.16 54 / 0.6)" }}
                />
                @official.aurexstudio
              </a>
              <a
                href="mailto:official.aurexstudio@gmail.com"
                className="flex items-center gap-2.5 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth group"
                data-ocid="footer-email"
              >
                <MdEmail
                  className="w-4 h-4 flex-shrink-0 group-hover:text-accent transition-colors-smooth"
                  style={{ color: "oklch(0.72 0.16 54 / 0.6)" }}
                />
                official.aurexstudio@gmail.com
              </a>
            </div>

            {/* Col 3 — Hours & Note */}
            <div className="flex flex-col gap-3">
              <h4
                className="text-label text-xs mb-1"
                style={{ color: "oklch(0.72 0.16 54 / 0.8)" }}
              >
                Studio Hours
              </h4>
              <p className="text-sm font-body text-muted-foreground">
                Monday – Saturday
                <br />
                <span
                  className="font-semibold"
                  style={{ color: "oklch(0.72 0.16 54 / 0.9)" }}
                >
                  Open until 8:30 PM
                </span>
              </p>
              <p
                className="text-xs font-body mt-1 leading-relaxed"
                style={{ color: "oklch(0.44 0 0)" }}
              >
                Premium edits are crafted with care — allow 24–48 hrs for
                revisions.
              </p>
            </div>
          </div>

          {/* Footer bottom */}
          <div
            className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
            style={{ borderTop: "1px solid oklch(0.72 0.16 54 / 0.1)" }}
          >
            <p
              className="text-xs font-body"
              style={{ color: "oklch(0.4 0 0)" }}
            >
              © {year} Aurex Studio. All rights reserved.
            </p>
            <p
              className="text-xs font-body"
              style={{ color: "oklch(0.36 0 0)" }}
            >
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors-smooth underline-offset-2 hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

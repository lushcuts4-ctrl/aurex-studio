import { ChatWidget } from "@/components/ChatWidget";
import { Layout } from "@/components/Layout";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { useProjects } from "@/hooks/useProjects";
import type { Project } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Film, Palette, Play, Sparkles, Zap } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

/* ─────────── Types ─────────── */
interface StatItem {
  end: number;
  suffix: string;
  label: string;
  isLarge?: boolean;
}

interface StaticProject {
  title: string;
  category: string;
  desc: string;
}

/* ─────────── Data ─────────── */
const STATS: StatItem[] = [
  { end: 100, suffix: "+", label: "Projects Delivered" },
  { end: 50, suffix: "+", label: "Happy Clients" },
  { end: 3, suffix: "+", label: "Years Experience" },
];

const STATIC_PROJECTS: StaticProject[] = [
  {
    title: "Luxury Brand Campaign",
    category: "Advertisement",
    desc: "High-impact commercial for a premium fashion brand with cinematic color grading",
  },
  {
    title: "Cinematic Travel Reel",
    category: "Cinematic Reel",
    desc: "Immersive travel documentary with film-grade grading and atmospheric transitions",
  },
  {
    title: "Royal Wedding Highlights",
    category: "Wedding Film",
    desc: "Timeless cinematic wedding story capturing every emotion with artistic depth",
  },
];

const TOOLS = [
  {
    icon: Film,
    title: "Adobe Premiere Pro",
    desc: "Unmatched narrative flexibility for dialing in the perfect pacing for every story.",
  },
  {
    icon: Zap,
    title: "After Effects",
    desc: "Mind-bending transitions and high-end motion graphics — turning static ideas into dynamic reality.",
  },
  {
    icon: Palette,
    title: "DaVinci Resolve",
    desc: "Professional-grade color grading ensuring every shot is vibrant, moody, and perfectly balanced.",
  },
];

/* ─────────── Stat Card ─────────── */
function StatCard({ stat, delay }: { stat: StatItem; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
      className="relative text-center px-8 py-6"
    >
      <div
        className="absolute right-0 top-1/4 bottom-1/4 w-px hidden md:block"
        style={{ background: "oklch(0.72 0.16 54 / 0.18)" }}
      />
      <div className="font-display italic text-3xl md:text-4xl text-accent mb-1 leading-none tabular-nums">
        {stat.end}
        {stat.suffix}
      </div>
      <div className="text-label text-xs text-muted-foreground tracking-widest">
        {stat.label}
      </div>
    </motion.div>
  );
}

/* ─────────── Project Card ─────────── */
function ProjectCard({
  project,
  index,
}: { project: Project | StaticProject; index: number }) {
  const isBackend = (p: Project | StaticProject): p is Project => "id" in p;
  const title = project.title;
  const category = project.category;
  const desc = isBackend(project) ? project.description : project.desc;
  const thumb = isBackend(project) ? project.thumbnailUrl : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.21, 1, 0.81, 1],
      }}
      className="group cursor-pointer overflow-hidden rounded-xl"
      style={{
        border: "1px solid oklch(0.72 0.16 54 / 0.15)",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "oklch(0.72 0.16 54 / 0.5)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 12px 40px oklch(0.72 0.16 54 / 0.1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "oklch(0.72 0.16 54 / 0.15)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      <div className="aspect-video relative overflow-hidden bg-black">
        {thumb ? (
          <img
            src={thumb}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "oklch(0.08 0 0)" }}
          >
            <Film className="w-12 h-12 text-muted-foreground/20" />
          </div>
        )}
        {/* Cinematic overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-smooth" />
        {/* Play button — scale in on hover */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
          initial={false}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm"
            style={{
              background: "oklch(0.07 0 0 / 0.7)",
              border: "1px solid oklch(0.72 0.16 54 / 0.7)",
              boxShadow: "0 0 24px oklch(0.72 0.16 54 / 0.25)",
            }}
          >
            <Play className="w-5 h-5 text-accent ml-1" fill="currentColor" />
          </div>
        </motion.div>
        {/* Category tag */}
        <motion.span
          className="absolute bottom-3 left-4 text-label text-xs px-2.5 py-1 rounded-sm"
          style={{
            background: "oklch(0.07 0 0 / 0.85)",
            border: "1px solid oklch(0.72 0.16 54 / 0.35)",
            color: "oklch(0.72 0.16 54)",
            opacity: 0,
          }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {category}
        </motion.span>
        {/* Title overlay slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out">
          <h3 className="font-display italic text-lg text-foreground leading-tight">
            {title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
            {desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────── Animated Gold Line ─────────── */
function AnimatedGoldLine() {
  return (
    <motion.div
      className="hidden md:block absolute bottom-24 left-0 right-0 z-10 pointer-events-none"
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.7, ease: [0.21, 1, 0.81, 1] }}
      style={{ transformOrigin: "left" }}
    >
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, oklch(0.72 0.16 54 / 0.18) 30%, oklch(0.72 0.16 54 / 0.35) 50%, oklch(0.72 0.16 54 / 0.18) 70%, transparent 100%)",
        }}
      />
    </motion.div>
  );
}

/* ─────────── Main Component ─────────── */
export default function Home() {
  const { data: projects, isLoading } = useProjects();
  const featuredProjects =
    projects?.filter((p) => p.featured).slice(0, 3) ?? [];

  function scrollToContact() {
    document
      .getElementById("contact-cta")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function scrollToPortfolio() {
    document
      .getElementById("featured-work")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <Layout>
      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        data-ocid="hero-section"
      >
        {/* Deep cinematic background layers */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/hero-cinematic.dim_1920x1080.jpg"
            alt="Aurex Studio cinematic editing suite"
            className="w-full h-full object-cover"
            style={{ opacity: 0.38 }}
          />
          {/* Multi-layer cinematic vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 20%, oklch(0.04 0 0 / 0.7) 80%, oklch(0.04 0 0) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/30 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
          {/* Letterbox bars */}
          <div
            className="absolute top-0 left-0 right-0 h-16"
            style={{ background: "oklch(0.03 0 0)" }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-16"
            style={{ background: "oklch(0.03 0 0)" }}
          />
        </div>

        {/* Film grain overlay */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none grain-overlay"
          style={{ opacity: 1 }}
        />

        {/* Side labels */}
        <div
          className="absolute left-6 top-1/2 z-10 hidden lg:block"
          style={{
            transform: "rotate(-90deg) translateX(-50%)",
            transformOrigin: "left center",
            whiteSpace: "nowrap",
          }}
        >
          <span
            className="text-label text-muted-foreground/25 tracking-[0.45em]"
            style={{ fontSize: "0.52rem" }}
          >
            BAHRAICH · UTTAR PRADESH · IN
          </span>
        </div>
        <div
          className="absolute right-6 top-1/2 z-10 hidden lg:block"
          style={{
            transform: "rotate(90deg) translateX(50%)",
            transformOrigin: "right center",
            whiteSpace: "nowrap",
          }}
        >
          <span
            className="text-label text-muted-foreground/25 tracking-[0.45em]"
            style={{ fontSize: "0.52rem" }}
          >
            CINEMATIC · PREMIUM · EDITORIAL
          </span>
        </div>

        {/* Animated gold horizontal line */}
        <AnimatedGoldLine />

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-24 pb-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2.5 px-5 py-2 rounded-sm border-gold"
            style={{ background: "oklch(0.72 0.16 54 / 0.07)" }}
          >
            <Sparkles className="w-3 h-3 text-accent" />
            <span className="text-label text-accent text-xs tracking-widest">
              Elite Cinematic Video Editing
            </span>
          </motion.div>

          {/* Main headline — word-by-word stagger */}
          <div className="mb-4 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 0.1 }}
              className="font-display italic leading-none tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)" }}
            >
              {["We", "Engineer", "Visual"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + i * 0.1,
                    ease: [0.21, 1, 0.81, 1],
                  }}
                  className="inline-block mr-[0.25em] text-foreground"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
            <motion.h1
              className="font-display italic leading-none tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 0.45 }}
            >
              {["Experiences", "That"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.45 + i * 0.1,
                    ease: [0.21, 1, 0.81, 1],
                  }}
                  className="inline-block mr-[0.25em] text-foreground"
                >
                  {word}
                </motion.span>
              ))}{" "}
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.65,
                  ease: [0.21, 1, 0.81, 1],
                }}
                className="inline-block text-accent"
              >
                Demand
              </motion.span>{" "}
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.75,
                  ease: [0.21, 1, 0.81, 1],
                }}
                className="inline-block text-accent"
              >
                Attention
              </motion.span>
            </motion.h1>
          </div>

          {/* Hindi name */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="font-display italic mb-6"
            style={{
              fontSize: "clamp(0.9rem, 2.2vw, 1.5rem)",
              color: "oklch(0.72 0.16 54 / 0.6)",
              letterSpacing: "0.04em",
            }}
          >
            ओरेक्स स्टूडियो
          </motion.p>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.92 }}
            className="text-subheader max-w-2xl mx-auto mb-10"
          >
            In a world saturated with content, Aurex Studio ensures your brand
            stands out with clinical precision and cinematic flair.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.05 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <motion.button
              type="button"
              onClick={scrollToPortfolio}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group px-9 py-4 rounded-sm bg-accent text-accent-foreground font-body font-semibold text-sm transition-smooth shadow-elevated flex items-center gap-2.5 focus-gold"
              style={{
                letterSpacing: "0.04em",
                boxShadow: "0 6px 28px oklch(0.72 0.16 54 / 0.3)",
              }}
              data-ocid="hero-cta-portfolio"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
            <motion.button
              type="button"
              onClick={scrollToContact}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-9 py-4 rounded-sm border-gold text-foreground font-body font-medium text-sm transition-smooth hover:text-accent hover:bg-accent/8 flex items-center gap-2.5 focus-gold"
              style={{ letterSpacing: "0.04em" }}
              data-ocid="hero-cta-contact"
            >
              Contact Studio
            </motion.button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.15 }}
            className="inline-grid grid-cols-3 overflow-hidden rounded-xl"
            style={{
              border: "1px solid oklch(0.72 0.16 54 / 0.18)",
              background: "oklch(0.09 0 0 / 0.9)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
            data-ocid="stats-bar"
          >
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} delay={i * 0.08} />
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        >
          <div
            className="w-px h-10 animate-pulse"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.72 0.16 54 / 0.5), transparent)",
            }}
          />
          <span
            className="text-label text-muted-foreground/30"
            style={{ fontSize: "0.55rem", letterSpacing: "0.42em" }}
          >
            SCROLL
          </span>
        </motion.div>
      </section>

      {/* ══ SERVICES ══════════════════════════════════════════════════════ */}
      <ServicesSection />

      {/* ══ CREATIVE PHILOSOPHY (About) ══════════════════════════════════ */}
      <section
        id="about"
        className="section-pad relative overflow-hidden"
        style={{ background: "oklch(0.06 0 0)" }}
        data-ocid="philosophy-section"
      >
        {/* Ambient light */}
        <div
          className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.16 54 / 0.05) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.21, 1, 0.81, 1] }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <div
                className="h-px w-12"
                style={{
                  background:
                    "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))",
                }}
              />
              <span className="text-label text-accent tracking-[0.2em]">
                Our Philosophy
              </span>
              <div
                className="h-px w-12"
                style={{
                  background:
                    "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))",
                }}
              />
            </div>
            <h2 className="text-display text-foreground">
              The Craft{" "}
              <em className="gold-accent not-italic font-display italic">
                Behind the Lens
              </em>
            </h2>
          </motion.div>

          {/* 2-column layout */}
          <div className="grid md:grid-cols-2 gap-14 items-start mb-16">
            {/* Left — brand story */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, ease: [0.21, 1, 0.81, 1] }}
              className="relative"
            >
              {/* Large gold quote mark */}
              <div
                className="absolute -top-4 -left-2 font-display italic leading-none select-none pointer-events-none"
                style={{
                  fontSize: "7rem",
                  color: "oklch(0.72 0.16 54 / 0.18)",
                  lineHeight: 1,
                }}
                aria-hidden="true"
              >
                "
              </div>
              <div className="relative pt-10 pl-2">
                <p
                  className="text-base leading-relaxed mb-5"
                  style={{ color: "oklch(0.78 0 0)" }}
                >
                  At Aurex Studio, we don't just cut clips; we{" "}
                  <span className="text-accent font-semibold">
                    engineer visual experiences
                  </span>{" "}
                  that demand attention. In a world saturated with content, our
                  mission is to ensure your brand doesn't just blend in, but
                  stands out with clinical precision and cinematic flair.
                </p>
                <p
                  className="text-base leading-relaxed mb-5"
                  style={{ color: "oklch(0.78 0 0)" }}
                >
                  We specialize in high-retention storytelling, blending
                  fast-paced editing with deep emotional resonance to keep your
                  audience hooked from the first frame to the very last second.
                </p>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "oklch(0.78 0 0)" }}
                >
                  Whether it's a high-energy social media reel, a professional
                  brand film, or a long-form YouTube masterpiece, we treat{" "}
                  <span className="text-accent font-semibold">
                    every pixel with the respect it deserves.
                  </span>
                </p>
              </div>
            </motion.div>

            {/* Right — tool cards */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, ease: [0.21, 1, 0.81, 1] }}
              className="flex flex-col gap-4"
            >
              {TOOLS.map((tool, i) => (
                <motion.div
                  key={tool.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.5,
                    ease: [0.21, 1, 0.81, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group flex items-start gap-5 p-5 rounded-xl transition-smooth cursor-default"
                  style={{
                    background: "oklch(0.10 0 0 / 0.85)",
                    border: "1px solid oklch(0.72 0.16 54 / 0.12)",
                    backdropFilter: "blur(20px)",
                    transition:
                      "border-color 0.35s ease, box-shadow 0.35s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "oklch(0.72 0.16 54 / 0.4)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 8px 32px oklch(0.72 0.16 54 / 0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "oklch(0.72 0.16 54 / 0.12)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "none";
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: "oklch(0.72 0.16 54 / 0.1)",
                      border: "1px solid oklch(0.72 0.16 54 / 0.25)",
                    }}
                  >
                    <tool.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-display italic text-base text-foreground mb-1 group-hover:text-accent transition-colors-smooth">
                      {tool.title}
                    </div>
                    <div
                      className="text-sm leading-relaxed"
                      style={{ color: "oklch(0.55 0 0)" }}
                    >
                      {tool.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.21, 1, 0.81, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <div
              className="h-px w-full mb-10"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.25), transparent)",
              }}
            />
            <p
              className="font-display italic text-xl md:text-2xl leading-relaxed"
              style={{ color: "oklch(0.82 0 0)" }}
            >
              We combine <span className="text-accent">technical mastery</span>{" "}
              with a deep understanding of digital trends, making us the
              ultimate partner for creators who refuse to settle for anything
              less than perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══ FEATURED WORK ═════════════════════════════════════════════════ */}
      <section
        id="featured-work"
        className="section-pad"
        style={{ background: "oklch(0.09 0 0)" }}
        data-ocid="featured-work-section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.21, 1, 0.81, 1] }}
            className="text-center mb-6"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <div
                className="h-px w-12"
                style={{
                  background:
                    "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))",
                }}
              />
              <span className="text-label text-accent tracking-[0.2em]">
                Our Portfolio
              </span>
              <div
                className="h-px w-12"
                style={{
                  background:
                    "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))",
                }}
              />
            </div>
            <h2 className="text-display text-foreground mb-3">
              Featured{" "}
              <em className="gold-accent not-italic font-display italic">
                Work
              </em>
            </h2>
            <p className="text-subheader max-w-lg mx-auto">
              A curated selection of our finest cinematic projects
            </p>
          </motion.div>

          <div className="flex justify-end mb-8">
            <Link
              to="/portfolio"
              className="group flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-accent transition-colors-smooth"
              data-ocid="featured-view-all"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {isLoading
              ? [0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl animate-pulse"
                    style={{ border: "1px solid oklch(0.72 0.16 54 / 0.15)" }}
                  >
                    <div
                      className="aspect-video"
                      style={{ background: "oklch(0.12 0 0)" }}
                    />
                  </div>
                ))
              : featuredProjects.length > 0
                ? featuredProjects.map((p, i) => (
                    <ProjectCard key={p.id.toString()} project={p} index={i} />
                  ))
                : STATIC_PROJECTS.map((p, i) => (
                    <ProjectCard key={p.title} project={p} index={i} />
                  ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mt-10 text-center"
          >
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-sm border-gold text-foreground font-body font-medium text-sm transition-smooth hover:bg-accent/10 hover:text-accent focus-gold"
              data-ocid="portfolio-cta"
            >
              Explore Full Portfolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══════════════════════════════════════════════════ */}
      <TestimonialsCarousel />

      {/* ══ CONTACT CTA ════════════════════════════════════════════════════ */}
      <section
        id="contact-cta"
        className="section-pad relative overflow-hidden grain-overlay"
        style={{ background: "oklch(0.06 0 0)" }}
        data-ocid="contact-section"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full pointer-events-none"
          style={{
            background: "oklch(0.72 0.16 54 / 0.04)",
            filter: "blur(80px)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55, ease: [0.21, 1, 0.81, 1] }}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div
                className="h-px w-12"
                style={{
                  background:
                    "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.7))",
                }}
              />
              <span className="text-label text-accent tracking-[0.2em]">
                Let's Create Together
              </span>
              <div
                className="h-px w-12"
                style={{
                  background:
                    "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))",
                }}
              />
            </div>
            <h2 className="text-display text-foreground mb-5">
              Ready to Elevate{" "}
              <em className="gold-accent not-italic font-display italic">
                Your Vision?
              </em>
            </h2>
            <p className="text-subheader mb-10 max-w-xl mx-auto">
              Reach out via WhatsApp, email, or Instagram. We respond within
              hours and deliver projects that genuinely impress.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <motion.a
                href="https://wa.me/918303403819"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group px-9 py-4 rounded-sm bg-accent text-accent-foreground font-body font-semibold text-sm transition-smooth hover:bg-accent/90 shadow-elevated flex items-center gap-2.5 focus-gold"
                data-ocid="contact-whatsapp"
                style={{
                  letterSpacing: "0.04em",
                  boxShadow: "0 6px 28px oklch(0.72 0.16 54 / 0.28)",
                }}
              >
                WhatsApp Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </motion.a>
              <motion.a
                href="mailto:official.aurexstudio@gmail.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-9 py-4 rounded-sm border-gold text-foreground font-body font-medium text-sm transition-smooth hover:bg-accent/10 hover:text-accent focus-gold"
                data-ocid="contact-email"
                style={{ letterSpacing: "0.04em" }}
              >
                Send an Email
              </motion.a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
              {[
                { label: "WhatsApp / Call", value: "+91 8303403819" },
                { label: "Email", value: "official.aurexstudio@gmail.com" },
                { label: "Instagram", value: "@official.aurexstudio" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl p-4"
                  style={{
                    background: "oklch(0.09 0 0)",
                    border: "1px solid oklch(0.72 0.16 54 / 0.15)",
                  }}
                >
                  <div className="text-label text-muted-foreground mb-1.5">
                    {item.label}
                  </div>
                  <div className="text-sm text-foreground/90 break-all">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <p
              className="text-label text-muted-foreground/35 mt-8"
              style={{ fontSize: "0.62rem", letterSpacing: "0.12em" }}
            >
              📍 NEAR KHADIM RASOOL · LOHA MANDI · BRAHMNIPURA · BAHRAICH UP
              271801 · OPEN UNTIL 8:30 PM
            </p>
          </motion.div>
        </div>
      </section>

      {/* Chat Widget */}
      <ChatWidget />
    </Layout>
  );
}

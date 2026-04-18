import { Layout } from "@/components/Layout";
import { useProjects } from "@/hooks/useProjects";
import type { Project, ProjectCategory } from "@/types";
import { Film, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";

// ─── Category mapping ───────────────────────────────────────────────────────

type FilterCategory = "All" | "Reels" | "YouTube" | "Ads" | "Wedding";

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: "All", label: "All Work" },
  { id: "Reels", label: "Reels" },
  { id: "YouTube", label: "YouTube" },
  { id: "Ads", label: "Ads" },
  { id: "Wedding", label: "Wedding" },
];

const CATEGORY_MAP: Record<string, FilterCategory> = {
  "Cinematic Reel": "Reels",
  "Brand Film": "Reels",
  Advertisement: "Ads",
  YouTube: "YouTube",
  Wedding: "Wedding",
};

// ─── Sample projects — real Aurex Studio reels ──────────────────────────────

interface PlaceholderProject {
  id: number;
  title: string;
  category: ProjectCategory;
  filterCategory: FilterCategory;
  description: string;
  client: string;
  videoUrl: string;
  featured?: boolean;
}

const SAMPLE_PROJECTS: PlaceholderProject[] = [
  {
    id: 1,
    title: "Cinematic Reel",
    category: "Cinematic Reel",
    filterCategory: "Reels",
    description:
      "A signature Aurex Studio cinematic reel — precision cuts, rich color grading, and rhythm-driven storytelling that captivates every viewer.",
    client: "Aurex Studio",
    videoUrl: "/assets/videos/reel-1.mp4",
    featured: true,
  },
  {
    id: 2,
    title: "Brand Highlights",
    category: "Cinematic Reel",
    filterCategory: "Reels",
    description:
      "Bold brand identity brought to life through dynamic motion, cinematic pacing, and a visual language crafted for modern audiences.",
    client: "Aurex Studio",
    videoUrl: "/assets/videos/reel-2.mp4",
    featured: true,
  },
  {
    id: 3,
    title: "Creative Edit",
    category: "Cinematic Reel",
    filterCategory: "Reels",
    description:
      "Inventive, high-impact editing with expressive transitions, vivid grade, and the kind of visual energy that stops the scroll.",
    client: "Aurex Studio",
    videoUrl: "/assets/videos/reel-3.mp4",
    featured: true,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function isLocalVideo(url: string): boolean {
  return url.startsWith("/assets/");
}

function getEmbedUrl(raw: string): string | null {
  if (!raw) return null;
  if (isLocalVideo(raw)) return null; // handled separately as <video>
  // Already an embed URL
  if (raw.includes("/embed/") || raw.includes("player.vimeo.com")) return raw;
  // YouTube watch URL
  const ytMatch = raw.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  // Vimeo
  const vimeoMatch = raw.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch)
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  return null;
}

function getYtThumbnail(embedUrl: string): string | null {
  const match = embedUrl.match(/embed\/([A-Za-z0-9_-]{11})/);
  if (match) return `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`;
  return null;
}

// ─── Video Modal ─────────────────────────────────────────────────────────────

function VideoModal({
  videoUrl,
  title,
  onClose,
}: {
  videoUrl: string;
  title: string;
  onClose: () => void;
}) {
  const local = isLocalVideo(videoUrl);
  const embedUrl = local ? null : getEmbedUrl(videoUrl);
  const autoplayUrl = embedUrl
    ? `${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1`
    : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: "oklch(0.04 0 0 / 0.97)" }}
      aria-modal="true"
      aria-label={`Video: ${title}`}
      data-ocid="video-modal"
    >
      {/* Backdrop click */}
      <button
        type="button"
        className="absolute inset-0 w-full h-full cursor-default"
        onClick={onClose}
        aria-label="Close modal"
        tabIndex={-1}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl surface-elevated overflow-hidden"
      >
        {/* Modal header */}
        <div
          className="flex items-center justify-between px-5 py-3 border-b"
          style={{ borderColor: "oklch(0.22 0 0 / 0.6)" }}
        >
          <h3 className="font-display italic text-lg text-foreground truncate">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="ml-4 shrink-0 w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors-smooth focus-gold rounded-sm"
            aria-label="Close video"
            data-ocid="modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video frame */}
        {local ? (
          <div className="aspect-video bg-black">
            <video
              src={videoUrl}
              className="w-full h-full"
              controls
              autoPlay
              playsInline
              title={title}
            >
              <track kind="captions" />
            </video>
          </div>
        ) : autoplayUrl ? (
          <div className="aspect-video">
            <iframe
              src={autoplayUrl}
              className="w-full h-full"
              allowFullScreen
              allow="autoplay; encrypted-media; picture-in-picture"
              title={title}
              loading="lazy"
            />
          </div>
        ) : (
          <div className="aspect-video flex items-center justify-center bg-muted/10">
            <div className="text-center">
              <Film className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
              <p className="text-muted-foreground text-sm">
                Preview unavailable
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

type AnyProject = Project | PlaceholderProject;

function isBackendProject(p: AnyProject): p is Project {
  return "videoUrl" in p && "clientName" in p;
}

function ProjectCard({
  project,
  index,
  onPlay,
}: {
  project: AnyProject;
  index: number;
  onPlay: (url: string, title: string) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const hovered = useRef(false);

  const title = project.title;
  const category = project.category;
  const description = project.description;
  const client = isBackendProject(project)
    ? project.clientName
    : (project as PlaceholderProject).client;
  const rawVideoUrl = isBackendProject(project)
    ? project.videoUrl
    : (project as PlaceholderProject).videoUrl;
  const backendThumb = isBackendProject(project)
    ? project.thumbnailUrl
    : undefined;

  const embedUrl = isLocalVideo(rawVideoUrl) ? null : getEmbedUrl(rawVideoUrl);
  const ytThumb = embedUrl ? getYtThumbnail(embedUrl) : null;
  const thumbnail = backendThumb || ytThumb;

  const handlePlay = useCallback(() => {
    onPlay(rawVideoUrl, title);
  }, [rawVideoUrl, title, onPlay]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group surface-elevated overflow-hidden gold-shimmer flex flex-col"
      data-ocid="portfolio-card"
    >
      {/* Thumbnail / preview area */}
      <button
        type="button"
        className="relative aspect-video w-full overflow-hidden cursor-pointer shrink-0 bg-muted/20 focus-gold"
        onClick={handlePlay}
        aria-label={`Play ${title}`}
        onMouseEnter={() => {
          hovered.current = true;
        }}
        onMouseLeave={() => {
          hovered.current = false;
        }}
      >
        {thumbnail && !imgError ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : isLocalVideo(rawVideoUrl) ? (
          /* Cinematic dark preview frame for local MP4s */
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-3 transition-transform duration-700 group-hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.09 0.01 260) 0%, oklch(0.07 0 0) 60%, oklch(0.10 0.02 54) 100%)",
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center border"
              style={{
                background: "oklch(0.07 0 0 / 0.6)",
                borderColor: "oklch(0.72 0.16 54 / 0.35)",
              }}
            >
              <Film
                className="w-7 h-7"
                style={{ color: "oklch(0.72 0.16 54 / 0.8)" }}
              />
            </div>
            <span
              className="text-xs font-body tracking-widest uppercase"
              style={{ color: "oklch(0.72 0.16 54 / 0.5)" }}
            >
              Aurex Studio
            </span>
          </div>
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "oklch(0.10 0 0)" }}
          >
            <Film className="w-10 h-10 text-muted-foreground/20" />
          </div>
        )}

        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Category badge */}
        <span
          className="absolute top-3 left-3 text-xs font-body font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm"
          style={{
            background: "oklch(0.07 0 0 / 0.85)",
            color: "oklch(0.72 0.16 54)",
          }}
        >
          {category}
        </span>

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center border-gold-glow transition-all duration-300 group-hover:scale-110"
            style={{
              background: "oklch(0.07 0 0 / 0.75)",
              backdropFilter: "blur(8px)",
            }}
          >
            <Play
              className="w-5 h-5 ml-0.5"
              style={{ color: "oklch(0.72 0.16 54)" }}
            />
          </div>
        </div>
      </button>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <button
          type="button"
          onClick={handlePlay}
          className="font-display italic text-xl text-left text-foreground hover:text-accent transition-colors-smooth leading-snug focus-gold rounded-sm"
          data-ocid="card-title"
        >
          {title}
        </button>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed flex-1">
          {description}
        </p>
        <div
          className="flex items-center justify-between pt-1 border-t"
          style={{ borderColor: "oklch(var(--border) / 0.3)" }}
        >
          <span className="text-xs text-muted-foreground/50 truncate min-w-0 mr-3">
            {client}
          </span>
          <button
            type="button"
            onClick={handlePlay}
            className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline underline-offset-2 focus-gold rounded-sm"
            data-ocid="card-watch"
            aria-label={`Watch ${title}`}
          >
            <Play className="w-3 h-3" />
            Watch
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="surface-elevated overflow-hidden animate-pulse">
      <div className="aspect-video bg-muted/30" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-muted/30 rounded w-3/4" />
        <div className="h-3 bg-muted/20 rounded w-full" />
        <div className="h-3 bg-muted/20 rounded w-5/6" />
        <div className="h-px bg-muted/20 rounded" />
        <div className="flex justify-between">
          <div className="h-3 bg-muted/20 rounded w-1/3" />
          <div className="h-3 bg-muted/20 rounded w-12" />
        </div>
      </div>
    </div>
  );
}

const SK_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [activeVideo, setActiveVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const { data: backendProjects, isLoading } = useProjects();

  const hasBackend = backendProjects && backendProjects.length > 0;
  const source: AnyProject[] = hasBackend ? backendProjects : SAMPLE_PROJECTS;

  const filtered: AnyProject[] =
    activeFilter === "All"
      ? source
      : source.filter((p) => {
          if (isBackendProject(p)) {
            return (
              CATEGORY_MAP[p.category] === activeFilter ||
              p.category === activeFilter
            );
          }
          return (p as PlaceholderProject).filterCategory === activeFilter;
        });

  const handlePlay = useCallback((url: string, title: string) => {
    setActiveVideo({ url, title });
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-background pt-24 pb-20">
        {/* ── Page header ── */}
        <section className="max-w-7xl mx-auto px-6 pt-8 pb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gold-line inline-block mb-5">
              <span className="text-label text-accent tracking-widest">
                Our Portfolio
              </span>
            </div>
            <h1 className="text-display text-foreground mb-5 max-w-2xl">
              Where Every Frame <em className="gold-accent">Tells a Story</em>
            </h1>
            <p className="text-subheader max-w-xl">
              A curated selection of Aurex Studio's finest edits — crafted with
              obsessive attention to rhythm, color, and cinematic storytelling.
            </p>

            {/* Stats strip */}
            <motion.div
              className="mt-10 flex flex-wrap gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              {[
                { value: "10K+", label: "Projects Delivered" },
                { value: "8+ yrs", label: "Of Expertise" },
                { value: "500+", label: "Regular Clients" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span
                    className="font-display italic text-3xl"
                    style={{ color: "oklch(0.72 0.16 54)" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground font-body tracking-wider uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ── Filter tabs ── */}
        <div
          className="sticky top-16 z-30 bg-card border-y"
          style={{ borderColor: "oklch(var(--border) / 0.4)" }}
          data-ocid="portfolio-filter"
        >
          <div className="max-w-7xl mx-auto px-6 py-0">
            <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className="relative px-5 py-4 text-sm font-body font-medium whitespace-nowrap transition-colors-smooth focus-gold shrink-0"
                    style={{
                      color: isActive
                        ? "oklch(0.72 0.16 54)"
                        : "oklch(0.52 0 0)",
                    }}
                    data-ocid={`filter-${tab.id.toLowerCase()}`}
                    aria-pressed={isActive}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.div
                        layoutId="filter-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5"
                        style={{ background: "oklch(0.72 0.16 54)" }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 40,
                        }}
                      />
                    )}
                  </button>
                );
              })}

              <span className="ml-auto shrink-0 text-xs text-muted-foreground/40 pr-2 font-body">
                {filtered.length}{" "}
                {filtered.length === 1 ? "project" : "projects"}
              </span>
            </div>
          </div>
        </div>

        {/* ── Grid ── */}
        <section className="max-w-7xl mx-auto px-6 pt-10">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SK_KEYS.map((k) => (
                <SkeletonCard key={k} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-28 text-center"
              data-ocid="portfolio-empty"
            >
              <Film className="w-14 h-14 mx-auto mb-5 text-muted-foreground/20" />
              <h3 className="font-display italic text-2xl text-foreground mb-2">
                No projects in this category yet
              </h3>
              <p className="text-muted-foreground text-sm">
                We're constantly growing — check back soon.
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((project, idx) => (
                  <ProjectCard
                    key={
                      isBackendProject(project)
                        ? project.id.toString()
                        : (project as PlaceholderProject).id
                    }
                    project={project}
                    index={idx}
                    onPlay={handlePlay}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </section>

        {/* ── CTA strip ── */}
        <motion.section
          className="max-w-7xl mx-auto px-6 mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div
            className="rounded-xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border"
            style={{
              background: "oklch(0.10 0 0)",
              borderColor: "oklch(0.72 0.16 54 / 0.2)",
            }}
          >
            <div>
              <h2 className="font-display italic text-2xl md:text-3xl text-foreground mb-2">
                Ready to elevate your <em className="gold-accent">content?</em>
              </h2>
              <p className="text-muted-foreground text-sm max-w-md">
                DM us on Instagram or WhatsApp to discuss your project. We
                respond within the hour.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a
                href="https://instagram.com/official.aurexstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-sm text-sm font-semibold border transition-smooth hover:border-accent/60 hover:text-accent"
                style={{
                  borderColor: "oklch(0.22 0 0)",
                  color: "oklch(0.96 0 0)",
                }}
                data-ocid="cta-instagram"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/918303403819"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-sm text-sm font-semibold transition-smooth"
                style={{
                  background: "oklch(0.72 0.16 54)",
                  color: "oklch(0.07 0 0)",
                }}
                data-ocid="cta-whatsapp"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.section>
      </div>

      {/* ── Video modal ── */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal
            key="video-modal"
            videoUrl={activeVideo.url}
            title={activeVideo.title}
            onClose={() => setActiveVideo(null)}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}

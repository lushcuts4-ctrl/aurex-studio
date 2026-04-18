import { r as reactExports, j as jsxRuntimeExports } from "./index-ZBUK4wVs.js";
import { L as Layout, P as Play } from "./Layout-CGPnwd2e.js";
import { u as useProjects, X } from "./useProjects-BemaTbFB.js";
import { m as motion, F as Film, A as AnimatePresence } from "./proxy-CaE__vzk.js";
const FILTER_TABS = [
  { id: "All", label: "All Work" },
  { id: "Reels", label: "Reels" },
  { id: "YouTube", label: "YouTube" },
  { id: "Ads", label: "Ads" },
  { id: "Wedding", label: "Wedding" }
];
const CATEGORY_MAP = {
  "Cinematic Reel": "Reels",
  "Brand Film": "Reels",
  Advertisement: "Ads",
  YouTube: "YouTube",
  Wedding: "Wedding"
};
const SAMPLE_PROJECTS = [
  {
    id: 1,
    title: "Cinematic Reel",
    category: "Cinematic Reel",
    filterCategory: "Reels",
    description: "A signature Aurex Studio cinematic reel — precision cuts, rich color grading, and rhythm-driven storytelling that captivates every viewer.",
    client: "Aurex Studio",
    videoUrl: "/assets/videos/reel-1.mp4",
    featured: true
  },
  {
    id: 2,
    title: "Brand Highlights",
    category: "Cinematic Reel",
    filterCategory: "Reels",
    description: "Bold brand identity brought to life through dynamic motion, cinematic pacing, and a visual language crafted for modern audiences.",
    client: "Aurex Studio",
    videoUrl: "/assets/videos/reel-2.mp4",
    featured: true
  },
  {
    id: 3,
    title: "Creative Edit",
    category: "Cinematic Reel",
    filterCategory: "Reels",
    description: "Inventive, high-impact editing with expressive transitions, vivid grade, and the kind of visual energy that stops the scroll.",
    client: "Aurex Studio",
    videoUrl: "/assets/videos/reel-3.mp4",
    featured: true
  }
];
function isLocalVideo(url) {
  return url.startsWith("/assets/");
}
function getEmbedUrl(raw) {
  if (!raw) return null;
  if (isLocalVideo(raw)) return null;
  if (raw.includes("/embed/") || raw.includes("player.vimeo.com")) return raw;
  const ytMatch = raw.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = raw.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch)
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  return null;
}
function getYtThumbnail(embedUrl) {
  const match = embedUrl.match(/embed\/([A-Za-z0-9_-]{11})/);
  if (match) return `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`;
  return null;
}
function VideoModal({
  videoUrl,
  title,
  onClose
}) {
  const local = isLocalVideo(videoUrl);
  const embedUrl = local ? null : getEmbedUrl(videoUrl);
  const autoplayUrl = embedUrl ? `${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.25 },
      className: "fixed inset-0 z-[60] flex items-center justify-center p-4",
      style: { background: "oklch(0.04 0 0 / 0.97)" },
      "aria-modal": "true",
      "aria-label": `Video: ${title}`,
      "data-ocid": "video-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute inset-0 w-full h-full cursor-default",
            onClick: onClose,
            "aria-label": "Close modal",
            tabIndex: -1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95, y: 16 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95, y: 16 },
            transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            className: "relative z-10 w-full max-w-5xl surface-elevated overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-5 py-3 border-b",
                  style: { borderColor: "oklch(0.22 0 0 / 0.6)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-lg text-foreground truncate", children: title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        className: "ml-4 shrink-0 w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors-smooth focus-gold rounded-sm",
                        "aria-label": "Close video",
                        "data-ocid": "modal-close",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                      }
                    )
                  ]
                }
              ),
              local ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "video",
                {
                  src: videoUrl,
                  className: "w-full h-full",
                  controls: true,
                  autoPlay: true,
                  playsInline: true,
                  title,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("track", { kind: "captions" })
                }
              ) }) : autoplayUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "iframe",
                {
                  src: autoplayUrl,
                  className: "w-full h-full",
                  allowFullScreen: true,
                  allow: "autoplay; encrypted-media; picture-in-picture",
                  title,
                  loading: "lazy"
                }
              ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video flex items-center justify-center bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-12 h-12 mx-auto mb-3 text-muted-foreground/30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Preview unavailable" })
              ] }) })
            ]
          }
        )
      ]
    }
  );
}
function isBackendProject(p) {
  return "videoUrl" in p && "clientName" in p;
}
function ProjectCard({
  project,
  index,
  onPlay
}) {
  const [imgError, setImgError] = reactExports.useState(false);
  const hovered = reactExports.useRef(false);
  const title = project.title;
  const category = project.category;
  const description = project.description;
  const client = isBackendProject(project) ? project.clientName : project.client;
  const rawVideoUrl = isBackendProject(project) ? project.videoUrl : project.videoUrl;
  const backendThumb = isBackendProject(project) ? project.thumbnailUrl : void 0;
  const embedUrl = isLocalVideo(rawVideoUrl) ? null : getEmbedUrl(rawVideoUrl);
  const ytThumb = embedUrl ? getYtThumbnail(embedUrl) : null;
  const thumbnail = backendThumb || ytThumb;
  const handlePlay = reactExports.useCallback(() => {
    onPlay(rawVideoUrl, title);
  }, [rawVideoUrl, title, onPlay]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-60px" },
      transition: {
        duration: 0.55,
        delay: index % 3 * 0.1,
        ease: [0.22, 1, 0.36, 1]
      },
      className: "group surface-elevated overflow-hidden gold-shimmer flex flex-col",
      "data-ocid": "portfolio-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "relative aspect-video w-full overflow-hidden cursor-pointer shrink-0 bg-muted/20 focus-gold",
            onClick: handlePlay,
            "aria-label": `Play ${title}`,
            onMouseEnter: () => {
              hovered.current = true;
            },
            onMouseLeave: () => {
              hovered.current = false;
            },
            children: [
              thumbnail && !imgError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: thumbnail,
                  alt: title,
                  className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
                  onError: () => setImgError(true),
                  loading: "lazy"
                }
              ) : isLocalVideo(rawVideoUrl) ? (
                /* Cinematic dark preview frame for local MP4s */
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "w-full h-full flex flex-col items-center justify-center gap-3 transition-transform duration-700 group-hover:scale-105",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.09 0.01 260) 0%, oklch(0.07 0 0) 60%, oklch(0.10 0.02 54) 100%)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-16 h-16 rounded-full flex items-center justify-center border",
                          style: {
                            background: "oklch(0.07 0 0 / 0.6)",
                            borderColor: "oklch(0.72 0.16 54 / 0.35)"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Film,
                            {
                              className: "w-7 h-7",
                              style: { color: "oklch(0.72 0.16 54 / 0.8)" }
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs font-body tracking-widest uppercase",
                          style: { color: "oklch(0.72 0.16 54 / 0.5)" },
                          children: "Aurex Studio"
                        }
                      )
                    ]
                  }
                )
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full h-full flex items-center justify-center",
                  style: { background: "oklch(0.10 0 0)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-10 h-10 text-muted-foreground/20" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "absolute top-3 left-3 text-xs font-body font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm",
                  style: {
                    background: "oklch(0.07 0 0 / 0.85)",
                    color: "oklch(0.72 0.16 54)"
                  },
                  children: category
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-14 h-14 rounded-full flex items-center justify-center border-gold-glow transition-all duration-300 group-hover:scale-110",
                  style: {
                    background: "oklch(0.07 0 0 / 0.75)",
                    backdropFilter: "blur(8px)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Play,
                    {
                      className: "w-5 h-5 ml-0.5",
                      style: { color: "oklch(0.72 0.16 54)" }
                    }
                  )
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-2 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handlePlay,
              className: "font-display italic text-xl text-left text-foreground hover:text-accent transition-colors-smooth leading-snug focus-gold rounded-sm",
              "data-ocid": "card-title",
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 leading-relaxed flex-1", children: description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between pt-1 border-t",
              style: { borderColor: "oklch(var(--border) / 0.3)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/50 truncate min-w-0 mr-3", children: client }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handlePlay,
                    className: "shrink-0 flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline underline-offset-2 focus-gold rounded-sm",
                    "data-ocid": "card-watch",
                    "aria-label": `Watch ${title}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3 h-3" }),
                      "Watch"
                    ]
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
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-elevated overflow-hidden animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted/30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 bg-muted/30 rounded w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted/20 rounded w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted/20 rounded w-5/6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-muted/20 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted/20 rounded w-1/3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted/20 rounded w-12" })
      ] })
    ] })
  ] });
}
const SK_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];
function Portfolio() {
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [activeVideo, setActiveVideo] = reactExports.useState(null);
  const { data: backendProjects, isLoading } = useProjects();
  const hasBackend = backendProjects && backendProjects.length > 0;
  const source = hasBackend ? backendProjects : SAMPLE_PROJECTS;
  const filtered = activeFilter === "All" ? source : source.filter((p) => {
    if (isBackendProject(p)) {
      return CATEGORY_MAP[p.category] === activeFilter || p.category === activeFilter;
    }
    return p.filterCategory === activeFilter;
  });
  const handlePlay = reactExports.useCallback((url, title) => {
    setActiveVideo({ url, title });
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background pt-24 pb-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-7xl mx-auto px-6 pt-8 pb-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-line inline-block mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-accent tracking-widest", children: "Our Portfolio" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-display text-foreground mb-5 max-w-2xl", children: [
              "Where Every Frame ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent", children: "Tells a Story" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-subheader max-w-xl", children: "A curated selection of Aurex Studio's finest edits — crafted with obsessive attention to rhythm, color, and cinematic storytelling." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "mt-10 flex flex-wrap gap-8",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.6, delay: 0.25 },
                children: [
                  { value: "10K+", label: "Projects Delivered" },
                  { value: "8+ yrs", label: "Of Expertise" },
                  { value: "500+", label: "Regular Clients" }
                ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-display italic text-3xl",
                      style: { color: "oklch(0.72 0.16 54)" },
                      children: stat.value
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body tracking-wider uppercase", children: stat.label })
                ] }, stat.label))
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "sticky top-16 z-30 bg-card border-y",
          style: { borderColor: "oklch(var(--border) / 0.4)" },
          "data-ocid": "portfolio-filter",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 py-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0 overflow-x-auto scrollbar-none", children: [
            FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveFilter(tab.id),
                  className: "relative px-5 py-4 text-sm font-body font-medium whitespace-nowrap transition-colors-smooth focus-gold shrink-0",
                  style: {
                    color: isActive ? "oklch(0.72 0.16 54)" : "oklch(0.52 0 0)"
                  },
                  "data-ocid": `filter-${tab.id.toLowerCase()}`,
                  "aria-pressed": isActive,
                  children: [
                    tab.label,
                    isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        layoutId: "filter-underline",
                        className: "absolute bottom-0 left-0 right-0 h-0.5",
                        style: { background: "oklch(0.72 0.16 54)" },
                        transition: {
                          type: "spring",
                          stiffness: 500,
                          damping: 40
                        }
                      }
                    )
                  ]
                },
                tab.id
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto shrink-0 text-xs text-muted-foreground/40 pr-2 font-body", children: [
              filtered.length,
              " ",
              filtered.length === 1 ? "project" : "projects"
            ] })
          ] }) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-7xl mx-auto px-6 pt-10", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: SK_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          className: "py-28 text-center",
          "data-ocid": "portfolio-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Film, { className: "w-14 h-14 mx-auto mb-5 text-muted-foreground/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-2xl text-foreground mb-2", children: "No projects in this category yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "We're constantly growing — check back soon." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.25 },
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          children: filtered.map((project, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProjectCard,
            {
              project,
              index: idx,
              onPlay: handlePlay
            },
            isBackendProject(project) ? project.id.toString() : project.id
          ))
        },
        activeFilter
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          className: "max-w-7xl mx-auto px-6 mt-20",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.55 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border",
              style: {
                background: "oklch(0.10 0 0)",
                borderColor: "oklch(0.72 0.16 54 / 0.2)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display italic text-2xl md:text-3xl text-foreground mb-2", children: [
                    "Ready to elevate your ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "gold-accent", children: "content?" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-md", children: "DM us on Instagram or WhatsApp to discuss your project. We respond within the hour." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://instagram.com/official.aurexstudio",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "px-5 py-2.5 rounded-sm text-sm font-semibold border transition-smooth hover:border-accent/60 hover:text-accent",
                      style: {
                        borderColor: "oklch(0.22 0 0)",
                        color: "oklch(0.96 0 0)"
                      },
                      "data-ocid": "cta-instagram",
                      children: "Instagram"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://wa.me/918303403819",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "px-5 py-2.5 rounded-sm text-sm font-semibold transition-smooth",
                      style: {
                        background: "oklch(0.72 0.16 54)",
                        color: "oklch(0.07 0 0)"
                      },
                      "data-ocid": "cta-whatsapp",
                      children: "WhatsApp Us"
                    }
                  )
                ] })
              ]
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: activeVideo && /* @__PURE__ */ jsxRuntimeExports.jsx(
      VideoModal,
      {
        videoUrl: activeVideo.url,
        title: activeVideo.title,
        onClose: () => setActiveVideo(null)
      },
      "video-modal"
    ) })
  ] });
}
export {
  Portfolio as default
};

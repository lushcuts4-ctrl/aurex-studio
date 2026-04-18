import {
  Clapperboard,
  Film,
  Heart,
  type LucideIcon,
  TrendingUp,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";

interface ServiceCard {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string | null;
  delay: number;
}

const SERVICES: ServiceCard[] = [
  {
    icon: Film,
    title: "Cinematic Reels",
    description:
      "Short-form cinematic edits built for social media impact — Instagram reels, brand stories, and visual narratives with film-grade color grading that stop the scroll.",
    tag: "Most Popular",
    delay: 0,
  },
  {
    icon: Youtube,
    title: "YouTube Content",
    description:
      "Long-form editing engineered for retention — vlogs, intros, channel branding, and documentaries that keep viewers watching from start to finish.",
    tag: null,
    delay: 0.08,
  },
  {
    icon: TrendingUp,
    title: "High-Converting Ads",
    description:
      "Performance-driven advertisement edits for brands and influencers. Each cut, transition, and color grade is calibrated to convert viewers into customers.",
    tag: "High Impact",
    delay: 0.16,
  },
  {
    icon: Heart,
    title: "Wedding Cinematic Edits",
    description:
      "Timeless wedding films crafted with emotional depth and cinematic storytelling — preserving every moment as a masterpiece. Available on request.",
    tag: "On Request",
    delay: 0.24,
  },
];

function ServiceIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <div className="relative w-14 h-14 flex items-center justify-center mb-6">
      {/* Outer ring */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.72 0.16 54 / 0.15), oklch(0.72 0.16 54 / 0.03))",
          border: "1px solid oklch(0.72 0.16 54 / 0.25)",
        }}
      />
      {/* Inner glow */}
      <div
        className="absolute inset-2 rounded-lg"
        style={{ background: "oklch(0.72 0.16 54 / 0.06)" }}
      />
      <Icon className="relative z-10 w-5 h-5 text-accent" />
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="section-pad relative overflow-hidden"
      style={{ background: "oklch(0.09 0 0)" }}
      data-ocid="services-section"
    >
      {/* Ambient glow top-left */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.16 54 / 0.06) 0%, transparent 70%)",
        }}
      />
      {/* Ambient glow bottom-right */}
      <div
        className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.16 54 / 0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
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
              Our Craft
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
            What We{" "}
            <em className="gold-accent not-italic font-display italic">
              Create
            </em>
          </h2>
          <p className="text-subheader max-w-xl mx-auto">
            Every format mastered. Every story told with cinematic precision and
            an obsessive attention to craft.
          </p>
        </motion.div>

        {/* Cards grid — 2×2 on md, 4-col on xl */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {SERVICES.map((svc) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: svc.delay }}
              whileHover={{ y: -6 }}
              className="group relative p-7 rounded-xl gold-shimmer cursor-default"
              style={{
                background: "oklch(0.11 0 0)",
                border: "1px solid oklch(0.2 0 0 / 0.8)",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.72 0.16 54 / 0.4)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 8px 40px oklch(0.72 0.16 54 / 0.08), 0 0 0 1px oklch(0.72 0.16 54 / 0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.2 0 0 / 0.8)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
              data-ocid={`service-card-${svc.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Tag badge */}
              {svc.tag && (
                <span
                  className="absolute top-4 right-4 text-label text-xs px-2.5 py-1 rounded-sm"
                  style={{
                    background: "oklch(0.72 0.16 54 / 0.1)",
                    border: "1px solid oklch(0.72 0.16 54 / 0.25)",
                    color: "oklch(0.72 0.16 54)",
                  }}
                >
                  {svc.tag}
                </span>
              )}

              <ServiceIcon Icon={svc.icon} />

              {/* Decorative number */}
              <div
                className="absolute bottom-5 right-5 font-display italic text-6xl font-bold leading-none pointer-events-none select-none"
                style={{ color: "oklch(0.72 0.16 54 / 0.05)" }}
              >
                {(SERVICES.indexOf(svc) + 1).toString().padStart(2, "0")}
              </div>

              <h3 className="font-display italic text-xl text-foreground group-hover:text-accent transition-colors duration-300 mb-3 leading-snug">
                {svc.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.56 0 0)" }}
              >
                {svc.description}
              </p>

              {/* Bottom accent line on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100"
                style={{
                  background:
                    "linear-gradient(to right, oklch(0.72 0.16 54 / 0.8), oklch(0.72 0.16 54 / 0.2))",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom flourish */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 flex flex-col items-center gap-3"
        >
          <div
            className="h-px w-48"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.4), transparent)",
            }}
          />
          <p className="text-label text-muted-foreground text-xs">
            8+ Years · 10,000+ Projects · 500+ Clients
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesSection;

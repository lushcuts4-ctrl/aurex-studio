import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  stars: number;
  initials: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Samad Khan",
    role: "Verified Client",
    text: "Amazing video edits with great creativity and attention to detail. The color grading and transitions were exactly what I envisioned — even better, honestly.",
    stars: 5,
    initials: "SK",
  },
  {
    name: "Cutting Room",
    role: "Creative Studio",
    text: "Amazing aesthetic studio. The team at Aurex brings a level of cinematic sensibility you rarely find. Every project feels like a film, not just a video.",
    stars: 5,
    initials: "CR",
  },
  {
    name: "Gufran",
    role: "Verified Client",
    text: "Awesome Edits. Fast delivery, premium quality, and a team that actually cares about the final result. Will definitely be coming back for all future projects.",
    stars: 5,
    initials: "GF",
  },
  {
    name: "Sahab King",
    role: "Content Creator",
    text: "Fantastic edits. Aurex Studio captured the exact vibe I was going for — cinematic, high-energy, and incredibly polished. My audience loved it.",
    stars: 5,
    initials: "SB",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].slice(0, count).map((n) => (
        <Star
          key={n}
          className="w-3.5 h-3.5 fill-accent text-accent"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center font-display italic text-sm font-semibold flex-shrink-0"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.72 0.16 54 / 0.2), oklch(0.72 0.16 54 / 0.06))",
        border: "1px solid oklch(0.72 0.16 54 / 0.35)",
        color: "oklch(0.72 0.16 54)",
      }}
    >
      {initials}
    </div>
  );
}

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = TESTIMONIALS.length;

  const go = useCallback(
    (idx: number, dir: 1 | -1) => {
      setDirection(dir);
      setActive((idx + total) % total);
    },
    [total],
  );

  const next = useCallback(() => go(active + 1, 1), [active, go]);
  const prev = useCallback(() => go(active - 1, -1), [active, go]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActive((a) => (a + 1) % total);
    }, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, total]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.45,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      transition: { duration: 0.3, ease: "easeIn" as const },
    }),
  };

  const t = TESTIMONIALS[active];

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: "oklch(0.07 0 0)" }}
      data-ocid="testimonials-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ambient orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.72 0.16 54 / 0.04) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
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
              Client Stories
            </span>
            <div
              className="h-px w-12"
              style={{
                background:
                  "linear-gradient(to left, transparent, oklch(0.72 0.16 54 / 0.7))",
              }}
            />
          </div>

          <h2 className="text-display text-foreground mb-4">
            What{" "}
            <em className="gold-accent not-italic font-display italic">
              Clients Say
            </em>
          </h2>

          {/* 5.0 rating badge */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mt-2"
            style={{
              background: "oklch(0.72 0.16 54 / 0.08)",
              border: "1px solid oklch(0.72 0.16 54 / 0.25)",
            }}
            data-ocid="rating-badge"
          >
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-3 h-3 fill-accent text-accent" />
              ))}
            </div>
            <span
              className="font-body font-semibold text-sm"
              style={{ color: "oklch(0.72 0.16 54)" }}
            >
              5.0
            </span>
            <span className="text-label text-muted-foreground text-xs">
              Verified Reviews
            </span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Main card */}
          <div
            className="relative overflow-hidden rounded-2xl mx-auto max-w-3xl"
            style={{
              background: "oklch(0.11 0 0)",
              border: "1px solid oklch(0.2 0 0 / 0.8)",
            }}
          >
            {/* Quote decoration */}
            <div
              className="absolute top-6 right-8 pointer-events-none"
              aria-hidden="true"
            >
              <Quote
                className="w-16 h-16 rotate-180"
                style={{ color: "oklch(0.72 0.16 54 / 0.07)" }}
              />
            </div>

            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.72 0.16 54 / 0.6), transparent)",
              }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="p-10 md:p-14"
              >
                <StarRow count={t.stars} />

                <blockquote className="mt-6 mb-8">
                  <p
                    className="font-display italic text-xl md:text-2xl leading-relaxed"
                    style={{ color: "oklch(0.88 0 0)" }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                </blockquote>

                <div className="flex items-center gap-4">
                  <Avatar initials={t.initials} />
                  <div>
                    <div className="font-body font-semibold text-foreground text-sm">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {t.role}
                    </div>
                  </div>
                  {/* Divider + count */}
                  <div className="ml-auto flex items-center gap-2">
                    <span
                      className="font-mono text-xs tabular-nums"
                      style={{ color: "oklch(0.72 0.16 54 / 0.7)" }}
                    >
                      {String(active + 1).padStart(2, "0")}/
                      {String(total).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="group w-11 h-11 rounded-full flex items-center justify-center transition-smooth focus-gold"
              style={{
                background: "oklch(0.13 0 0)",
                border: "1px solid oklch(0.22 0 0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.72 0.16 54 / 0.5)";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.72 0.16 54 / 0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.22 0 0)";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.13 0 0)";
              }}
              data-ocid="testimonial-prev"
            >
              <ChevronLeft className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-200" />
            </button>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((testimonial, i) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => go(i, i > active ? 1 : -1)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="rounded-full transition-all duration-400 focus-gold"
                  style={{
                    width: i === active ? "24px" : "6px",
                    height: "6px",
                    background:
                      i === active ? "oklch(0.72 0.16 54)" : "oklch(0.3 0 0)",
                  }}
                  data-ocid={`testimonial-dot-${i}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="group w-11 h-11 rounded-full flex items-center justify-center transition-smooth focus-gold"
              style={{
                background: "oklch(0.13 0 0)",
                border: "1px solid oklch(0.22 0 0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.72 0.16 54 / 0.5)";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.72 0.16 54 / 0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.22 0 0)";
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.13 0 0)";
              }}
              data-ocid="testimonial-next"
            >
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-200" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsCarousel;

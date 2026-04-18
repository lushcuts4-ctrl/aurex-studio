import { Clock, ExternalLink, Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const contactMethods = [
  {
    id: "whatsapp",
    icon: SiWhatsapp,
    label: "WhatsApp",
    sublabel: "+91 8303403819",
    href: "https://wa.me/918303403819",
    ocid: "contact-whatsapp",
    gradientFrom: "oklch(0.55 0.15 145 / 0.12)",
    borderHoverColor: "oklch(0.55 0.15 145 / 0.5)",
    iconColorStyle: "oklch(0.72 0.17 145)",
  },
  {
    id: "instagram",
    icon: SiInstagram,
    label: "Instagram",
    sublabel: "@official.aurexstudio",
    href: "https://instagram.com/official.aurexstudio",
    ocid: "contact-instagram",
    gradientFrom: "oklch(0.55 0.22 320 / 0.12)",
    borderHoverColor: "oklch(0.55 0.22 320 / 0.5)",
    iconColorStyle: "oklch(0.72 0.22 320)",
  },
  {
    id: "email",
    icon: Mail,
    label: "Email",
    sublabel: "official.aurexstudio@gmail.com",
    href: "mailto:official.aurexstudio@gmail.com",
    ocid: "contact-email",
    gradientFrom: "oklch(0.68 0.15 52 / 0.12)",
    borderHoverColor: "oklch(0.68 0.15 52 / 0.5)",
    iconColorStyle: "oklch(0.68 0.15 52)",
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-pad bg-card border-t border-border/30 relative overflow-hidden grain-overlay"
      aria-label="Contact Aurex Studio"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, oklch(0.72 0.16 54 / 0.12), transparent)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-label text-accent mb-4 text-center"
        >
          Get In Touch
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-display text-center mb-4"
        >
          Connect <span className="gold-accent">With Us</span>
        </motion.h2>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="text-subheader text-center max-w-xl mx-auto mb-14"
        >
          Ready to elevate your visual story? Reach out through any channel — we
          respond within hours.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
          {contactMethods.map(
            (
              {
                id,
                icon: Icon,
                label,
                sublabel,
                href,
                ocid,
                gradientFrom,
                borderHoverColor,
                iconColorStyle,
              },
              i,
            ) => (
              <motion.a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={ocid}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col items-center gap-4 p-7 rounded-xl bg-background border border-border/50 transition-smooth gold-shimmer overflow-hidden focus-gold"
                style={
                  {
                    "--hover-border": borderHoverColor,
                  } as React.CSSProperties
                }
                aria-label={[label, sublabel].join(": ")}
              >
                {/* Subtle gradient on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth rounded-xl"
                  style={{
                    background: `linear-gradient(to bottom, ${gradientFrom}, transparent)`,
                  }}
                />
                {/* Icon circle */}
                <div className="relative z-10 w-14 h-14 rounded-full border border-border/60 group-hover:border-border/80 bg-muted/60 flex items-center justify-center transition-smooth">
                  <Icon
                    className="w-6 h-6 transition-smooth"
                    style={{ color: iconColorStyle }}
                  />
                </div>

                <div className="relative z-10 text-center">
                  <p className="font-body font-semibold text-foreground/90 text-sm mb-1 group-hover:text-foreground transition-colors-smooth">
                    {label}
                  </p>
                  <p className="font-body text-muted-foreground text-xs leading-relaxed break-all">
                    {sublabel}
                  </p>
                </div>

                <ExternalLink className="relative z-10 w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors-smooth mt-auto" />
              </motion.a>
            ),
          )}
        </div>

        {/* Studio info block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="surface-elevated rounded-xl p-7 md:p-10 flex flex-col md:flex-row gap-8 md:gap-12 items-start"
          data-ocid="contact-studio-info"
        >
          {/* Branding */}
          <div className="flex-1 min-w-0">
            <p className="text-label text-accent mb-3">Our Studio</p>
            <h3 className="font-display italic text-2xl text-foreground mb-2">
              Aurex Studio
            </h3>
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              Cinematic video editing for influencers, brands, and modern
              creators. Elite post-production crafted with precision.
            </p>
          </div>

          {/* Address */}
          <div className="flex-1 min-w-0 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
            <div>
              <p className="text-label mb-2">Location</p>
              <address className="not-italic font-body text-sm text-foreground/80 leading-relaxed">
                Near Khadim Rasool, Loha Mandi
                <br />
                Brahmnipura, Bahraich
                <br />
                Uttar Pradesh 271801
              </address>
              <p className="font-mono text-xs text-muted-foreground/50 mt-2">
                Plus Code: HHFV+C5 Bahraich, UP
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="flex-1 min-w-0 flex items-start gap-3">
            <Clock className="w-4 h-4 text-accent mt-0.5 shrink-0" />
            <div>
              <p className="text-label mb-2">Business Hours</p>
              <p className="font-body text-sm text-foreground/80">
                Monday – Sunday
              </p>
              <p className="font-body text-sm text-accent font-medium mt-1">
                Open until 8:30 PM
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                WhatsApp for fastest response
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

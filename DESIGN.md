# Design Brief: Aurex Studio — Premium Cinematic Portfolio

**Vision**: Engineer visual experiences that demand attention. Deep luxury dark aesthetic with cinematic gold accents, film-production craftsmanship, and editorial restraint.

**Brand Philosophy**: High-retention storytelling through fast-paced editing and emotional resonance. Every pixel treated with clinical precision. Tools: Adobe Premiere Pro (narrative flexibility), After Effects (motion graphics mastery), DaVinci Resolve (professional color grading).

## Palette (OKLCH)

| Role | Light Mode | Dark Mode | Purpose |
|------|-----------|----------|---------|
| **Background** | 0.99 0 0 | 0.07 0 0 | Page canvas—ultra-deep black in dark, near-white in light |
| **Foreground** | 0.12 0 0 | 0.96 0 0 | Body text—near-black light, near-white dark |
| **Card** | 0.97 0 0 | 0.12 0 0 | Elevated surfaces—premium depth |
| **Primary** | 0.95 0 0 | 0.68 0.15 52 | Warm gold—accent for CTAs, highlights |
| **Accent** | 0.68 0.15 52 | 0.72 0.16 54 | Warm gold—#d4af37 equivalent—cinematic warmth |
| **Border** | 0.88 0 0 | 0.22 0 0 | Dividers—subtle, not dominant |
| **Muted** | 0.92 0 0 | 0.18 0 0 | Secondary text, disabled states |

## Typography

| Role | Font | Size | Weight | Use |
|------|------|------|--------|-----|
| **Display** | Instrument Serif (italic) | 48–80px | 400 | Headlines, hero text, editorial presence |
| **Body** | DM Sans | 14–20px | 400 | Paragraph text, UI labels, navigation |
| **Mono** | JetBrains Mono | 12–14px | 400 | Code snippets, technical details |

## Structural Zones

| Zone | Treatment | Border | Background |
|------|-----------|--------|------------|
| **Header/Nav** | Minimal—logo + tagline, no clutter | None | Same as background (0.07) |
| **Hero** | Full-screen video frame with dramatic overlay, serif tagline | border-accent-premium | hero-overlay (radial gradient) |
| **Services** | Editorial cards with gold accents, minimal text | border/20 | card (0.11) |
| **Portfolio Grid** | Video thumbnails, glass-morphism overlay on hover | border-accent/30 | background |
| **About Philosophy** | Large serif quote, body text in columns | gold-line (left border) | background |
| **Testimonials** | Minimal cards, author attribution, no photos | border/20 | card (0.11) |
| **Contact** | Chatbot integration + direct links (WhatsApp, email) | None | muted/10 |
| **Footer** | Brand mark, links, copyright—ultra-minimal | border-t (border/20) | muted/5

## Spacing & Rhythm

- **Density**: Generous vertical rhythm (2rem, 1.5rem, 1rem, 0.5rem)
- **Padding**: Cards 2rem, sections 3–4rem vertical
- **Margin**: 1rem between text blocks, 2rem between sections
- **Column grid**: 12-column, 4-6 column content widths for editorial feel

## Motion

- **Transitions**: All interactive 0.35s cubic-bezier(0.4, 0, 0.2, 1) — smooth, not snappy
- **Entrance**: Staggered fade-in + slide-up (0.5s) for sections on scroll reveal
- **Hover Scale**: Subtle 0.98→1.0 on cards and buttons—no bounce, premium feel
- **Gold Shimmer**: Directional sweep on buttons/links (0.6s), left-to-right
- **Scroll**: JavaScript-powered reveal animations—fade in as sections enter viewport
- **Micro-interactions**: Border glow on hover, color shift on active states

## Component Patterns

- **Buttons**: Gold background with 4px radius, white text, hover scale 0.98→1.0 + gold shimmer
- **Secondary Buttons**: Border-only (accent/40), gold text on hover
- **Video Cards**: Dark overlay with border-accent-premium, 12px radius, shadow-cinematic
- **Text Links**: No color change, underline on hover (gold underline), smooth 0.25s transition
- **Glass Surfaces**: Backdrop blur 20px, saturate 1.4, border semi-transparent gold
- **Forms**: Text-only inputs (no fill), label above in caps, error text in destructive red (0.65 0.19 22)
- **Chatbot**: Glass-morphism card, gold accent header, smooth fade-in entrance

## Radius

- **Cards**: 12px (md)
- **Buttons**: 4px (sm)
- **Small elements**: 0px (sharp edges on fine details)

## Anti-patterns

- No heavy gradients on background
- No drop shadows on text
- No full-bleed color blocks (white space first)
- No more than 2 accent colors per view
- No animations on load (only on user interaction or scroll)
- No serif body text—serif reserved for display only

## Signature Detail

**Gold Restraint**: Accent at OKLCH 0.72 0.16 54 applied only to the most important moments—button accents, active states, hover underlines, hero tagline. Creates "world-class editing studio" perception through scarcity, not saturation. Every interaction with gold should feel intentional and earned.

**Film-Production Heritage**: Grain overlay (0.35 opacity) + dramatic shadows + minimal color palette echo cinema workflows. Dark room aesthetic (0.07 black) mimics color grading suite. Typography-first design (Instrument Serif for headlines, DM Sans body) reflects editorial precision of professional video editing.

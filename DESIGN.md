---
name: Umalas Pilates
description: Organic Modernism for a boutique Bali Pilates studio.
colors:
  primary: "#4c5a47"
  primary-mid: "#62735c"
  primary-pale: "#dce3da"
  primary-mist: "#f0f3ef"
  footer: "#3f4c3b"
  neutral-bg: "#f8f5f0"
  ink: "#293027"
  muted: "#5b6359"
typography:
  display:
    fontFamily: "Jost, sans-serif"
    fontSize: "clamp(54px, 5.7vw, 88px)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Jost, sans-serif"
    fontSize: "clamp(40px, 4.1vw, 62px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Jost, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Jost, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  field: "8px"
  card: "16px"
  image: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  xl: "32px"
  section: "clamp(32px, 3.2vw, 48px)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.neutral-bg}"
  button-light:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: "48px"
  input-dark:
    backgroundColor: "rgba(248, 245, 240, 0.08)"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.field}"
    padding: "8px 12px"
    height: "43px"
  package-card:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px 16px"
---

# Design System: Umalas Pilates

## Overview

**Creative North Star: "Organic Modernism"**

The system combines the studio’s sage identity with real movement photography, rounded architectural frames, and precise Jost typography. It is quiet but filled: content occupies the available frame without decorative overlays, stock imagery, or generic wellness motifs.

**Key Characteristics:**
- Original photography and logo assets.
- One geometric sans-serif voice across every surface.
- Soft asymmetry, tonal fields, and thin boundaries.
- Direct booking actions and compact, factual copy.

## Colors

The palette moves between warm off-white, pale sage, and deep studio green. Color defines whole regions rather than decorative accents.

### Primary
- **Studio Sage** (`primary`): schedule, booking, primary actions, and key type.
- **Movement Sage** (`primary-mid`): secondary hero type, icons, and interactive details.
- **Pale Sage** (`primary-pale`): selected states, testimonials, and secondary surfaces.
- **Sage Mist** (`primary-mist`): about and pricing grounds.
- **Footer Forest** (`footer`): compact closing surface.

### Neutral
- **Warm Linen** (`neutral-bg`): default ground and buttons on dark fields.
- **Movement Ink** (`ink`): primary readable text.
- **Muted Olive** (`muted`): secondary copy on light surfaces.

**The Two-Field Rule.** Use the established sage family and warm neutral; do not introduce unrelated accent colors.

## Typography

**Display Font:** Jost, locally hosted variable Latin file.
**Body Font:** Jost, with a generic sans-serif fallback.

Jost echoes the geometric lowercase logo. Weight and scale provide hierarchy; there is no second display face.

### Hierarchy
- **Display** (400, fluid 54–88px, 0.99 line height): hero statement only.
- **Headline** (400, fluid 40–62px, 1.02 line height): section titles.
- **Title** (400, 21px default): class, instructor, price, and terms headings.
- **Body** (400, 16px default, 1.5 line height): readable interface and short supporting copy.
- **Navigation** (400, 16px): shared by header and footer.

**The One Voice Rule.** Keep all visitor-facing text in Jost and never add tracked uppercase eyebrow labels.

## Layout

Desktop sections occupy `calc(100svh - 80px)` with an 80px sticky header and gutters capped at 56px. The final booking region subtracts the 190px footer so both fit at the bottom. Sections touch edge to edge; vertical padding comes from a shared 32–48px rhythm. Below 1024px, content returns to natural height; below 700px, grids stack and the gutter becomes 20px.

## Elevation & Depth

The system is flat by default. Depth comes from changes in sage tonal fields, image crops, borders, and curved silhouettes. Buttons lift by 2px on hover without decorative shadow effects.

## Shapes

Photography uses generous asymmetric rounding, including arches up to 190px on the hero. Cards use 16px corners, fields 8px, and actions fully rounded pills. Every image remains clipped inside its own section.

## Components

### Buttons
- **Shape:** fully rounded with a minimum 48px height.
- **Primary:** studio sage on light grounds; warm linen on dark grounds.
- **Hover / Focus:** darker fill, a 2px lift, and a visible 2px focus ring.

### Chips
- Package filters are outlined pills with a 44px minimum height. Selected chips invert to sage and warm linen.

### Cards / Containers
- Pricing cards use warm linen or pale sage with 16px corners and no shadow. Class and term entries use thin tonal rules instead of boxes.

### Inputs / Fields
- Booking fields use translucent sage fills, light strokes, 8px corners, and 46px mobile heights. Focus strengthens the border rather than adding a glow.

### Navigation
- Sticky warm-linen header with a small original logo, 16px anchors, and a persistent booking action. Mobile uses a clearly labelled 48px menu button and a full-height navigation panel that closes before scrolling.

### Testimonial Carousel
- One concise quote at a time, automatic advancement disabled for reduced motion, and two 44px arrow controls. No counters or playback controls.

## Do's and Don'ts

### Do:
- **Do** use original Umalas photography with deliberate crops and responsive local WebP sources.
- **Do** keep booking visible and class content concise.
- **Do** reserve media dimensions and keep mobile tap targets at least 44px.
- **Do** respect reduced motion and animate only short transform/opacity transitions.

### Don't:
- **Don't** add section eyebrows, decorative numbers, long paragraphs, stock photos, or generic botanical decoration.
- **Don't** pin sections, create parallax overlays, or allow motion to escape its frame.
- **Don't** add gaps between sections or duplicate the sticky-header offset.
- **Don't** rely on Vercel’s hosted image optimization quota.

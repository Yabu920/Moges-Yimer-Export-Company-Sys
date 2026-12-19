---
name: "Moges Yimer Coffee Exporter — Design System"
description: "Modern immersive editorial B2B design system for Ethiopian specialty coffee export, pairing warm ivory and pure white surfaces with deep forest green storytelling sections and muted gold accents."
---

## Overview

**Moges Yimer Coffee Exporter** embodies a **Modern Immersive — Premium Ethiopian Coffee Experience** (*"Rooted in Ethiopia. Grown for the World."*). The design system balances luxury editorial storytelling with clean, high-trust international B2B trade functionality.

The visual language pairs crisp **Pure White** and **Warm Ivory** working surfaces for catalog browsing, technical specifications, and RFQ workflows with **Dark Forest Green** reserved deliberately for the homepage hero, selected origin storytelling bands, high-impact CTAs, and the global footer. **Muted Gold** and **Sage Green** provide restrained organic warmth.

## Colors

Brand colors are preserved verbatim alongside tonal steps for accessible text, hairline borders, and surface hierarchy:

- **Dark Forest Green (`#102B21`)**: Primary brand anchor for hero canvases, editorial storytelling bands, primary action buttons, and footer.
- **Pure White (`#FFFFFF`)**: Primary crisp working surface for product catalogs, technical tables, and B2B forms.
- **Warm Ivory (`#F7F4EC`)**: Secondary editorial surface for alternating sections, cards, and specification panels.
- **Muted Gold (`#C4A477`)**: Restrained accent for origin badges, active indicators, hairline dividers, and highlights on dark surfaces.
- **Deep Charcoal (`#202B25`)**: Primary ink on light surfaces.
- **Sage Green (`#708773`)**: Botanical accent for sustainability, cultivation, and secondary metadata.

```yaml
colors:
  forest-green: "#102B21"
  pure-white: "#FFFFFF"
  warm-ivory: "#F7F4EC"
  muted-gold: "#C4A477"
  deep-charcoal: "#202B25"
  sage-green: "#708773"
  primary: "#102B21"
  on-primary: "#FFFFFF"
  primary-container: "#1B352B"
  on-primary-container: "#CBEADA"
  secondary: "#C4A477"
  on-secondary: "#281800"
  secondary-text: "#745A33"
  tertiary: "#708773"
  on-tertiary: "#0A1D10"
  surface: "#FFFFFF"
  on-surface: "#202B25"
  surface-ivory: "#F7F4EC"
  on-surface-ivory: "#202B25"
  surface-container-low: "#F7F4EC"
  surface-container: "#EFECE3"
  surface-container-high: "#E6E2D6"
  on-surface-variant: "#3E4943"
  outline: "#727974"
  outline-variant: "#D5D1C7"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  success: "#203525"
  on-success: "#D9F8E8"
```

## Typography

A three-family editorial and functional hierarchy:

- **Headings (`Cormorant Garamond`)**: High-contrast editorial serif for display headlines, page titles, and pull quotes.
- **Body & UI (`Manrope`)**: Clean, geometric humanist sans-serif for B2B specifications, navigation, forms, and long-form reading.
- **Amharic (`Noto Sans Ethiopic`)**: Dedicated Ethiopic script support for bilingual language switching and heritage origin accents.

Every display and headline level above `32px` defines a `-mobile` counterpart for `390px` viewports.

```yaml
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 70px
    letterSpacing: -0.5px
  display-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  ethiopic-md:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts target `1440px` using a 12-column grid with generous editorial margins (`80px` horizontal padding on desktop, `20px` on `390px` mobile) and `24px` column gutters. Sections breathe with `96px` vertical padding on desktop and `56px` on mobile. Never crowd content into dense boxes; separate bands with alternating **Pure White** and **Warm Ivory** grounds.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-margin-mobile: 20px
  page-margin-desktop: 80px
```

## Elevation & Depth

Hierarchy relies on **tonal surface alternation** (Pure White vs. Warm Ivory vs. Dark Forest Green) and **crisp 1px hairline borders** (`outline-variant` `#D5D1C7` on light, subtle `15%` white/gold hairlines on dark). Do **not** use glassmorphism (`backdrop-blur`), heavy drop shadows, neon glows, or gradient fills.

## Shapes

Architectural, restrained corner radii reflect international editorial print and B2B precision. Avoid excessive rounded corners (`rounded-2xl`, `rounded-3xl`, or pill cards).

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, deliberate, and hardware-accelerated (`transform`, `opacity`, and color only). Subtle hover image scale (`1.03`), crisp border transitions, and smooth scroll reveals honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  image-hover:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone**: Grounded, authoritative, transparent, and hospitable. Speak as an experienced Ethiopian producer and export partner—never use café clichés or generic marketing buzzwords.
- **Capitalization**: Sentence case for editorial headlines and body copy; uppercase with wide tracking (`label-md`) for section eyebrows and metadata labels.
- **Accuracy**: Never fabricate certifications, farm acreage, export volumes, or cup scores. Use clearly marked `[Editable Placeholder]` indicators where unverified operational figures belong.
- **Actions**: Use clear B2B verb phrases (`Explore Our Coffee`, `Request a Sample`, `Request Bulk Quote`, `Download Spec Sheet`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

---
name: "Moges Yimer CMS — Design System"
description: "Modern enterprise SaaS CMS design system for Moges Yimer Coffee Exporter staff, built on crisp pure white and cool light gray workspaces, dark forest green sidebar branding, and emerald green primary actions."
---

## Overview

The **Moges Yimer CMS Admin Platform** follows a **Modern Enterprise SaaS CMS** aesthetic inspired by Linear, Vercel, Stripe Dashboard, and Shopify Admin. It is purpose-built for non-technical company staff to manage the public website, green coffee catalog, traceability lots, media library, and international buyer inquiries.

## Colors

- **Pure White (`#FFFFFF`)**: Primary card, modal, and topbar surface.
- **Cool Light Gray (`#F5F7FA`)**: Main workspace canvas and subtle table headers.
- **Dark Forest Green (`#102B21`)**: Collapsible left sidebar and restrained login branding.
- **Emerald Green (`#16865D`)**: Primary action buttons, active navigation indicators, and published/success states.
- **Deep Charcoal (`#17212B`)**: Primary ink for headings, labels, and table data.
- **Border Gray (`#E2E8F0`)**: Crisp 1px borders separating cards, inputs, and table rows.
- **Secondary Text (`#64748B`)**: Metadata, timestamps, and helper copy.
- **Information Blue (`#2563EB`)**, **Warning Amber (`#D97706`)**, **Error Red (`#DC2626`)**: Semantic status tokens.

Do **not** use cream, beige, warm ivory, or yellowish backgrounds anywhere in the CMS admin interface.

```yaml
colors:
  primary: "#16865D"
  on-primary: "#FFFFFF"
  primary-hover: "#126E4C"
  primary-soft: "#E8F5EF"
  sidebar: "#102B21"
  sidebar-hover: "#193D30"
  sidebar-active: "#16865D"
  on-sidebar: "#FFFFFF"
  on-sidebar-muted: "#A7C4B8"
  surface: "#FFFFFF"
  surface-muted: "#F5F7FA"
  surface-subtle: "#EDF1F5"
  on-surface: "#17212B"
  secondary-text: "#64748B"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  info: "#2563EB"
  info-soft: "#EFF6FF"
  warning: "#D97706"
  warning-soft: "#FFFBEB"
  error: "#DC2626"
  error-soft: "#FEF2F2"
```

## Typography

Use **Inter** and **Manrope** for all administrative UI, tables, and forms, with **Noto Sans Ethiopic** for Amharic content. Never use decorative editorial serif fonts inside the CMS workspace.

```yaml
typography:
  display-md:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
  ethiopic-md:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Shapes & Elevation

Modern 8–12px card corner radii (`rounded-lg` 8px, `rounded-xl` 12px) with crisp `1px` `Border Gray` (`#E2E8F0`) borders and subtle shadows. Avoid heavy drop shadows, glassmorphism, or gradients.

---
name: "CKG CareTrack"
description: "Minimalist enterprise healthcare design system for monitoring hypertension and Type 2 Diabetes Mellitus follow-up care in Indonesia's Free Health Check Program (CKG)."
---

## Overview

CKG CareTrack is a clean, lightweight, enterprise-grade healthcare information system designed for Puskesmas clinical teams and public health analysts. The interface prioritizes clarity, scannability, and calm authority over decorative flair.

- **Brand Personality:** Clinical, trustworthy, structured, and efficient.
- **Target Audience:** Puskesmas physicians, nurses, chronic disease coordinators (Prolanis/CKG), and health informatics researchers.
- **Design Style:** Minimalist Enterprise SaaS — crisp white data surfaces over a cool slate canvas, restrained hairline borders, clear typographic hierarchy, and purposeful semantic status indicators.

## Colors

The palette preserves the exact CKG CareTrack clinical brand colors and pairs them with accessible tonal companions for badges, charts, and subtle surface hierarchy.

- **Navy Blue (`#163A5F`):** Primary institutional anchor used for the fixed sidebar, primary headers, and key actions.
- **Medical Blue (`#2878B5`):** Secondary interactive blue for links, active states, and primary data series.
- **Teal (`#14A6A0`):** Clinical accent for diabetes indicators, positive trends, and secondary highlights.
- **Background (`#F5F7FA`):** Cool neutral canvas behind cards and tables.
- **White (`#FFFFFF`):** Elevated card, table, and modal surfaces.
- **Text (`#243447`):** High-contrast slate-navy for primary body and heading copy.
- **Success / Warning / Danger:** Semantic status colors reserved strictly for clinical follow-up states (`Sudah kembali`, `Perlu dipantau`, `Belum kembali`) and controlled/uncontrolled indicators.

```yaml
colors:
  navy-blue: "#163A5F"
  medical-blue: "#2878B5"
  teal: "#14A6A0"
  background: "#F5F7FA"
  white: "#FFFFFF"
  text-primary: "#243447"
  success: "#20805D"
  warning: "#966926"
  danger: "#C14A46"
  primary-95: "#EAF1FF"
  primary-90: "#D2E4FF"
  primary-30: "#27486E"
  primary-10: "#001C37"
  secondary-95: "#E8F1FF"
  secondary-90: "#CFE5FF"
  secondary-30: "#004A77"
  tertiary-95: "#E6FAF8"
  tertiary-40: "#006A66"
  neutral-50: "#68788E"
  neutral-70: "#9CADC4"
  neutral-90: "#DFE2EB"
  neutral-95: "#EDF1FA"
  success-95: "#E8F7F1"
  success-30: "#005137"
  warning-95: "#FEF5E7"
  warning-30: "#643F00"
  danger-95: "#FDECEC"
  danger-30: "#8B191D"
  light:
    primary: "#163A5F"
    on-primary: "#FFFFFF"
    secondary: "#2878B5"
    on-secondary: "#FFFFFF"
    surface: "#F5F7FA"
    surface-card: "#FFFFFF"
    surface-muted: "#EDF1FA"
    on-surface: "#243447"
    on-surface-muted: "#506074"
    outline: "#DFE2EB"
```

## Typography

**Inter** is used across all headings, navigation, tables, and body copy for crisp legibility at dense clinical table sizes. **Red Hat Mono** is paired for patient IDs, JKN numbers, statistical p-values, and tabular metrics. All numeric data in KPI cards, charts, and tables must apply `tabular-nums`.

Icons: Lucide

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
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
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop uses a fixed 256px left sidebar (`#163A5F`) with a 64px topbar (`#FFFFFF`) and a fluid main content area (`#F5F7FA`) padded by 24px–32px. On mobile and tablet viewports (`< lg`), the sidebar collapses into a slide-over drawer triggered from the topbar. Grid layouts use a 12-column responsive grid with 16px–24px gutters on an 8px base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

CKG CareTrack uses **low-contrast hairline outlines** (`1px solid #DFE2EB`) on `#FFFFFF` cards against the `#F5F7FA` background, paired with ultra-subtle ambient shadows (`0 1px 2px rgba(22, 58, 95, 0.04)`) for interactive cards and modals. Avoid heavy drop shadows, glassmorphism, backdrop blurs, or decorative gradients.

## Shapes

Restrained, clean corner radii communicate enterprise precision: `8px` for cards, panels, and modals; `6px` for buttons, inputs, and sidebar navigation items; and `9999px` (pill) strictly for status badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are minimal, crisp, and strictly functional (120ms–200ms `ease-out` on color, border, and drawer transform). No looping animations, no pulsing dots, and no decorative motion.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, clinical, and concise Indonesian/English healthcare terminology matching Puskesmas workflows (e.g., *Tindak Lanjut*, *Terkendali*, *Status JKN*).
- **Action Labels:** Use direct verb-object phrases (*Tambah Pasien*, *Catat Kunjungan*, *Ekspor CSV*, *Cetak Laporan*).
- **Data Formatting:** Dates use `DD MMM YYYY` (e.g., `14 Okt 2026`), IDs use `CKG-2026-XXXX`, and all clinical metrics use `tabular-nums`.
- **Do's and Don'ts:**
  - **Do:** Keep navigation, headers, and table cell density consistent across all 7 screens.
  - **Do:** Clearly label simulated analytical outputs (e.g., logistic regression results) as *Data Simulasi*.
  - **Don't:** Use gradients, decorative illustrations, pulsing status dots, or claim live integration with SATUSEHAT or BPJS.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`

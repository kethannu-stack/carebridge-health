---
name: CareBridge
colors:
  surface: '#f8f9ff'
  surface-dim: '#c2dcff'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dbe9ff'
  surface-container-highest: '#d1e4ff'
  on-surface: '#001d36'
  on-surface-variant: '#414750'
  inverse-surface: '#16324e'
  inverse-on-surface: '#eaf1ff'
  outline: '#717881'
  outline-variant: '#c1c7d2'
  surface-tint: '#0062a1'
  primary: '#005f9e'
  on-primary: '#ffffff'
  primary-container: '#2d78ba'
  on-primary-container: '#fdfcff'
  inverse-primary: '#9dcaff'
  secondary: '#00677f'
  on-secondary: '#ffffff'
  secondary-container: '#72dcff'
  on-secondary-container: '#006076'
  tertiary: '#5a50a8'
  on-tertiary: '#ffffff'
  tertiary-container: '#7269c3'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d0e4ff'
  primary-fixed-dim: '#9dcaff'
  on-primary-fixed: '#001d35'
  on-primary-fixed-variant: '#00497b'
  secondary-fixed: '#b5ebff'
  secondary-fixed-dim: '#69d4f6'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e60'
  tertiary-fixed: '#e4dfff'
  tertiary-fixed-dim: '#c7bfff'
  on-tertiary-fixed: '#170065'
  on-tertiary-fixed-variant: '#443991'
  background: '#f8f9ff'
  on-background: '#001d36'
  surface-variant: '#d1e4ff'
typography:
  display-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 72px
    fontWeight: '500'
    lineHeight: 76px
    letterSpacing: -0.03em
  display-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '500'
    lineHeight: 54px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 2rem
  space-xl: 4rem
---

## Brand & Style

CareBridge is a premium, art-directed healthcare technology platform designed for clinicians, care coordinators, and patients who expect clarity, calm authority, and human warmth. The interface evokes a sense of atmospheric openness—like stepping into a sunlit, tranquil clinical sanctuary rather than a sterile hospital or a dense, dark SaaS dashboard.

This design system blends **Editorial Minimalism** with **Atmospheric Glassmorphism**:
- **Editorial Minimalism:** Extensive negative space, minimal navigation, and oversized, confident typography that treats clinical narratives and anatomical visualizations as centerpiece art.
- **Atmospheric Glassmorphism:** Floating, frosted-glass medical data panels that sit lightly over soft sky-blue gradients and 3D anatomical renders, creating depth without heavy borders or visual clutter.
- **Anti-Patterns:** Avoid dark-mode SaaS dashboards, repetitive card grids, cramped multi-column tables, or harsh, high-contrast clinical boxes. Every view should breathe.

## Colors

The palette is anchored in airy, atmospheric sky blues and deep oceanic navy, accented with iridescentviolet and rose tones drawn from 3D anatomical lighting.

- **Atmospheric Backgrounds:** Hero and featured canvases use soft, multi-stop sky-blue gradients (`#B8DDF4`, `#D7EDFA`, `#8EC5E8`). Secondary content sections rest on ultra-light, serene surfaces (`#EAF6FC` and `#F4FAFD`).
- **Typography & Contrast:** Oversized editorial headlines on hero blue gradients use pure white (`#FFFFFF`) for crisp, luminous contrast. On light surfaces, primary text uses deep navy (`#102D49`), while secondary labels, captions, and metadata use muted slate (`#536C83`).
- **Accents & Data Visualization:** Primary interactive actions use `#367FC1`, supported by cyan (`#59C6E8`), soft violet (`#9B91EF`), and iridescent rose (`#E4A5D8`) for anatomical highlights, biometric waveforms, and subtle status indicators.

## Typography

Typography balances sculptural, editorial scale with clinical precision.

- **Editorial Headlines (`Plus Jakarta Sans`):** Used for hero statements, section titles, and anatomical callouts. Tight negative letter-spacing (`-0.02em` to `-0.03em`) gives oversized white headlines a cohesive, art-directed presence when layered behind or alongside 3D visuals.
- **Clinical Body & Data (`Inter`):** Used for patient narratives, medical data panels, and navigation. Its neutral geometry and open apertures ensure effortless legibility at small sizes (`11px`–`14px`) inside floating glassmorphic panels.
- **Responsive Scaling:** Display and large headline levels scale down gracefully on mobile viewports (`display-xl-mobile` at `40px`, `headline-lg-mobile` at `30px`) to preserve breathing room without wrapping awkwardly.

## Layout & Spacing

The layout philosophy is built on a **12-column fluid grid** with generous negative space, allowing 3D anatomical visualizations and editorial typography to breathe.

- **Desktop (`>= 1024px`):** 12-column fluid grid with `1.5rem` (`24px`) gutters and `2rem` (`32px`) outer margins, expanding to `4rem` (`64px`) section padding. Content rarely fills all 12 columns; instead, asymmetric 4-, 5-, and 7-column spans leave intentional sky-blue negative space.
- **Tablet (`768px – 1023px`):** Collapses to an 8-column fluid grid with `1.5rem` gutters and `1.5rem` margins. Floating data panels dock neatly below or beside primary visuals.
- **Mobile (`< 768px`):** 4-column fluid grid with `1rem` (`16px`) gutters and `1.25rem` (`20px`) margins. Vertical rhythm increases between sections (`space-xl`) so stacked elements never feel cramped.

## Elevation & Depth

Depth is achieved through **Atmospheric Glassmorphism** and **Ambient Shadows**, avoiding harsh, opaque drop shadows or heavy structural borders.

- **Floating Glassmorphic Panels:** Medical data overlays use semi-transparent white fills (`rgba(255, 255, 255, 0.55)` to `rgba(255, 255, 255, 0.72)`) paired with a `16px`–`24px` backdrop blur (`backdrop-filter: blur(20px)`).
- **Luminous Ghost Borders:** Panels are edged with a subtle `1px` inner-glow border (`rgba(255, 255, 255, 0.6)`) to catch the light against the sky-blue gradient.
- **Ambient Shadows:** When elevation is needed, use extra-diffused, low-opacity shadows tinted with deep navy (`0 20px 40px -12px rgba(16, 45, 73, 0.08)`), keeping the interface weightless and airy.

## Shapes

The shape language is **Rounded** (`0.5rem` base, `1rem` for `rounded-lg`, `1.5rem` for `rounded-xl`), echoing the organic, fluid contours of human anatomy and soft atmospheric clouds.

- **Panels & Containers:** Large floating medical data panels use `1.5rem` (`24px`) corner radii to feel approachable and sculptural.
- **Interactive Controls:** Buttons and chips lean toward pill-shaped or soft rounded silhouettes (`1rem` to full pill) to reinforce tactile calm.

## Components

All components follow the atmospheric, low-density aesthetic—prioritizing clarity, generous internal padding, and subtle glassmorphic depth.

- **Buttons:** Primary actions use `#367FC1` with white text, pill-shaped corners, and a soft ambient hover glow. Secondary actions use translucent glass fills (`rgba(255, 255, 255, 0.6)`) with `#102D49` text and a `1px` white ghost border.
- **Chips & Status Badges:** Pill-shaped with `space-xs` vertical and `space-sm` horizontal padding. Use soft tinted backgrounds (`#EAF6FC` or `#9B91EF` at 15% opacity) with `#102D49` or `#367FC1` text—never harsh solid neon blocks.
- **Floating Medical Data Panels (Cards):** Replace traditional opaque cards with frosted-glass panels (`backdrop-filter: blur(20px)`), `1.5rem` padding (`space-lg`), and `1.5rem` corner radius. Display a single focused metric, waveform, or clinical summary rather than dense multi-row tables.
- **Input Fields:** Clean, minimal inputs with `#F4FAFD` backgrounds, `1px` subtle borders (`rgba(16, 45, 73, 0.12)`), and `#367FC1` focus rings. Labels sit cleanly above the field in `label-md` (`#536C83`).
- **Lists:** Generous vertical spacing (`space-md` between items) with hairline dividers (`rgba(16, 45, 73, 0.06)`). Avoid zebra striping.
- **Checkboxes & Radio Buttons:** Softly rounded (`0.25rem` for checkboxes, full circle for radios) with `#367FC1` active states and smooth micro-transitions.
- **3D Anatomical Viewports:** Full-bleed or asymmetrically anchored canvas areas where 3D renders sit behind oversized white editorial typography, with interactive hotspot pins styled as pulsing `#59C6E8` / `#FFFFFF` glassmorphic orbs.
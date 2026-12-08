# Lavish Cinemas — Design System (`DESIGN.md`)

> **Reference & Governance**: Extracted from a full live visual, stylesheet, and responsive audit of `https://metrocinema.com/` (desktop `1440×900` and mobile `390×844` across `/`, `/movies`, and `/show/*`). This document governs **all** layout, typography, color, navigation, component, motion, and responsive engineering decisions for the Lavish Cinemas rebuild.

---

## 1. Visual Identity & Architectural Philosophy

This design system delivers a **boutique theatrical editorial** experience designed specifically for private cinema booking:

1. **Asymmetric Split-Screen Stage (Desktop)**: A persistent left sticky poster/atmosphere column (`25vw` at `1024px+`, `33vw` at `1280px+`) anchors the brand wordmark and featured artwork (`8px` colored vertical bar along its right edge) while the right column scrolls through full-height chromatic story chapters.
2. **Chromatic Story Chapters + Tactile Grain**: Rather than a flat monochrome dark mode, each homepage section owns a deep, cinema-lit palette (Burgundy, Olive, Bronze/Gold, Plum, Slate-Cyan, Dusty Rose), marked on its left edge by an **`8px` vertical accent stripe**, lit by a **screen-blended radial glow** (`::before`), and textured with **`mix-blend-mode: soft-light` film grain** (`::after`).
3. **Dual-Theme Contrast (Dark Discovery → Light Booking)**:
   - **Browsing & Discovery (`[data-theme="dark"]`)**: Deep olive-charcoal canvas (`#10120C`) with warm sage-cream ink (`#E4F6BE`) and crisp white/alpha overlays for effortless dark-room movie browsing.
   - **Booking & Checkout Overlays (`[data-theme="light"]`)**: Slide-over reservation drawers switch cleanly into a high-clarity light paper surface (`#F9F9F9` canvas, `#FFFFFF` selectable radio cards, `#202020` ink) to eliminate friction during suite selection, date/time picking, and checkout.
4. **Condensed Editorial Serif × Crisp UI Sans**: High-contrast, tightly set condensed display serifs carry theatrical authority; clean humanist sans-serif pills and showtime chips handle all transactional UI.

---

## 2. Color System & Dual-Theme Tokens

### Dark Theme (`[data-theme="dark"]` — Main Canvas & Discovery)
| Role | Token | Value | Usage |
|---|---|---|---|
| **Canvas (Base)** | `--surface-canvas` | `#10120C` | Primary page & footer background |
| **Canvas (Dim / Bright)** | `--surface-canvas-dim` / `--surface-canvas-bright` | `#232816` / `#394322` | Elevated olive-moss sections |
| **Neutral Surface** | `--surface-neutral` | `#232816` | Default dark cards, inputs (`weak: #161910`, `hover: #2E361C`, `active: #394322`, `strong: #3E4827`, `strong-hover: #4F5937`, `disabled: #FFFFFF12`) |
| **Base Surface** | `--surface-base` | `#222222` | Neutral dark pills (`hover: #2A2A2A`, `active: #313131`, `strong: #6E6E6E`) |
| **Glass / Alpha Surface** | `--surface-alpha` | `rgba(255, 255, 255, 0.07)` (`#FFFFFF12`) | Showtime pills, circular icon buttons (`weak: #FFFFFF08`, `hover: #FFFFFF1A`, `focus/active: #FFFFFF21`, `strong: #FFFFFF63`) |
| **Primary Accent** | `--accent-strong` | `#FA4616` | Primary CTAs (*Reserve Your Cinema Suite*, *Reserve Now*), active highlights |
| **Accent Hover / Soft** | `--accent-hover` / `--accent-tint` | `#FF9275` / `#3B150C` | Accent hover, subtle dark accent containers (`weak: #1F1412`, `hover: #521002`, `active: #631704`, `outline: #732412`, `outline-hover: #B4452C`) |
| **Primary Ink (Sage-Cream)** | `--ink-primary` | `#E4F6BE` | Section headlines, primary dark-mode copy |
| **Secondary Ink** | `--ink-secondary` / `--ink-muted` | `#CADDA2` / `#C6D99F` | Supporting copy, descriptions (`active: #4F5937`) |
| **Pure & Alpha Ink** | `--ink-white` / `--ink-alpha` | `#FFFFFF` / `rgba(255, 255, 255, 0.93)` (`#FFFFFFED`) | High-contrast titles, nav links, pills (`weak: #FFFFFFB0`, `weaker: #FFFFFF70`, `disabled: #FFFFFF54`) |
| **Borders & Dividers** | `--border-neutral` / `--border-alpha` | `#445028` / `rgba(255, 255, 255, 0.17)` (`#FFFFFF2B`) | Card rings, hairlines (`divider: #394322`, `neutral-weak: #2E361C`, `neutral-hover: #62723B`, `neutral-active: #D0E3A8`, `alpha-focus: #FFFFFF54`, `alpha-weak: #FFFFFF1A`) |
| **Scrims** | `--scrim-strong` / `--scrim-weak` | `rgba(0, 0, 0, 0.56)` (`#0000008F`) / `rgba(0, 0, 0, 0.44)` (`#00000070`) | Modal backdrops, poster text protection (`weaker: #00000012`) |

### Light Theme (`[data-theme="light"]` — Reservation Drawer & Transactional Modals)
| Role | Token | Value | Usage |
|---|---|---|---|
| **Drawer Canvas** | `--light-canvas` | `#F9F9F9` | Reservation slide-over & bottom-sheet backdrop (`dim: #F0F0F0`) |
| **Card Surface** | `--light-surface` | `#FFFFFF` | Selectable suite/package radio cards (`weak: #F0F0F0`, `hover: #E8E8E8`, `active: #E0E0E0`) |
| **Primary Ink** | `--light-ink-primary` | `#202020` (`#111111` base) | Drawer headlines, card labels |
| **Secondary / Muted Ink** | `--light-ink-secondary` / `--light-ink-muted` | `#646464` / `#838383` | Helper copy, capacity ranges (`disabled: rgba(0, 0, 0, 0.27)` / `#00000045`) |
| **Borders & Dividers** | `--light-border` / `--light-divider` | `#D9D9D9` / `#E0E0E0` | Radio card outlines, sticky footer hairline |
| **Accent (Light)** | `--light-accent` / `--light-accent-link` | `#FA4616` (`hover: #EC3400`) / `#DD2400` | Sticky drawer CTA, *Learn More* inline links |

### Chromatic Story Chapter Palettes
Each major band pairs a deep surface, an elevated/hover stop, and a bright `8px` left-edge stripe & underline:
| Section Role | Base Surface (`900`) | Elevated / Hover (`800`) | Left Stripe & Underline (`500`/`600`) |
|---|---|---|---|
| **Now Playing / Film Grid** | `#671C33` (Burgundy) | `#882544` | `#D25B7F` / `#C83763` |
| **Food, Drinks & Packages** | `#3C4728` / `#1E2414` (Olive) | `#4F5937` | `#CADDA2` |
| **How It Works** | `#261E12` (Bronze) | `#4C3C25` | `#B39262` (Gold) |
| **Reviews & Press** | `#40273B` (Plum) | `#5C3855` | `#B57CA9` |
| **The Cinema Experience** | `#1E4B5A` (Slate-Cyan) | `#29667A` | `#5DA5BD` |
| **Location & Visit Us** | `#4A333A` (Dusty Rose) | `#6A4A55` | `#C78A9D` |

### Semantic Status Tokens
- **Success**: Surface `#0D3E0E`, Border `#1E8C22`, Ink `#A9F9A5`
- **Warning**: Surface `#272513`, Border `#C1B50F`, Ink `#ECE9B0`
- **Error**: Surface `#3D1010`, Indicator `#E57974`, Ink `#FFEDEA`
- **Info**: Surface `#032945`, Border `#005E99`, Ink `#C6E6FF`

### Ambient Glow & Film-Grain Surface Treatment (`[data-bg-pattern]`)
Sections layer a two-stage pseudo-element stack behind content:
1. `::before` — Screen-blended radial illumination + diagonal vignette:
   ```css
   [data-bg-pattern]::before {
     background-image:
       radial-gradient(
         circle at calc(var(--glow-x, 70%) + var(--glow-x-diff, 0px))
                   calc(var(--glow-y, 45%) + var(--glow-y-diff, 0px)),
         rgb(from var(--glow-color, #fff) r g b / 0.25) 0%,
         rgb(from var(--glow-color, #fff) r g b / 0) calc(var(--glow-size, 40%) + var(--glow-size-diff, 0px))
       ),
       linear-gradient(
         var(--bg-gradient-turn, 0.65turn),
         rgb(from var(--bg-gradient-color-start, #fff) r g b / 0.1) 0%,
         #0009 85%
       );
     background-blend-mode: screen, normal;
   }
   ```
2. `::after` — Tactile film/paper noise overlay at `opacity: 0.8; mix-blend-mode: soft-light; pointer-events: none;`.

> **Optional Lavish Gold Accent Override**: The baseline tokens above faithfully preserve Metro Private Cinema's vermilion (`#FA4616`) accent. If Lavish Cinemas chooses to align CTAs with burnished gold, swap `--accent-strong` to `#8C6D31` (`hover: #745A28`).

---

## 3. Typography & Type Scale

### Font Families (`font-display: swap`)
- **Display & Editorial Serif**: `kepler-3-display-variable` (headlines) & `kepler-3-variable` (editorial lead copy).
  - *Open-source / Google Fonts fallback stack (if Kepler 3 license is unavailable)*: `"Cormorant Garamond", "Instrument Serif", Georgia, serif` with tight tracking (`-0.02em`) and `font-weight: 600–700`.
- **UI & Body Sans**: `National2` (`400` Regular, `500` Medium).
  - *Open-source / Google Fonts fallback stack*: `"DM Sans", "Plus Jakarta Sans", "Inter", system-ui, sans-serif`.
- **Monospace**: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`.

### Editorial & Display Serif Scale
| Token Class | Family | Size / Line Height | Tracking | Variation / Weight | Usage |
|---|---|---:|---:|---|---|
| `display-serif-3xl` | `kepler-3-display-variable` | `88px` / `80px` | `-0.8px` | `"wdth" 90, "wght" 750` | Oversized theatrical statements, step numerals (`01`–`04`) |
| `display-serif-2xl-alt` | `kepler-3-display-variable` | `60px` / `56px` | `-0.8px` | `"wdth" 90, "wght" 750` | Top-level catalog `h1` (*Movies & Experiences*) |
| `display-serif-lg` | `kepler-3-display-variable` | `48px` / `48px` | `-0.4px` | `"wdth" 80, "wght" 750` | Desktop homepage section `h2`s |
| `display-serif-md` | `kepler-3-display-variable` | `44px` / `44px` | `-0.4px` | `"wdth" 80, "wght" 750` | Large feature display headings |
| `display-serif-md-alt` | `kepler-3-display-variable` | `44px` / `44px` | `-0.4px` | `"wdth" 90, "wght" 750` | Film detail desktop `h1` (`desktopify`) |
| `display-serif-sm` | `kepler-3-display-variable` | `36px` / `32px` | `0.4px` | `"wdth" 80, "wght" 750` | `uppercase` display statements |
| `headline-serif-xl-alt` | `kepler-3-display-variable` | `36px` / `40px` | `-0.4px` | `"wdth" 90, "wght" 750` | Film detail mobile `h1`, drawer `h2` (*Let's get started...*) |
| `headline-serif-lg` | `kepler-3-display-variable` | `32px` / `36px` | `0` | `"wdth" 80, "wght" 750` | Feature card `h3`s (*Private Suites*, *Book Your Suite*) |
| `headline-serif-md` | `kepler-3-display-variable` | `28px` / `32px` | `0` | `"wdth" 80, "wght" 750` | Sub-section serif headings |
| `headline-serif-sm` | `kepler-3-display-variable` | `24px` / `24px` | `0` | `"wdth" 80, "wght" 750` | Compact serif card titles |
| `title-serif-lg` | `kepler-3-display-variable` | `24px` / `28px` | `-0.4px` | `"wdth" 90, "wght" 750` | `uppercase` editorial titles |
| `title-serif-md` | `kepler-3-display-variable` | `20px` / `24px` | `0` | `"wdth" 90, "wght" 750` | Editorial sub-titles |
| `body-serif-2xl` | `kepler-3-variable` | `22px` / `26px` | `-0.4px` | `"wdth" 80, "wght" 285, "opsz" 5` | Homepage hero editorial lead (`h1`) |
| `body-serif-lg` / `md` / `sm` | `kepler-3-variable` | `18/22` • `16/20` • `14/18` | `-0.4px` | `"wdth" 80, "wght" 285, "opsz" 5` | Pull quotes, reviews, editorial intros |

### UI & Sans Scale (`National2` / Sans)
| Token Class | Size / Line Height | Weight | Tracking | Usage |
|---|---:|---:|---:|---|
| `headline-lg` / `md` / `sm` | `32/40` • `28/36` • `24/32` | `500` | `-0.4px` (`0` on `sm`) | UI section titles (`headline-ui-sm`: `24/24`) |
| `title-lg` / `md` / `sm` | `22/28` • `18/24` • `16/24` | `500` | `0` | Drawer subheadings (*Choose Your Suite*), movie card titles (`title-ui-md`: `16/20`) |
| `title-ui-sm` / `xs` | `12/20` • `11/16` | `500` | `1.6px` (`uppercase`) | Eyebrows, category micro-labels |
| `body-2xl` / `xl` | `20/32` • `18/28` | `400` (`500` copy) | `0` | Long-form copy (`body-ui-xl`: `18/24`) |
| `body-lg` / `md` / `sm` | `16/24` • `14/20` • `12/16` | `400` (`500` strong) | `0.4px` | Main copy, search input (`16px`), metadata, drawer helper text |
| `label-xl` / `lg` | `16/24` • `14/20` | `500` | `0.4px` | **Nav links (`label-lg`), all primary/outline/ghost pill buttons** |
| `label-md` / `sm` | `12/16` • `11/16` | `500` | `0.4px` | **Showtime pills (`label-md`), badges, capacity tags** |

---

## 4. Navigation Architecture

### Desktop (`>= 1024px` Split Stage; `>= 760px` Full Top Bar)
- **Left Sticky Brand Column**:
  - Width: `25vw` (`lg: 1024px+`) → `33vw` (`xl: 1280px+`), `shrink-0`, `pr-2` (`8px` colored vertical divider bar on its right edge).
  - Sticky container (`position: sticky; top: 0; height: 100dvh`) housing the centered brand wordmark (`~180×56px`, `36px` top offset) overlaid on full-bleed atmospheric photography or the active film's poster with bottom caption.
- **Right Column Sticky Top Bar**:
  - Height: **`64px`** (`min-h-16`), `sticky top-0 z-10`, translucent dark/tinted backdrop.
  - **Left Nav Cluster** (`gap: 12px`, `text-label-lg`): Primary navigation links + dropdown trigger (`About ▾`).
  - **Right Utility Cluster**: Outlined pill (`Log In · Sign Up`, `40px` tall) + solid high-contrast `Reserve` pill (`40px` tall).
- **Dropdown Menus**: Headless popover (`border-radius: 12px`, `shadow-menu-md`, `menu-in` animation from `scale(0.93)` → `1`), rows `padding: 10px 8px` with `8px` hover radius.

### Mobile (`< 760px` `desktopify` Breakpoint)
- Left sticky poster column collapses (`hidden lg:block`).
- Top bar remains **`64px`** tall:
  - Left: `48×48px` circular hamburger button (`rounded-full`, `p-3`, alpha glass fill).
  - Center-left: Compact brand logo (`~110×34px`).
  - Right: Outlined `Reserve` pill (`40px` tall).
- **Slide-In Navigation Drawer**: `320px` wide (`max-w-80`), anchored below the `64px` header (`top: 64px; height: calc(100dvh - 64px)`), slides in from left (`sidebar-slide-in`, `320ms`), single-column link stack.

---

## 5. Layout, Spacing & Responsiveness

### Breakpoints
| Token | Min Width | Layout Transition |
|---|---|---|
| `sm` | `640px` (`40rem`) | Minor card/grid spacing adjustments |
| **`desktopify`** | **`760px`** | **Key UI Breakpoint**: switches mobile bottom-sheets into desktop modals/drawers and expands mobile nav into full top bar |
| `md` | `768px` (`48rem`) | Movie poster grid expands from 2 columns → 4 columns |
| **`lg`** | **`1024px`** (`64rem`) | **Split-Screen Activation**: reveals `25vw` left sticky poster column; sections gain `min-h-screen` |
| `xl` | `1280px` (`80rem`) | Left sticky column widens to `33vw`; container hits `64px` horizontal padding |
| `2xl` / `3xl` / `4xl` | `1536px` / `1920px` / `2560px` | Ultra-wide container cap (`max-width: 1280px` content lane) |

### Container & Vertical Rhythm (Base Unit: `4px`)
- **Content Container (`.mcs-container`)**: `width: 100%; max-width: 80rem` (`1280px`), responsive horizontal padding `24px` (mobile) → `32px` (`md`) → `64px` (`xl`).
- **Section Rhythm**: `padding-top: 24px` (mobile) → `96px` (`md`) → `128px` (`xl`); `padding-bottom: 80px`. Desktop homepage sections maintain `min-height: 100vh`.

### Grid & Aspect Ratio System
| Pattern | Desktop | Mobile | Aspect Ratio |
|---|---|---|---|
| **Movie Poster Grid** | `grid-cols-4`, `gap: 16px` | `grid-cols-2`, `gap: 16px` | `2 / 3` (`aspect-poster`) |
| **Featured Film Split Card** | 2-col (`1:1` poster + showtime matrix) | Stacked vertical | `1 / 1` (featured) / `16 / 9` (secondary) |
| **Experience / Package Cards** | `grid-cols-3`, `gap: 16px` | Stacked 1-col | `16 / 9` (`aspect-video`) |
| **Cinema Gallery** | 12-tile responsive grid | Horizontal swipe carousel + floating pill dots | `4 / 3` or `3 / 2` |
| **Alphabetical Index** | 2-column list with full-width hairlines + chevrons | 1-column list | — |

---

## 6. Component Specifications

### Buttons & Interactive Pills
All buttons use **full pill geometry (`border-radius: 9999px`)**, `height: 40px` (`padding: 10px 16px`, `gap: 8px`), `text-label-lg` (`14px / 20px`, `500`, `0.4px` tracking), fast tactile transitions (`100ms cubic-bezier(0.16, 1, 0.3, 1)`), and **`active:scale-[0.97]`** press feedback:

| Variant | Background | Text | Border / Ring | Hover / Active / Notes |
|---|---|---|---|---|
| **Primary Accent** | `#FA4616` | `#FFFFFF` | None | Hover `#FF9275` (dark) / `#EC3400` (light); focus ring `2px` offset `2px` |
| **Primary High-Contrast (Nav)** | `#FFFFFF` (or `#222222`) | `#111111` (or `#FFFFFF`) | None | Subtle tint shift |
| **Outline Alpha** | `transparent` | `rgba(255, 255, 255, 0.93)` | `1px inset rgba(255, 255, 255, 0.17)` | Hover ring `rgba(255, 255, 255, 0.33)` |
| **Outline Accent** | `transparent` | `#FF9275` | `1px inset #732412` | Hover ring `#B4452C` |
| **Showtime Pill** | `rgba(255, 255, 255, 0.07)` | `rgba(255, 255, 255, 0.93)` | `1px inset rgba(255, 255, 255, 0.33)` | `h: 24px`, `px: 12px`, `py: 4px`, `text-label-md` (`12px`); unavailable = `line-through` + `rgba(255, 255, 255, 0.33)` |
| **Icon Circle** | `rgba(255, 255, 255, 0.07)` | `#FFFFFF` | `shadow-xs` | `40×40px` (drawer close) or `48×48px` (mobile menu) |
| **Underline Action** | `transparent` | Inherited / `#DD2400` | `underline underline-offset-[3px]` | Inline secondary CTAs (*See All Suites*, *Learn More*) |
| **Date Selector** | `transparent` | `#FFFFFF` | `border-bottom: 2px solid rgba(255, 255, 255, 0.17)` | `h: 34px`, `padding: 4px 12px` |

### Cards, Inputs & Overlays
- **Movie Poster Card**: `border-radius: 12px` (`rounded-xl`), `1px` subtle overlay ring (`rgba(255, 255, 255, 0.1)`), section-tinted background (`#671C33` → hover `#882544` + `2px` ring, `transition-all 300ms`).
- **Search Input**: `height: 40px`, `max-width: 400px`, `border-radius: 9999px`, `padding: 0 48px 0 44px` (left search icon), `16px` text, `1px` `#445028` ring on `#232816` fill; error state switches to `2px` `#E57974` ring + `#3D1010` fill.
- **Reservation Drawer (`[data-theme="light"]`)**:
  - **Desktop (`>= 760px`)**: Right-anchored slide-over (`width: 496px; max-width: 100vw; height: 100dvh`), `#F9F9F9` canvas, `shadow-lg`, `40×40px` close circle top-right, 2-column `#FFFFFF` radio-card selector grid (`border: 1px solid #D9D9D9`, `rounded-xl`, suite label left + guest capacity icon/range right), sticky bottom full-width pill CTA.
  - **Mobile (`< 760px`)**: Automatically converts into a bottom sheet (`border-radius: 16px 16px 0 0`, `modal-sheet-in`).
- **Footer**: Full-width `#10120C` dark canvas (`padding: 32px 64px 24px` desktop, `24px` mobile), brand wordmark, multi-column nav links, newsletter capture, and legal links.

---

## 7. Motion, Scroll Choreography & Accessibility

No heavy runtime animation libraries (no GSAP, Framer Motion, or Swiper). All motion is **CSS-first + headless state attributes** (`data-state="open|closed"`, `data-selected="true"`), respecting `prefers-reduced-motion: reduce`:

| Interaction | Curve & Duration | Transform / Effect |
|---|---|---|
| **Button Press** | `100ms cubic-bezier(0.16, 1, 0.3, 1)` | `motion-safe:active:scale-[0.97]` |
| **Card Hover** | `300ms ease` | Background tint lift + `ring-1` → `ring-2` |
| **Desktop Modal / Drawer** | `280ms–320ms cubic-bezier(0.16, 1, 0.3, 1)` | `scale(0.97) translateY(12px)` → `1` (modal) or `translateX(100%)` → `0` (right drawer) |
| **Mobile Bottom Sheet** | `320ms cubic-bezier(0.32, 0.72, 0, 1)` | `translateY(100%)` → `0` |
| **Mobile Nav Sidebar** | `320ms cubic-bezier(0.32, 0.72, 0, 1)` | `translateX(-100%)` → `0` |
| **Dropdown / Popover** | `180ms cubic-bezier(0.16, 1, 0.3, 1)` | `opacity: 0.2; scale(0.93)` → `opacity: 1; scale(1)` |
| **Toast Notifications** | `400ms cubic-bezier(0.21, 1.02, 0.73, 1)` | Spring-overshoot slide + fade |
| **Scroll-Driven Step Reveal** | `@supports (animation-timeline: view())` | `animation-range: entry 100% cover 40%`; `opacity: 0; scale(0.92)` → `1` (fade-only under `prefers-reduced-motion: reduce`) |
| **Validation Error** | `300ms ease` | Horizontal `shake` keyframe |

---

## 8. Production Design Tokens (CSS & Tailwind v4)

```css
/* tokens.css / globals.css */
@theme {
  /* Typography */
  --font-display: "kepler-3-display-variable", "Cormorant Garamond", "Instrument Serif", Georgia, serif;
  --font-serif: "kepler-3-variable", "Cormorant Garamond", "Instrument Serif", Georgia, serif;
  --font-sans: "National2", "DM Sans", "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Dark Canvas & Neutral Surfaces */
  --color-cinema-canvas: #10120c;
  --color-cinema-surface: #232816;
  --color-cinema-surface-weak: #161910;
  --color-cinema-surface-hover: #2e361c;
  --color-cinema-surface-active: #394322;
  --color-cinema-outline: #445028;

  /* Ink */
  --color-cinema-ink: #e4f6be;
  --color-cinema-ink-weak: #cadda2;
  --color-cinema-ink-weaker: #c6d99f;

  /* Accent */
  --color-cinema-accent: #fa4616;
  --color-cinema-accent-hover: #ff9275;
  --color-cinema-accent-dark: #ec3400;
  --color-cinema-accent-outline: #732412;

  /* Light Drawer Theme */
  --color-drawer-canvas: #f9f9f9;
  --color-drawer-surface: #ffffff;
  --color-drawer-ink: #202020;
  --color-drawer-ink-muted: #646464;
  --color-drawer-border: #d9d9d9;

  /* Chromatic Chapter Palettes */
  --color-chapter-red-900: #671c33;
  --color-chapter-red-800: #882544;
  --color-chapter-red-500: #d25b7f;
  --color-chapter-green-900: #3c4728;
  --color-chapter-green-950: #1e2414;
  --color-chapter-gold-900: #261e12;
  --color-chapter-gold-800: #4c3c25;
  --color-chapter-gold-500: #b39262;
  --color-chapter-purple-900: #40273b;
  --color-chapter-purple-800: #5c3855;
  --color-chapter-cyan-900: #1e4b5a;
  --color-chapter-cyan-800: #29667a;
  --color-chapter-rose-900: #4a333a;
  --color-chapter-rose-800: #6a4a55;

  /* Radii & Shadows */
  --radius-card: 12px;
  --radius-sheet: 16px;
  --radius-pill: 9999px;
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.09);
  --shadow-drawer: 0 6px 12px -6px rgba(0, 0, 0, 0.12), 0 8px 24px -4px rgba(0, 0, 0, 0.09);
  --shadow-menu: 0 8px 28px -6px rgba(0, 0, 0, 0.18);

  /* Custom Breakpoint */
  --breakpoint-desktopify: 760px;

  /* Easing */
  --ease-cinema: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-toast: cubic-bezier(0.21, 1.02, 0.73, 1);
}

@keyframes modal-in {
  from { opacity: 0; transform: scale(0.97) translateY(12px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}

@keyframes modal-sheet-in {
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
}

@keyframes sidebar-slide-in {
  from { transform: translateX(-100%); }
  to   { transform: translateX(0); }
}

@keyframes menu-in {
  from { opacity: 0.2; transform: scale(0.93); }
  to   { opacity: 1; transform: scale(1); }
}

@keyframes step-reveal {
  from { opacity: 0; transform: scale(0.92); }
  to   { opacity: 1; transform: scale(1); }
}
```

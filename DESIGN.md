# Tix.africa Design System (Gold Theme — `#8C6D31`)

> **Source**: Live visual and CSS audit of `https://tix.africa` (homepage & `/discover`) across desktop (`1440×900`) and compact/mobile (`<= 991px` / `<= 767px`) viewports, re-themed from coral-orange to a warm burnished gold (`#8C6D31`) palette.

---

## 1. Visual Identity & Aesthetic Principles

This design system preserves Tix.africa's **warm editorial clarity** and **high-energy cultural photography**, elevated with a refined **burnished gold (`#8C6D31`)** brand accent tempered by soft champagne and warm cream tints (`#F6F1E7` / `#FCF9F4`).

- **Canvas-First Surfaces**: Pure white (`#FFFFFF`) is the primary canvas. Section separation uses subtle warm cream gradients (`#FFFFFF → #FCF9F4 → #FFFFFF`) instead of hard horizontal dividers.
- **Restrained Elevation**: Marketing cards rely on surface contrast (`#FFFFFF` over `#FCF9F4`) with zero drop shadow. Functional discovery cards use a razor-thin `#F0F1F1` border paired with a whisper-quiet dual shadow (`0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.1)`).
- **Inverted Hover Feedback**: Primary `#8C6D31` solid buttons invert softly on hover to `#F6F1E7` background with `#8C6D31` text, while outline buttons fill solidly with `#8C6D31` and white text.
- **Photography & Product Framing**: Full-bleed live event photography uses a deep `rgba(0, 0, 0, 0.7)` scrim for guaranteed white-text legibility, while product mockups sit inside clean `16px`-rounded `#F5F5F6` media frames.

---

## 2. Color System

### Brand & Accent Tokens
| Token | Hex / Value | Usage |
|---|---|---|
| `--color-brand-primary` | `#8C6D31` | Primary CTA fill (4.83:1 contrast with white), outline button border/text, active pagination dots, event prices, footer wordmark & column headings, focus borders, chat launcher |
| `--color-brand-hover` | `#745A28` | Pressed / deep accent states (6.5:1 contrast with white) |
| `--color-brand-dark` | `#5C461E` / `#473516` | High-contrast dark accent / badge ink |
| `--color-brand-tint` | `#F6F1E7` | Primary button hover fill (`--event-light-color`), category tile hover fill (soft champagne tint) |
| `--color-brand-cream` | `#FCF9F4` | Warm section gradient midpoint (`.features`, `.testimonial`), homepage footer background |
| `--color-brand-alt` | `#0798D7` | Alternate light-blue theme override (`--brand-color` variant) |
| `--color-brand-alt-tint` | `#E9F2F7` | Alternate light-blue soft surface (`--brand-grey` variant) |

### Neutral & Ink Tokens
| Token | Hex / Value | Usage |
|---|---|---|
| `--color-surface-canvas` | `#FFFFFF` | Primary page canvas, cards, dropdown panels |
| `--color-surface-subtle` | `#F5F5F6` | Feature card media frames, neutral footer variant |
| `--color-surface-elevated` | `#FBFBFB` | Drawer headers and subtle secondary panels |
| `--color-surface-disabled` | `#ECECED` | Disabled button fill |
| `--color-border-hairline` | `#F0F1F1` | Discovery event card borders |
| `--color-border-subtle` | `#E5E7EB` / `#D9D9D9` | Dividers, inactive carousel dots |
| `--color-border-input` | `#94969C` / `rgba(0, 0, 0, 0.5)` | Search bar container border, footer newsletter input border |
| `--color-border-strong` | `#000000` | Filter dropdown pills (`.discover-filter_block`) |
| `--color-ink-primary` | `#161B26` | Primary section headings (`h2`), dark body copy |
| `--color-ink-deep` | `#14142B` / `#000000` | Category labels, testimonial author links, active dark surfaces |
| `--color-ink-body` | `#1F242F` | Discover category headings, secondary body copy |
| `--color-ink-muted` | `#61646C` | Event card date/location metadata, breadcrumbs, disabled text, form labels |
| `--color-ink-placeholder` | `#6B7280` / `#9CA3AF` | Input placeholders, select chevrons |
| `--color-ink-legal` | `rgba(0, 0, 0, 0.7)` | Footer copyright & legal text |
| `--color-scrim-hero` | `rgba(0, 0, 0, 0.7)` | Full-bleed hero image overlay |
| `--color-scrim-poster` | `linear-gradient(360deg, #000 30%, transparent 100%)` | Highlighted event poster bottom fade |

### Semantic Status Tokens
| Status | Foreground / Primary | Background / Soft Tint |
|---|---|---|
| **Success** | `#079455` / `#14C37D` | — |
| **Danger / Error** | `#F04438` / `#EF4444` / `#E5484D` | — |
| **Info** | `#0798D7` / `#52B5FF` | `#E9F2F7` |
| **Warning** | `#A15C00` | `#FFF5DF` |

---

## 3. Typography & Type Scale

### Font Families
- **Primary Geometric Sans (Brand & UI)**: `Avenir, "Avenir Next", Inter, system-ui, sans-serif`
  - `Inter` (variable weights `100..900`) is loaded via Google Fonts as the cross-platform web fallback alongside local/system `Avenir` and `Sailec`.
- **Expressive Script Accent**: `Comforter, sans-serif` (loaded via Google Fonts for selective display accents).
- **Monospace**: `"Fira Code", ui-monospace, SFMono-Regular, Menlo, monospace` (for ticket codes/technical snippets).
- **Base Root Size**: `16px` (`1rem`), default body line-height `1.5` (`24px`).

### Responsive Type Scale

| Role | Desktop (`> 991px`) | Tablet (`<= 991px`) | Mobile (`<= 767px`) | Weight | Line Height (D / T / M) | Tracking | Typical Color |
|---|---|---|---|---|---|---|---|
| **Display Hero (`h1`)** | `60px` | `38px` | `30px` | `900` | `72px` / `45px` / `38px` | `0` | `#FFFFFF` |
| **Section Lead (`h2` large)** | `50px` | `32px` | `24px` | `600` | `62px` / `40px` / `32px` | `0` | `#161B26` |
| **Section Heading (`h2`)** | `48px` | `32px` | `24px` | `600` | `62px` / `40px` / `32px` | `0` | `#161B26` |
| **Category Heading (`h3`)** | `30px` | `30px` | `24px` | `900` | `38px` / `38px` / `32px` | `0` | `#1F242F` |
| **Card / Subheading (`h4` bold)** | `24px` | `20px` | `16px–20px` | `900` | `32px` / `30px` / `20px–30px` | `0` | `#000000` / `#FFFFFF` |
| **Feature Title (`h4` semibold)** | `24px` | `20px` | `20px` | `600` | `32px` / `30px` / `30px` | `0` | `#161B26` |
| **Lead Paragraph / Quote** | `20px` | `16px–18px` | `16px` | `400` | `30px` / `24px–26px` / `22px` | `0` | `#FFFFFF` / `#161B26` |
| **Event Card Title / Author** | `20px` | `16px` | `16px` | `900` | `30px` / `26px` / `22px` | `0.02em` | `#000000` |
| **Body Default (`p`, nav, CTA)** | `16px` | `16px` | `16px` | `400` | `24px` / `24px` / `22px` | `0` | `#161B26` / `#1F242F` |
| **UI Label / Price / Footer Hdg** | `16px` | `16px` | `16px` | `700` | `24px` | `0` | `#14142B` / `#8C6D31` |
| **Metadata / Secondary Info** | `16px` | `14px` | `14px` | `400` | `24px` / `20px` / `20px` | `0` | `#61646C` |
| **Overline / Form Label** | `12px` | `12px` | `10px–12px` | `400–500` | `18px` / `18px` / `16px` | `0` (`uppercase` for overlines) | `#61646C` / `#FFFFFF` |

> [!TIP]
> **Weight Pairing Rule**: Uses **Black (`900`)** for high-impact titles (hero `h1`, event titles, discover headings) and **Semibold (`600`)** for editorial marketing `h2`/`h4` headers, creating a clear distinction between *editorial storytelling* and *transactional event discovery*.

---

## 4. Layout, Spacing & Grid Architecture

### Container Widths & Horizontal Gutters
| Context | Max Width | Desktop Padding | Tablet (`<= 991px`) | Mobile (`<= 767px`) |
|---|---|---|---|---|
| **Global Shell (Header / Footer / Discover)** | `1700px` | `72px` | `40px` | `24px` |
| **Marketing Sections (Categories / Events / Testimonials)** | `1440px` | `70px–72px` | `40px–50px` | `24px` |
| **Search Experience** | `1368px` | `72px` | `40px` | `24px` |
| **Feature Masonry Grid** | `1200px` | `72px` (outer) | `40px` | `24px` |
| **Centered Reading / Hero Stack** | `842px` (`p` max `490px`) | — | — | `24px` |

### Vertical Section Rhythm
- **Hero**: `100vh` (`min-height: 750px`, `max-height: 950px`), content centered with `48px` bottom margin.
- **Standard Marketing Section Padding**: `104px–120px` top/bottom on desktop.
- **Staggered Feature Section**: `padding: 0 72px 200px` to accommodate the `translateY(100px)` offset on even cards.
- **Discover Top Offset**: `padding-top: 120px` (clears the `92px` light header).

### Grid & Flex Patterns
1. **Staggered 2×2 Feature Grid**: `display: flex; flex-wrap: wrap; justify-content: center; gap: 32px`. Cards are `width: 500px; max-width: 45%`; even-indexed cards shift down by `transform: translateY(100px)` on desktop and reset to `translateY(0)` at `<= 991px`.
2. **Popular Events Grid**: `display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px` (`20px` on tablet; single-column stack on `<= 767px`).
3. **Highlighted Events Row**: 4-up horizontal flex row (`width: 24%`, `gap: 1.5%`, `height: 454px`), transitioning to horizontal scroll cards (`245×350px`) on mobile.
4. **Category Strip**: Horizontal scrollable flex strip with `36px` right-margin per tile (`20px` mobile).

### Responsive Breakpoints
- `1700px` — Ultra-wide container cap
- `1250px` / `1100px` / `1024px` — Small laptop refinements
- `991px` — **Primary Tablet Breakpoint**: collapses navbar into mobile drawer (`80px` height), removes feature card stagger, scales headings down
- `767px` — **Primary Mobile Breakpoint**: 1-column grids, `24px` gutters, `100%` width buttons, stacked footer
- `640px` / `500px` / `430px` — Compact mobile fine-tuning

---

## 5. Component Specifications

### Buttons & CTAs
All standard buttons share `border-radius: 8px`, `font-size: 16px`, `line-height: 20px`, `font-weight: 400`, and `transition: color 0.3s ease, background 0.3s ease`.

| Variant | Resting State | Hover State | Dimensions & Padding |
|---|---|---|---|
| **Primary Solid** | Bg `#8C6D31`, Text `#FFFFFF`, Border `none` | Bg `#F6F1E7`, Text `#8C6D31` | `padding: 16px 24px`, `min-width: 360px` (`250px` tablet, `100%` mobile), height `~52px` |
| **Outline Accent** | Bg `transparent`, Text `#8C6D31`, Border `1px solid #8C6D31` | Bg `#8C6D31`, Text `#FFFFFF` | `padding: 16px 24px`, `min-width: 320px` (`250px` tablet, `100%` mobile), height `~53px` |
| **White Solid** | Bg `#FFFFFF`, Text `#8C6D31`, Border `none` | Bg `#F6F1E7`, Text `#8C6D31` | `padding: 16px 24px` |
| **Disabled** | Bg `#ECECED`, Text `#61646C`, `cursor: not-allowed` | — | Same as base |
| **Header CTA (Light Nav)** | Bg `#8C6D31`, Text `#FFFFFF`, Border `none` | Bg `#745A28`, Text `#FFFFFF` | `padding: 10px 24px`, height `~45px` |
| **Header CTA (Dark Hero)** | Bg `transparent`, Text `#FFFFFF`, Border `1px solid #FFFFFF` | Border/Text `#8C6D31` or Bg `#8C6D31` | `padding: 10px 24px`, height `~45px` |
| **Filter Dropdown Pill** | Bg `#FFFFFF`, Text `#000000`, Border `1px solid #000000`, Radius `12px` | Active: Bg `#000000`, Text `#FFFFFF` | `padding: 8px 40px 8px 16px`, height `~41px` |
| **Carousel Arrow** | `48×48px` circle (`border-radius: 50%`), `1px solid #8C6D31`, transparent bg | Bg `#F6F1E7` | Centered `50%` arrow SVG |

### Navigation Bar
- **Desktop Height**: `~92–93px` (`padding: 24px 72px`).
- **Two Themes**:
  - *Hero Overlay (`.white`)*: `position: absolute; z-index: 10`, transparent background, white logo (`113×24px`), white nav links (`gap: 40px`), white search icon (`24×24px`), white outlined *Sign Up* button.
  - *Standard Light*: `#FFFFFF` background, dark `#000000` / `#16181E` links, solid `#8C6D31` *Sign Up* button.
- **Dropdown Menu (Resources)**: `#FFFFFF`, `border-radius: 12px`, `padding: 8px`, `min-width: 168px`, `box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12)`.
- **Mobile (`<= 991px`)**: `80px` tall bar with search icon + `32×32px` hamburger (`gap: 16px`) opening a full-screen white drawer.

### Cards & Tiles
- **Feature Card (`.feature-block`)**: `#FFFFFF`, `border-radius: 16px`, `padding: 32px` (`20px` tablet, `16px` mobile), no border/shadow. Inner media slot: `height: 340px`, `border-radius: 16px`, `background: #F5F5F6`, `margin-bottom: 32px`.
- **Discovery Event Card (`.discover-events_card`)**: `#FFFFFF`, `border: 1px solid #F0F1F1`, `border-radius: 8px`, `padding: 16px`, `min-height: 198px`, `gap: 40px`, `box-shadow: 0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.1)`. Right-side poster thumbnail: `160×170px` (`90×90px` mobile), `border-radius: 4px`, `object-fit: cover`.
- **Highlighted Poster Card**: `border-radius: 16px`, `height: 454px` (desktop), top-aligned cover image (`min-height: 70%`) with bottom black scrim behind centered white uppercase overline (`12px`), title (`24px / 900`), and date (`16px / 500`).
- **Category Tile**: `140×140px` (`120×120px` mobile) `border-radius: 16px` icon container (transparent → `#F6F1E7` on hover) above bold `16px` `#14142B` centered label (`margin-top: 16px`).

### Form Controls & Inputs
- **Newsletter Input**: `background: transparent`, `border: 1px solid rgba(0, 0, 0, 0.5)`, `border-radius: 8px`, `padding: 16px`, `width: 315px`. Focus: `border-color: #8C6D31; outline: 0`.
- **Search Bar Container**: `max-width: 520px`, `border: 1px solid #94969C`, `border-radius: 16px`, `padding: 16px`, borderless inner input flanked by `24×24px` search/clear icons. Focus-within: `border-color: #8C6D31`.
- **Location Bottom Drawer (Discover)**: `width: 490px` (max), `max-height: 70vh`, `border-radius: 16px 16px 0 0`, `#FBFBFB` header.

### Footer
- **Surface**: `#FCF9F4` (homepage) or `#F5F5F6` (neutral event pages), `min-height: 440px`, `padding: 40px 72px`.
- **Structure**: Top row with `#8C6D31` wordmark (`20px` tall) + inline newsletter input/button on the left, two link columns (*Company*, *Follow Us* with `16×16px` social icons, `gap: 120px`) on the right; bottom legal bar with copyright and policy links (`gap: 65px`).

---

## 6. Motion, Iconography & Interaction

- **Button & Link Transitions**: `0.3s ease` on `color` and `background-color`.
- **Client Logo Marquee**: Continuous infinite horizontal loop (`animation: marquee 30s linear infinite; gap: 70px`); logos render at `filter: grayscale(1)` and transition to full color (`grayscale(0)`) on hover.
- **Dropdown Caret**: CSS triangle indicator rotates `180deg` when open.
- **Iconography**: Clean monochrome `2px`-stroke line icons (`16px` social/meta, `24px` header/search, `32px` mobile menu) paired with larger minimal gray line-art category illustrations.

---

## 7. Production Design Tokens

### CSS Custom Properties (`tokens.css`)
```css
:root {
  /* Brand (Burnished Gold) */
  --tix-brand-primary: #8c6d31;
  --tix-brand-hover: #745a28;
  --tix-brand-dark: #5c461e;
  --tix-brand-tint: #f6f1e7;
  --tix-brand-cream: #fcf9f4;

  /* Surfaces & Borders */
  --tix-surface-canvas: #ffffff;
  --tix-surface-subtle: #f5f5f6;
  --tix-surface-elevated: #fbfbfb;
  --tix-surface-disabled: #ececed;
  --tix-border-hairline: #f0f1f1;
  --tix-border-subtle: #d9d9d9;
  --tix-border-input: #94969c;
  --tix-border-strong: #000000;

  /* Ink */
  --tix-ink-primary: #161b26;
  --tix-ink-deep: #14142b;
  --tix-ink-body: #1f242f;
  --tix-ink-muted: #61646c;
  --tix-ink-placeholder: #6b7280;
  --tix-ink-legal: rgba(0, 0, 0, 0.7);
  --tix-scrim-hero: rgba(0, 0, 0, 0.7);

  /* Semantic */
  --tix-success: #079455;
  --tix-danger: #f04438;
  --tix-info: #0798d7;
  --tix-warning-bg: #fff5df;
  --tix-warning-ink: #a15c00;

  /* Typography */
  --tix-font-sans: "Avenir", "Avenir Next", "Inter", system-ui, sans-serif;
  --tix-font-script: "Comforter", cursive;
  --tix-font-mono: "Fira Code", ui-monospace, SFMono-Regular, monospace;

  /* Radii */
  --tix-radius-xs: 4px;   /* Event card thumbnails */
  --tix-radius-sm: 8px;   /* Buttons, inputs, event cards */
  --tix-radius-md: 12px;  /* Filter pills, dropdown menus */
  --tix-radius-lg: 16px;  /* Feature cards, category tiles, search box, posters */
  --tix-radius-full: 9999px;

  /* Elevation */
  --tix-shadow-card: 0 1px 2px 0 rgba(16, 24, 40, 0.06), 0 1px 3px 0 rgba(16, 24, 40, 0.1);
  --tix-shadow-dropdown: 0 12px 32px rgba(0, 0, 0, 0.12);

  /* Layout */
  --tix-header-h-desktop: 92px;
  --tix-header-h-mobile: 80px;
  --tix-container-max: 1700px;
  --tix-container-section: 1440px;
  --tix-container-features: 1200px;
  --tix-gutter-desktop: 72px;
  --tix-gutter-tablet: 40px;
  --tix-gutter-mobile: 24px;

  /* Motion */
  --tix-transition-base: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease;
}
```

### Tailwind CSS v4 `@theme` Snippet
```css
@theme {
  --color-tix-gold: #8c6d31;
  --color-tix-gold-dark: #745a28;
  --color-tix-champagne: #f6f1e7;
  --color-tix-cream: #fcf9f4;
  --color-tix-ink: #161b26;
  --color-tix-ink-deep: #14142b;
  --color-tix-muted: #61646c;
  --color-tix-surface: #f5f5f6;
  --color-tix-border: #f0f1f1;

  --font-sans: "Avenir", "Avenir Next", "Inter", system-ui, sans-serif;
  --font-script: "Comforter", cursive;
  --font-mono: "Fira Code", ui-monospace, monospace;

  --radius-thumb: 4px;
  --radius-control: 8px;
  --radius-pill: 12px;
  --radius-card: 16px;

  --shadow-event-card: 0 1px 2px 0 rgba(16, 24, 40, 0.06), 0 1px 3px 0 rgba(16, 24, 40, 0.1);
  --shadow-popover: 0 12px 32px rgba(0, 0, 0, 0.12);
}
```

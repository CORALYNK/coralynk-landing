# Design Document

## Overview

The Coralynk v0 landing page is a static, framework-free site made of `index.html`, a modular CSS system under `theme/`, and a small `index.js` for behavior. It is Spanish-only (`lang="es"`), mobile-first, and follows `concept/draft-v0.png`.

The page has six blocks in this order: navigation, hero, pillars, connected journal, values and closing call to action. The haptic banner is deferred. The layout leaves room for it between the connected journal block and the values block, so adding it later needs a new section file and one `@import`, nothing else.

Main design decisions:

- Tokens first. Every color, gradient, radius, border and shadow is a CSS custom property. Raw hex values exist only in `theme/colors.css`.
- Brand colors are used as given. Where a brand color is used as text or as a fill behind white text, a darker derived shade is used so contrast passes (see Open Item 10). The exact brand colors stay in decorative fills.
- Progressive enhancement. All content is visible with no JavaScript. JS only adds the mobile menu, a nav "scrolled" state and scroll reveal. Smooth scrolling and the sticky nav are CSS.
- Reusable components. Buttons, cards, gradient text, icons and value items each have one class set that sections reuse.
- Placeholders live in one file (`theme/placeholders.css`). Swapping a final asset means changing one custom property.

### Research Findings

- Native `scroll-behavior: smooth` plus `scroll-margin-top` on anchor targets covers smooth scrolling and the nav offset without JS ([MDN scroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior), [MDN scroll-margin-top](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top)). It must be wrapped in `prefers-reduced-motion: no-preference`.
- `position: sticky; top: 0` keeps the nav in view without taking it out of flow, so no body padding is needed ([MDN position](https://developer.mozilla.org/en-US/docs/Web/CSS/position)).
- `IntersectionObserver` is the standard way to reveal on scroll without scroll listeners ([MDN IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)). If it is missing, the page must show everything.
- `color-mix(in srgb, ...)` is supported in all current evergreen browsers and lets Tints and text shades be derived from the Brand_Palette instead of sampled ([MDN color-mix](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix)).
- WCAG 2.x contrast: 4.5:1 for normal text, 3:1 for Large_Text (24px regular, 18.66px bold) ([WCAG 1.4.3](https://www.w3.org/TR/WCAG21/#contrast-minimum)).
- Gradient text uses `background-clip: text` with a transparent text fill, and needs a solid `color` fallback ([MDN background-clip](https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip)).
- An SVG sprite with `<symbol>` and `<use>` lets one arrow or check icon be reused everywhere and inherit `currentColor` ([MDN use](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/use)).
- Disclosure menus should use a `button` with `aria-expanded` and `aria-controls` ([WAI-ARIA APG Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)).

Estimated contrast values against `#F6F6F6` (computed by hand, to be confirmed by the contrast tests): pure Coral about 2.6:1, pure Heat about 2.8:1, Coral mixed 80% with the ink token about 3.7:1. White on pure Coral is about 2.8:1, and white on Coral mixed 85% with ink about 3.7:1.

## Architecture

### Page structure

```mermaid
graph TD
    A[index.html] --> H[header: Nav_Bar #inicio-nav]
    A --> M[main]
    M --> S1[section Hero #inicio]
    M --> S2[section Pillars #producto]
    M --> S3[section Connected #como-funciona]
    M --> S4[section Values #nosotros]
    M --> S5[section Closing #descarga]
    A --> F[footer]
    A --> J[index.js]
    A --> C[theme/index.css]
```

The Nav_Bar is the `header` landmark. The `main` landmark holds the five content sections. The `footer` holds minimal legal text (the Draft shows none, so it stays a small empty-safe landmark). The Haptic_Banner slot is reserved between #3 and #4.

Anchor mapping (Open Item 8 default): Inicio → `#inicio` (Hero), Producto → `#producto` (Pillars), Cómo funciona → `#como-funciona` (Connected), Sobre nosotros → `#nosotros` (Values).

### Stylesheet architecture

`theme/index.css` is the only stylesheet linked from `index.html`. It imports everything in a fixed order: tokens, then base, then typography, then layout, then components, then sections. Later layers can rely on earlier ones.

```mermaid
graph LR
    I[theme/index.css] --> T1[colors.css]
    I --> T2[borders.css]
    I --> B[base.css]
    I --> TY[typography.css]
    I --> L[layout.css]
    I --> P[placeholders.css]
    I --> C1[components/buttons.css]
    I --> C2[components/cards.css]
    I --> C3[components/icons.css]
    I --> C4[components/gradient-text.css]
    I --> C5[components/reveal.css]
    I --> S1[sections/nav.css]
    I --> S2[sections/hero.css]
    I --> S3[sections/pillars.css]
    I --> S4[sections/connected.css]
    I --> S5[sections/values.css]
    I --> S6[sections/closing.css]
```

Proposed import order in `theme/index.css`:

```css
/* 1. Tokens */
@import url("colors.css");
@import url("borders.css");
/* 2. Base, type, layout */
@import url("base.css");
@import url("typography.css");
@import url("layout.css");
@import url("placeholders.css");
/* 3. Reusable components */
@import url("components/buttons.css");
@import url("components/cards.css");
@import url("components/icons.css");
@import url("components/gradient-text.css");
@import url("components/reveal.css");
/* 4. Sections, one file each */
@import url("sections/nav.css");
@import url("sections/hero.css");
@import url("sections/pillars.css");
@import url("sections/connected.css");
@import url("sections/values.css");
@import url("sections/closing.css");
```

The existing `theme/index.css` rules (`* { padding: 0; margin: 0 }`, the `header` dotted background and `.full-screen-height`) move into `base.css` and `layout.css`. The invalid `background-repeat: 2` becomes `background-repeat: repeat`. The dotted pattern moves from `header` to `body`, so it covers the whole page (Requirement 1.7).

Note on `@import`: it chains requests, which is acceptable for a v0 static page. A build step to bundle CSS can come later without changing the file structure.

### Naming convention

BEM: `block`, `block__element`, `block--modifier`. Examples: `nav-bar`, `nav-bar__link`, `card--pink`, `btn--primary`. Utility classes are prefixed `u-` (for example `u-visually-hidden`). JS state classes are prefixed `is-` (for example `is-open`, `is-scrolled`, `is-visible`).

### Behavior architecture

`index.js` is an ES module loaded with `<script type="module" src="index.js">` (deferred by default). It exports small functions, one per behavior, and calls `init()` once the DOM is ready. Pure decision logic is separated from DOM wiring so it can be tested without a browser.

```mermaid
graph TD
    init --> initMobileMenu
    init --> initStickyNavState
    init --> initScrollReveal
    initMobileMenu --> nextMenuState
    initStickyNavState --> isScrolledPast
    initScrollReveal --> applyReveal
```

### Responsive strategy

Mobile-first. Base styles target below 768px. `@media (min-width: 768px)` is the Tablet_Breakpoint and `@media (min-width: 1024px)` is the Desktop_Breakpoint. Breakpoint values are stored in a comment table in `layout.css` because custom properties cannot be used inside media queries. Content is centered in a container capped at `--container-max` (80rem, 1280px) above 1280px.

## Components and Interfaces

### Design token files

`theme/colors.css` (the only file with raw hex values):

| Token | Value / derivation |
|---|---|
| `--color-coral` | `#FB6C74` |
| `--color-heat` | `#FE597B` |
| `--color-purple` | `#9A66EA` |
| `--color-blue` | `#5274F4` |
| `--color-green` | `#37E29F` |
| `--color-placeholder` | `#B0B0B0` |
| `--color-background` | `#F6F6F6` |
| `--color-white`, `--color-black` | `#FFFFFF`, `#000000` (helpers for mixing) |
| `--color-ink` | `color-mix(in srgb, var(--color-purple) 12%, var(--color-black))`, a near-black with a faint brand hue. Pending Open Item 3. |
| `--color-coral-text`, `--color-heat-text` | brand color mixed 80% with `--color-ink`, for Large_Text gradient fills |
| `--color-coral-button`, `--color-heat-button` | brand color mixed 85% with `--color-ink`, for fills behind white labels |
| `--gradient-coral-heat` | `linear-gradient(90deg, coral, heat)`, decorative fills |
| `--gradient-purple-heat` | `linear-gradient(90deg, purple, heat)`, reserved for the Haptic_Banner |
| `--gradient-text-coral` | gradient from `--color-coral-text` to `--color-heat-text` (Gradient_Highlight) |
| `--gradient-button` | gradient from `--color-coral-button` to `--color-heat-button` (Primary_Button) |
| `--tint-pink-1`, `--tint-pink-2` | `coral` and `heat` mixed with white at about 15 to 25% |
| `--tint-lavender-1`, `--tint-lavender-2` | `purple` mixed with white and with `--tint-pink-*` |
| `--tint-blue-1`, `--tint-blue-2` | `blue` mixed with white |
| `--gradient-card-pink`, `--gradient-card-lavender`, `--gradient-card-blue` | built from the tint tokens |
| `--gradient-orb-*` | radial gradients from tints, used for hero blobs |

Design note on Open Item 10: the "-text" and "-button" shades are the proposed default. Pure `coral` and `heat` remain available for decorative fills. If the user prefers the exact brand colors as a deliberate exception, only these four tokens change.

`theme/borders.css`:

| Token | Purpose |
|---|---|
| `--radius-card` | large card radius (about 1.75rem) |
| `--radius-pill` | `999px` |
| `--radius-orb` | `50%` |
| `--border-light` | `1px solid` a tint of `--color-ink` at low alpha |
| `--shadow-soft` | soft, wide, low-opacity shadow |
| `--shadow-soft-hover` | slightly stronger shadow for card and button hover |
| `--focus-ring` | outline using `--color-blue` plus offset |

`typography.css` defines font faces and font tokens (`--font-body`, `--font-display`, `--font-size-*` in `rem`, `--line-height-*`). `layout.css` defines spacing tokens (`--space-1` to `--space-8` in `rem`), `--container-max`, `--nav-height`, and the shared `.container`, `.section`, `.grid` helpers.

### Typography

- Google Sans variable font: headings and body. Static Bold is a fallback source for bold if the variable font fails.
- Monda: the wordmark "CORALYNK" and eyebrow text.
- Lavishly Yours: not loaded, per Requirement 1.6.
- All `@font-face` rules use `font-display: swap`. Stacks: `"Google Sans", system-ui, -apple-system, "Segoe UI", sans-serif` and `"Monda", system-ui, sans-serif`.
- Font sizes use `rem` with `clamp()` for headings, so they scale with the browser font size (Requirement 13.6).

### Reusable component API

| Component | Classes | Notes |
|---|---|---|
| Primary button | `.btn.btn--primary` | gradient fill, white bold label, pill, `min-height: 2.75rem` (44px), optional trailing arrow icon |
| Secondary button | `.btn.btn--secondary` | white fill, `--border-light`, dark text, trailing arrow via `.icon.icon--arrow` |
| Card | `.card` + `.card--pink` / `.card--lavender` / `.card--blue`, with `.card__icon`, `.card__text`, `.card__action` | modifiers only set `--card-gradient`. Icon, text and button are content. |
| Gradient highlight | `.gradient-text` | `background: var(--gradient-text-coral)`, `background-clip: text`, transparent fill, solid `color` fallback |
| Icon | `.icon` with `.icon--arrow`, `.icon--check`, size modifiers | renders `<svg><use href="#icon-…"></use></svg>`, inherits `currentColor` |
| Value item | `.value-item`, `.value-item__icon`, `.value-item__title`, `.value-item__text` | used four times |
| Mini feature | `.mini-feature` with icon, title, text | used three times in the hero |
| Eyebrow | `.eyebrow` | Monda, small caps style |
| Asset slot | `.asset-slot` | placeholder-aware box with `aspect-ratio` |
| Reveal | `.reveal`, `.is-visible` | opacity and translate transition, at most 600ms |
| Visually hidden | `.u-visually-hidden` | for screen-reader-only text |

State and interaction rules for buttons: hover and `:focus-visible` change brightness, shadow and slight translate within `150ms` (under the 200ms limit). `:focus-visible` always shows `--focus-ring`. All transitions are removed under `prefers-reduced-motion: reduce`.

### HTML section contracts

Every section has an `id` (anchor target), `class="section …"` and a heading. Anchor targets use `scroll-margin-top: var(--nav-height)`.

1. Nav_Bar (`header.nav-bar`): `a.nav-bar__brand` (logo `img` with `alt=""` because the wordmark text next to it names the link, plus `span.nav-bar__wordmark` "CORALYNK"), `button.nav-bar__toggle` (`aria-expanded`, `aria-controls="nav-menu"`, `aria-label="Abrir menú"`), `nav#nav-menu` with `ul.nav-bar__list` of four `a.nav-bar__link`, and `a.btn.btn--primary` "Comenzar".
2. Hero (`section#inicio.hero`): `h1` with `span.gradient-text` "ser tú.", subtext `p`, `a.btn.btn--primary` "Comenzar" with arrow, `ul.hero__features` with three `li.mini-feature`, and `div.hero__visual` with `img` of `hero.png` (width and height set, informative `alt`) over CSS orbs (`span.orb`, `aria-hidden`).
3. Pillars (`section#producto.pillars`): `p.eyebrow`, `h2`, subtitle `p`, `div.pillars__grid` with three `article.card` elements (each with an `h3`, which is the card title: "Breathe", "Journal", "Reflect").
4. Connected (`section#como-funciona.connected`): `img` of `scan-journal.png` on the left, then `h2`, `p`, and `ul.checklist` with four `li` each holding `.icon.icon--check`.
5. Values (`section#nosotros.values`): `h2` (visually hidden, "Por qué Coralynk", so heading levels do not skip) and `ul.values__list` with four `li.value-item` each with an `h3`.
6. Closing (`section#descarga.closing`): `h2` with `span.gradient-text` "contigo siempre", `p`, two `a.store-badge` links (`aria-label="Descargar en Google Play"` and `aria-label="Descargar en App Store"`), and `div.closing__phones` with two `.asset-slot.asset-slot--phone` elements.

A hidden SVG sprite (`<svg hidden>` with `<symbol id="icon-arrow">`, `icon-check`, `icon-breathe-mini`, `icon-write`, `icon-reflect-mini`, `icon-privacy`, `icon-for-you`, `icon-grow`, `icon-habits`) sits at the top of `body`.

Heading outline: `h1` (hero) → `h2` (pillars, connected, values, closing) → `h3` (cards, value items). The hero mini feature titles are `p` or `strong`, not headings, to avoid skipping from `h1` to `h3`.

Copy is written exactly as listed in Requirements 5 to 11, accents and punctuation included.

### Placeholder strategy (`theme/placeholders.css`)

All missing-asset references live in one `:root` block:

```css
:root {
    --asset-phone-breathe: none;   /* swap to url("../assets/img/phone-breathe.png") */
    --asset-phone-journal: none;   /* swap to url("../assets/img/phone-journal.png") */
    --asset-badge-google-play: none;
    --asset-badge-app-store: none;
}
```

`.asset-slot` uses `background-color: var(--color-placeholder)` and `background-image: var(--asset-…)`, with a fixed `aspect-ratio`. When a custom property is set to a `url(...)`, the image covers the slot and the placeholder fill is hidden behind it. The slot carries `role="img"` and an `aria-label`, so the swap changes no markup. Store badge links keep their `aria-label`, and the visible badge text in the placeholder state comes from a `::after` label that is removed when the asset is supplied.

Hero orbs and blobs are `.orb` spans styled with radial gradients from the tint tokens, positioned absolutely around `hero.png`, with `aria-hidden="true"` and `filter: blur()` for softness.

### JavaScript interface (`index.js`)

```js
// Pure logic (unit and property tested without a browser)
export function nextMenuState(state, event)      // state: { open: boolean }, event: 'toggle' | 'link-click' | 'escape'
export function isScrolledPast(scrollY, navHeight) // boolean, scrollY > navHeight
export function applyReveal(visibleIds, entries)  // entries: [{ id, isIntersecting }] -> new Set of visible ids

// DOM wiring (one function per behavior)
export function initMobileMenu(root = document)
export function initStickyNavState(root = document, win = window)
export function initScrollReveal(root = document, ObserverCtor = window.IntersectionObserver)
export function init()
```

Behavior details:

- `initMobileMenu`: finds `.nav-bar__toggle` and `#nav-menu`. On toggle click, applies `nextMenuState`, sets `aria-expanded` and toggles `is-open` on the menu. On click of any link inside the menu, closes it. `Escape` closes it and returns focus to the toggle. At Desktop and Tablet widths the menu is always visible through CSS, so the state has no visual effect there.
- `initStickyNavState`: on `scroll` (passive), toggles `is-scrolled` on the Nav_Bar when `isScrolledPast(scrollY, navHeight)`. The nav itself is `position: sticky` in CSS, so it works even without JS.
- `initScrollReveal`: if `ObserverCtor` is missing, it does nothing and content stays visible. Otherwise it adds `.reveal` to each `section` and observes it. When a section first intersects, it gets `.is-visible` and is unobserved, so reveal happens once. The hidden initial state exists only on elements JS has marked with `.reveal`, so no-JS users see everything (Requirement 14.6).
- Smooth scrolling is `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)`. No JS function is needed.

## Data Models

The page has no runtime data store. The models below are the shapes the code and tests rely on.

### Section and anchor map

```ts
type SectionId = 'inicio' | 'producto' | 'como-funciona' | 'nosotros' | 'descarga';

interface NavLink { label: string; href: `#${SectionId}`; }

const NAV_LINKS: NavLink[] = [
  { label: 'Inicio',         href: '#inicio' },
  { label: 'Producto',       href: '#producto' },
  { label: 'Cómo funciona',  href: '#como-funciona' },
  { label: 'Sobre nosotros', href: '#nosotros' },
];
```

### Component content models

```ts
type CardVariant = 'pink' | 'lavender' | 'blue';
interface PillarCard { variant: CardVariant; title: string; icon: string; text: string; cta: string; }

interface MiniFeature { title: 'Respira' | 'Escribe' | 'Reflexiona'; text: string; iconId: string; }
interface ValueItem   { title: string; text: string; iconId: string; }
interface ChecklistItem { text: string; }
```

### JS state models

```ts
interface MenuState { open: boolean; }                 // aria-expanded === String(open)
type MenuEvent = 'toggle' | 'link-click' | 'escape';
interface RevealEntry { id: string; isIntersecting: boolean; }
type RevealState = ReadonlySet<string>;                // ids that are already visible; only grows
```

### Asset registry

| Slot | Source | State |
|---|---|---|
| Logo | `assets/img/icon.png` | available |
| Pillar icons | `breathe-icon.png`, `journal-icon.png`, `reflect-icon.png` | available |
| Hero visual | `assets/img/hero.png` | available |
| Connected visual | `assets/img/scan-journal.png` | available |
| Page pattern | `assets/img/dotted-white-bg.png` | available |
| Phone mockups (2) | `--asset-phone-breathe`, `--asset-phone-journal` | placeholder |
| Store badges (2) | `--asset-badge-google-play`, `--asset-badge-app-store` | placeholder |
| Hero orbs | CSS radial gradients | generated |
| UI icons (arrow, check, mini features, values) | inline SVG sprite | generated |

Every `img` has `width` and `height` attributes matching the file's intrinsic size, with `max-width: 100%; height: auto` in CSS, so space is reserved before load (Requirement 12.6).

### Responsive layout matrix

| Block | Mobile (<768) | Tablet (768 to 1023) | Desktop (≥1024) |
|---|---|---|---|
| Nav_Bar | brand, toggle, collapsed menu | inline links | inline links + button |
| Hero | 1 column, text then visual | 1 column, wider | 2 columns, min-height `100vh - var(--nav-height)` |
| Pillars | 1 column | 2 columns | 3 equal columns, equal height |
| Connected | 1 column, image first | 1 column | 2 columns, image left |
| Values | 1 column | 2 columns | 4 columns |
| Closing | 1 column | 1 column | 2 columns, phones right |


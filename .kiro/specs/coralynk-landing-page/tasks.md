# Implementation Plan: Coralynk Landing Page

## Overview

Build the static v0 landing page in plain HTML, CSS and JS. Tokens and base styles come first, then reusable components, then the HTML skeleton and one section at a time, and finally `index.js` and a polish pass. Each step leaves the page working. No automated tests are included; review is visual against `concept/draft-v0.png`.

## Tasks

- [ ] 1. Set up design tokens and stylesheet structure
  - [ ] 1.1 Create `theme/colors.css` with the Brand_Palette, ink, "-text" and "-button" shades, gradients and tint tokens
    - Only file allowed to contain raw hex values
    - Use `color-mix(in srgb, ...)` for ink, shades and tints
    - Define `--gradient-coral-heat`, `--gradient-purple-heat`, `--gradient-text-coral`, `--gradient-button`, the three card gradients and the hero orb gradients
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.10, 1.12, 1.13_

  - [ ] 1.2 Rewrite `theme/borders.css` with radius, border, shadow and focus ring tokens
    - `--radius-card`, `--radius-pill`, `--radius-orb`, `--border-light`, `--shadow-soft`, `--shadow-soft-hover`, `--focus-ring`
    - _Requirements: 1.5, 1.10_

  - [ ] 1.3 Create `theme/typography.css`
    - `@font-face` for Google Sans (variable, static Bold fallback) and Monda with `font-display: swap`
    - Do not load Lavishly Yours
    - Font stack tokens, `rem`-based sizes with `clamp()` for headings, line heights, `.eyebrow`
    - _Requirements: 1.6, 13.6_

  - [ ] 1.4 Create `theme/base.css` and `theme/layout.css`
    - Move the reset out of `index.css` into `base.css`
    - Put the dotted background on `body` with `background-repeat: repeat` and the `background` token color
    - Add `scroll-behavior: smooth` inside `prefers-reduced-motion: no-preference` and a global reduced-motion rule that removes transitions and animations
    - Add `:focus-visible` using `--focus-ring`, `.u-visually-hidden`, and `scroll-margin-top: var(--nav-height)` on section anchors
    - In `layout.css` define spacing tokens, `--container-max` (80rem), `--nav-height`, `.container`, `.section`, `.grid` and a breakpoint comment table (768px, 1024px)
    - Remove the old `.full-screen-height` rule if unused
    - _Requirements: 1.7, 2.7, 3.6, 3.9, 5.5, 13.1, 13.4, 13.5, 13.6, 14.3_

  - [ ] 1.5 Create `theme/placeholders.css`
    - `:root` block with `--asset-phone-breathe`, `--asset-phone-journal`, `--asset-badge-google-play`, `--asset-badge-app-store` set to `none`
    - `.asset-slot` and `.asset-slot--phone` with `--color-placeholder` fill, `aspect-ratio` and `background-image` from the asset tokens
    - Badge placeholder label via `::after`
    - _Requirements: 1.9, 12.2, 12.4, 12.5_

  - [ ] 1.6 Rewrite `theme/index.css` as the single entry point
    - `@import` all files in the documented order from the design, with a comment per group
    - _Requirements: 2.1, 2.2, 2.3_

- [ ] 2. Build reusable components
  - [ ] 2.1 Create `theme/components/buttons.css`
    - `.btn`, `.btn--primary` (gradient button token, white bold label) and `.btn--secondary` (white fill, light border, arrow icon)
    - Pill radius, `min-height: 2.75rem`, min width 44px
    - Hover and `:focus-visible` change within 150ms
    - _Requirements: 4.1, 4.2, 4.3, 4.5_

  - [ ] 2.2 Create `theme/components/cards.css`
    - `.card` with radius, border and soft shadow
    - `--card-gradient` set by `.card--pink`, `.card--lavender` and `.card--blue`
    - `.card__icon`, `.card__text`, `.card__action`
    - _Requirements: 7.7_

  - [ ] 2.3 Create `theme/components/icons.css` and `theme/components/gradient-text.css`
    - `.icon`, `.icon--arrow`, `.icon--check` and size modifiers inheriting `currentColor`
    - `.gradient-text` with solid `color` fallback, `background-clip: text`, transparent fill
    - _Requirements: 1.12, 1.13, 2.4_

  - [ ] 2.4 Create `theme/components/reveal.css`
    - `.reveal` (opacity and translate) and `.is-visible`, transition at most 600ms
    - Hidden state applies only to `.reveal`, so no-JS users see everything
    - _Requirements: 14.5, 14.6_

- [ ] 3. Build the HTML skeleton
  - [ ] 3.1 Rewrite `index.html` foundation
    - `lang="es"`, Spanish title containing "Coralynk", viewport meta, link only `theme/index.css`
    - `<script type="module" src="index.js">`
    - Hidden SVG sprite at the top of `body` with arrow, check, mini feature and value icons
    - Landmarks `header`, `main`, `footer` and empty `section` elements with ids `inicio`, `producto`, `como-funciona`, `nosotros`, `descarga`
    - No inline `style` or inline event handlers
    - _Requirements: 2.3, 2.6, 3.1, 3.2, 3.7, 3.8, 5.5_

- [ ] 4. Build the Nav_Bar
  - [ ] 4.1 Add nav markup to `index.html`
    - `a.nav-bar__brand` with `icon.png` (`alt=""`) and "CORALYNK" wordmark
    - `button.nav-bar__toggle` with `aria-expanded="false"`, `aria-controls="nav-menu"`, `aria-label="Abrir menú"`
    - `nav#nav-menu` with links "Inicio", "Producto", "Cómo funciona", "Sobre nosotros" pointing to `#inicio`, `#producto`, `#como-funciona`, `#nosotros`
    - `a.btn.btn--primary` "Comenzar" with `href="#"`
    - _Requirements: 4.4, 5.1, 5.2, 5.3, 5.4, 5.6_

  - [ ] 4.2 Create `theme/sections/nav.css`
    - `position: sticky; top: 0`, Monda wordmark, mobile collapsed menu with `.is-open`, inline links from the Tablet breakpoint, `.is-scrolled` shadow
    - _Requirements: 5.6, 13.1, 13.2, 14.4_

- [ ] 5. Build the Hero_Section
  - [ ] 5.1 Add hero markup to `index.html`
    - `h1` "Un espacio donde puedes ser tú." with `span.gradient-text` on "ser tú."
    - Subtext, `a.btn.btn--primary` "Comenzar" with arrow
    - `ul.hero__features` with three `li.mini-feature`: "Respira" / "Calma tu mente", "Escribe" / "Ordena tus ideas", "Reflexiona" / "Nuevas perspectivas" (titles in `strong`, not headings)
    - `div.hero__visual` with `hero.png` (width, height, `alt`) and `aria-hidden` `.orb` spans
    - _Requirements: 3.3, 3.5, 6.1, 6.2, 6.3, 6.4, 6.5, 12.3, 12.6_

  - [ ] 5.2 Create `theme/sections/hero.css`
    - Single column on mobile, two columns on desktop with text left and visual right
    - Desktop `min-height: calc(100vh - var(--nav-height))`
    - Positioned, blurred radial-gradient orbs, three mini features in a row on larger screens
    - _Requirements: 6.5, 6.6, 6.7, 13.2_

- [ ] 6. Build the Pillars_Section
  - [ ] 6.1 Add pillars markup to `index.html`
    - Eyebrow "Tu bienestar, en equilibrio", `h2` "Tres formas de estar bien", subtitle "Un mismo espacio. Diferentes maneras de cuidarte."
    - Three `article.card` in order Breathe (`card--pink`, `breathe-icon.png`, "Conectar"), Journal (`card--lavender`, `journal-icon.png`, "Escribir"), Reflect (`card--blue`, `reflect-icon.png`, "Conversar"), each with an `h3` and the exact card text
    - Buttons are `a.btn.btn--secondary` with `href="#"`
    - _Requirements: 3.4, 4.4, 7.1, 7.2, 7.3, 7.4, 7.5, 7.7_

  - [ ] 6.2 Create `theme/sections/pillars.css`
    - Grid: 1 column on mobile, 2 on tablet, 3 equal-width and equal-height columns on desktop
    - _Requirements: 7.6, 13.2, 13.3_

- [ ] 7. Build the Connected_Section
  - [ ] 7.1 Add connected markup to `index.html`
    - `scan-journal.png` (width, height, `alt`), `h2` "Tu mundo, ahora conectado", paragraph, and `ul.checklist` with four items using `.icon--check`: "Digitaliza tus páginas", "Organiza tus ideas", "Accede desde cualquier lugar", "Un solo espacio, físico y digital"
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 12.6_

  - [ ] 7.2 Create `theme/sections/connected.css`
    - 1 column with image first on mobile and tablet, 2 columns with image left on desktop
    - Green check icons via the `green` token
    - _Requirements: 1.8, 8.6, 13.2_

- [ ] 8. Checkpoint - Review sections 1 to 4 in the browser
  - Ensure the page loads without errors and matches the Draft so far, ask the user if questions arise.

- [ ] 9. Build the Values_Section
  - [ ] 9.1 Add values markup to `index.html`
    - Visually hidden `h2` "Por qué Coralynk", `ul.values__list` with four `li.value-item`, each with sprite icon, `h3` and text: "Privacidad primero" / "Tus pensamientos son tuyos. Siempre.", "Diseñado para ti" / "Un espacio libre de ruido y de dudas.", "Crece contigo" / "Nuevas funcionalidades en cada etapa.", "Hábitos reales" / "Pequeños momentos, grandes cambios."
    - Leave room for the deferred Haptic_Banner between Connected and Values
    - _Requirements: 10.1, 10.2, 10.4_

  - [ ] 9.2 Create `theme/sections/values.css`
    - 1 column on mobile, 2 on tablet, 4 in one row on desktop
    - `.value-item` styles including icon
    - _Requirements: 10.3, 13.2, 13.3_

- [ ] 10. Build the Closing_Section
  - [ ] 10.1 Add closing markup to `index.html`
    - `h2` "Tu bienestar, contigo siempre" with `span.gradient-text` on "contigo siempre", paragraph "Descarga Coralynk y comienza tu camino hacia una versión más tranquila, más consciente y más tú."
    - Two `a.store-badge` links with `href="#"` and `aria-label` "Descargar en Google Play" and "Descargar en App Store"
    - `div.closing__phones` with two `.asset-slot.asset-slot--phone` elements (`role="img"`, `aria-label`)
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 12.2_

  - [ ] 10.2 Create `theme/sections/closing.css`
    - Single column on mobile and tablet, 2 columns with phones on the right on desktop
    - Store badge sizing with 44px touch target
    - _Requirements: 4.5, 11.4, 13.2_

- [ ] 11. Implement `index.js` behaviors
  - [ ] 11.1 Implement pure functions
    - `nextMenuState(state, event)` for `toggle`, `link-click` and `escape`
    - `isScrolledPast(scrollY, navHeight)` returns `scrollY > navHeight`
    - `applyReveal(visibleIds, entries)` returns a new Set that only grows
    - Export all three
    - _Requirements: 14.1, 14.2, 14.4, 14.5_

  - [ ] 11.2 Implement `initMobileMenu`
    - On toggle click apply `nextMenuState`, update `aria-expanded` and `is-open`
    - Close on menu link click and on `Escape` (return focus to the toggle)
    - _Requirements: 5.6, 14.1, 14.2_

  - [ ] 11.3 Implement `initStickyNavState`
    - Passive `scroll` listener toggling `is-scrolled` on the Nav_Bar through `isScrolledPast`
    - _Requirements: 14.4_

  - [ ] 11.4 Implement `initScrollReveal` and `init`
    - Do nothing if `IntersectionObserver` is missing
    - Otherwise add `.reveal` to each `section`, observe it, add `.is-visible` on first intersection via `applyReveal`, then unobserve
    - `init()` calls the three init functions once the DOM is ready
    - _Requirements: 2.6, 14.5, 14.6_

- [ ] 12. Final polish and wiring
  - [ ] 12.1 Verify the full page against the requirements
    - Check that every `img` has `width`, `height` and the right `alt`, and there is one `h1` with no skipped heading levels
    - Check there are no raw hex values outside `colors.css`, no inline styles or handlers, and all copy matches the requirements exactly
    - Check the layout at 320px, 768px, 1024px, 1440px and 1920px for horizontal scroll and Draft fidelity
    - Check that `getDiagnostics` reports no issues on `index.html`, `index.js` and the CSS files
    - _Requirements: 1.10, 2.6, 3.3, 3.4, 3.5, 12.6, 13.4, 15.1, 15.2, 15.3_

  - [ ] 12.2 Check contrast and the Open Item 10 shades
    - Confirm the Gradient_Highlight stops reach 3:1 and the Primary_Button label is readable against `#F6F6F6` and the button gradient
    - Adjust only the four "-text" and "-button" tokens in `colors.css` if needed
    - _Requirements: 1.11, 1.12, 1.13_

- [ ] 13. Final checkpoint
  - Ensure the page looks right at all breakpoints, ask the user if questions arise.

## Notes

- Per the user's direction, there are no property-based or unit test tasks. Correctness is checked by visual review and diagnostics.
- The Haptic_Banner (Requirement 9) is deferred and has no tasks.
- Placeholders for phone mockups and store badges are swapped by editing `theme/placeholders.css` only.
- Open Items 1 to 10 in the requirements still apply with their default assumptions.

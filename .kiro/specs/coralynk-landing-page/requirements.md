# Requirements Document

## Introduction

Coralynk is a wellbeing and affective technology startup that combines a mobile app, a physical journal and a haptic device. This document defines the v0 landing page for Coralynk, built in plain HTML, CSS and JavaScript with no framework. The visual reference is `concept/draft-v0.png`. The page copy is in Spanish.

The user wants to agree first on visual identity, layout and content, so these requirements describe those three areas in detail. Quality goals are modular code, attention to detail and fidelity to the draft.

The v0 page has six blocks, top to bottom: navigation, hero, three wellbeing pillars, physical-to-digital journal, four value propositions and a closing download call to action. The haptic device banner shown in the Draft is deferred (out of scope for v0) because the device is not developed yet; it is intended to sit between the physical-to-digital journal block and the value propositions when it is added.

Items the user has not yet decided are listed under "Open Items and Assumptions" at the end. Each has a default assumption so work is not blocked.

## Glossary

- **Landing_Page**: The single-page website delivered through `index.html`.
- **Draft**: The reference design at `concept/draft-v0.png`.
- **Nav_Bar**: The top navigation block containing the logo, anchor links and the nav call-to-action button.
- **Hero_Section**: The first content block with the main headline, subtext, call-to-action and mini features.
- **Pillars_Section**: The block titled "Tres formas de estar bien" containing the Breathe, Journal and Reflect cards.
- **Connected_Section**: The block titled "Tu mundo, ahora conectado" describing the physical-to-digital journal.
- **Haptic_Banner**: (Deferred, out of scope for v0.) The block titled "Una experiencia que también puedes sentir" promoting the haptic device.
- **Values_Section**: The block containing four value propositions with icons.
- **Closing_Section**: The final block titled "Tu bienestar, contigo siempre" with store badges.
- **Gradient_Highlight**: A phrase inside a headline rendered with a coral/pink (or purple/pink) gradient text fill while the rest of the headline stays dark.
- **Primary_Button**: A pill-shaped button with a gradient fill.
- **Secondary_Button**: A pill-shaped button with a white fill, light border and an arrow icon.
- **Card**: A container with a large corner radius, light border and soft shadow.
- **Design_Tokens**: CSS custom properties for colors, gradients, borders, radii, shadows, spacing and typography.
- **Brand_Palette**: The seven official brand colors supplied by the user: Coral `#FB6C74`, Heat `#FE597B`, Purple `#9A66EA`, Blue `#5274F4`, Green `#37E29F`, Placeholder `#B0B0B0` and Background `#F6F6F6`.
- **Tint**: A lighter variation of a Brand_Palette color, produced by mixing that color with the background token or white, used for pastel gradients and soft fills.
- **Large_Text**: Text of at least 24px at regular weight, or at least 18.66px at bold weight (3:1 contrast threshold applies).
- **Theme_Stylesheets**: The CSS files inside `theme/`.
- **Placeholder_Asset**: A temporary CSS-drawn shape or neutral image that stands in for an asset not yet supplied.
- **Missing_Assets**: The two Closing_Section phone mockups (Breathe and Journal screens) and the Google Play and App Store badges. None of these exist in `assets/` yet. (The haptic device image is deferred together with the Haptic_Banner.)
- **Available_Assets**: The files in `assets/img`: `icon.png`, `breathe-icon.png`, `journal-icon.png`, `reflect-icon.png`, `dotted-white-bg.png`, `hero.png` (Hero_Section visual) and `scan-journal.png` (Connected_Section visual).
- **Mobile_Breakpoint**: Viewport width below 768px.
- **Tablet_Breakpoint**: Viewport width from 768px to 1023px.
- **Desktop_Breakpoint**: Viewport width of 1024px or more.

## Requirements

### Requirement 1: Visual Identity and Design Tokens

**User Story:** As a designer, I want the page to carry the soft, calm and premium look of the Draft, so that the Landing_Page matches the Coralynk brand.

#### Acceptance Criteria

1. THE Theme_Stylesheets SHALL define the Brand_Palette as seven named Design_Tokens in `theme/colors.css` with these exact names and values: `coral` `#FB6C74`, `heat` `#FE597B`, `purple` `#9A66EA`, `blue` `#5274F4`, `green` `#37E29F`, `placeholder` `#B0B0B0` and `background` `#F6F6F6`.
2. THE Theme_Stylesheets SHALL define the dark headline and body text color as a near-black Design_Token in `theme/colors.css`, derived from the Brand_Palette, pending confirmation in Open Item 3.
3. THE Theme_Stylesheets SHALL define the coral/pink gradient as a named Design_Token running from `coral` to `heat`, and the purple/pink gradient as a named Design_Token running from `purple` to `heat`, in `theme/colors.css`.
4. THE Theme_Stylesheets SHALL define the three Pillars_Section card gradients (pink, lavender, blue) and all soft fills as named Design_Tokens in `theme/colors.css`, each derived as a Tint of `coral` and `heat` (pink), `purple` (lavender) or `blue` (blue), with no raw sampled values.
5. THE Theme_Stylesheets SHALL define card radius, pill radius, light border and soft shadow values as Design_Tokens in `theme/borders.css`.
6. THE Landing_Page SHALL use Google Sans (from `assets/fonts/Google_Sans`) for headings and body text and Monda (from `assets/fonts/Monda`) for the wordmark "CORALYNK" and eyebrow text, loaded through `@font-face` with `font-display: swap` and a fallback font stack. Lavishly Yours is available but SHALL NOT be used until its placement is confirmed (Open Item 2).
7. THE Landing_Page SHALL render the page background with the `background` token (`#F6F6F6`) and the dotted pattern from `assets/img/dotted-white-bg.png`.
8. THE Landing_Page SHALL use the `green` token for accent elements such as the check icons in the Connected_Section checklist.
9. THE Landing_Page SHALL use the `placeholder` token as the fill color of each Placeholder_Asset defined in Requirement 12.
10. THE Theme_Stylesheets SHALL reference every color, gradient, radius, border and shadow through Design_Tokens, with no raw hex values outside `theme/colors.css`.
11. THE Landing_Page SHALL render body text and headline text with a contrast ratio of at least 4.5:1 against the `background` token.
12. THE Landing_Page SHALL restrict the use of `coral` and `heat` as text colors, including Gradient_Highlight fills, to Large_Text.
13. THE Landing_Page SHALL render Gradient_Highlight phrases with a contrast ratio of at least 3:1 against the `background` token (Large_Text threshold), as tracked in Open Item 10.

### Requirement 2: Modular Code Architecture

**User Story:** As a developer, I want the code split by concern, so that each part is easy to find, reuse and change.

#### Acceptance Criteria

1. THE Theme_Stylesheets SHALL separate concerns into distinct files inside `theme/`: tokens (`colors.css`, `borders.css`), base/reset, typography, layout, components (buttons, cards, icons) and one file per page section.
2. THE `theme/index.css` file SHALL act as the single entry point that imports every other Theme_Stylesheet in a documented order.
3. THE Landing_Page SHALL link only `theme/index.css` from `index.html` for site styles.
4. THE Landing_Page SHALL implement buttons, cards and Gradient_Highlight as reusable classes that section stylesheets reuse without duplicating declarations.
5. THE Landing_Page SHALL name CSS classes with a consistent convention across all files.
6. THE Landing_Page SHALL keep behavior code in `index.js`, with one function per behavior, and SHALL contain no inline `style` attributes or inline event handlers in `index.html`.
7. THE `theme/index.css` file SHALL replace the invalid declaration `background-repeat: 2` with a valid `background-repeat` value that tiles the dotted pattern.

### Requirement 3: Document Foundation and Semantic Accessible HTML

**User Story:** As a visitor using assistive technology, I want a well-structured page, so that I can navigate and understand it.

#### Acceptance Criteria

1. THE Landing_Page SHALL declare `lang="es"` on the `html` element.
2. THE Landing_Page SHALL use the landmark elements `header`, `nav`, `main`, `section` and `footer` for their matching roles.
3. THE Landing_Page SHALL contain exactly one `h1` element, located in the Hero_Section.
4. THE Landing_Page SHALL give each section a heading, with the heading levels descending without skipping a level.
5. THE Landing_Page SHALL provide a non-empty `alt` attribute for each informative image and an empty `alt` attribute for each decorative image.
6. WHEN a user navigates with the keyboard, THE Landing_Page SHALL show a visible focus indicator on every link and button.
7. THE Landing_Page SHALL render every interactive control as a native `a` or `button` element.
8. THE Landing_Page SHALL update the document `title` to a Spanish title that includes "Coralynk".
9. WHEN the user's system requests reduced motion, THE Landing_Page SHALL disable non-essential animations and transitions.

### Requirement 4: Reusable Buttons

**User Story:** As a visitor, I want clear and consistent buttons, so that I can recognize actions across the page.

#### Acceptance Criteria

1. THE Landing_Page SHALL provide a Primary_Button style with a coral/pink gradient fill, white text and a pill radius.
2. THE Landing_Page SHALL provide a Secondary_Button style with a white fill, light border, dark text, a pill radius and a trailing arrow icon.
3. WHEN a user hovers over or focuses a button, THE Landing_Page SHALL show a visible state change in less than 200ms.
4. THE Landing_Page SHALL set each button's link target to `#` until the user provides final targets.
5. THE Landing_Page SHALL give each button a touch target of at least 44px by 44px.

### Requirement 5: Navigation Bar

**User Story:** As a visitor, I want a clear top navigation, so that I can reach each part of the page quickly.

#### Acceptance Criteria

1. THE Nav_Bar SHALL display the Coralynk heart logo (`assets/img/icon.png`) followed by the wordmark "CORALYNK" at the left edge.
2. THE Nav_Bar SHALL display the links "Inicio", "Producto", "Cómo funciona" and "Sobre nosotros" in that order.
3. THE Nav_Bar SHALL display a Primary_Button labeled "Comenzar" at the right edge.
4. WHEN a user activates a Nav_Bar link, THE Landing_Page SHALL scroll to the matching section anchor on the same page.
5. THE Nav_Bar SHALL give each anchor target a unique `id` and an offset so the Nav_Bar does not cover the section heading after scrolling.
6. WHILE the viewport is at the Mobile_Breakpoint, THE Nav_Bar SHALL collapse the links into a toggle-controlled menu with `aria-expanded` reflecting its state.

### Requirement 6: Hero Section

**User Story:** As a visitor, I want to understand what Coralynk offers within the first screen, so that I can decide to start.

#### Acceptance Criteria

1. THE Hero_Section SHALL display the `h1` "Un espacio donde puedes ser tú." with "ser tú." as a Gradient_Highlight.
2. THE Hero_Section SHALL display the subtext "Respira, escribe, reflexiona y mantén lo que sientes, dentro y fuera de la pantalla."
3. THE Hero_Section SHALL display a Primary_Button labeled "Comenzar" with a trailing arrow.
4. THE Hero_Section SHALL display three mini features, each with an icon, a title and a short description: "Respira" with "Calma tu mente", "Escribe" with "Ordena tus ideas", and "Reflexiona" with "Nuevas perspectivas".
5. THE Hero_Section SHALL display a coral journal and a phone mockup on the right side, surrounded by pastel blobs/orbs.
6. WHILE the viewport is at the Desktop_Breakpoint, THE Hero_Section SHALL place the text column on the left and the visual composition on the right.
7. WHILE the viewport is at the Desktop_Breakpoint, THE Hero_Section SHALL occupy at least the full viewport height minus the Nav_Bar height.

### Requirement 7: Pillars Section

**User Story:** As a visitor, I want to see the three ways Coralynk helps me, so that I can pick the one that fits my need.

#### Acceptance Criteria

1. THE Pillars_Section SHALL display the eyebrow "Tu bienestar, en equilibrio", the heading "Tres formas de estar bien" and the subtitle "Un mismo espacio. Diferentes maneras de cuidarte."
2. THE Pillars_Section SHALL display three Cards in this order: Breathe, Journal and Reflect.
3. THE Pillars_Section SHALL render the Breathe Card with the pink gradient, `breathe-icon.png`, the text "Tómate un momento para respirar. Guías simples para volver al presente." and a Secondary_Button labeled "Conectar".
4. THE Pillars_Section SHALL render the Journal Card with the lavender gradient, `journal-icon.png`, the text "Escribe lo que sientes, sin juicios. Tus pensamientos siempre contigo." and a Secondary_Button labeled "Escribir".
5. THE Pillars_Section SHALL render the Reflect Card with the blue gradient, `reflect-icon.png`, the text "Habla con tu agente de IA. Organiza tus ideas y descubre nuevas perspectivas." and a Secondary_Button labeled "Conversar".
6. WHILE the viewport is at the Desktop_Breakpoint, THE Pillars_Section SHALL arrange the three Cards in one row of equal width and equal height.
7. THE Pillars_Section SHALL build all three Cards from one reusable Card component, varying only the gradient token, icon and content.

### Requirement 8: Connected Section

**User Story:** As a visitor, I want to see how my paper journal connects to the app, so that I understand the physical-to-digital benefit.

#### Acceptance Criteria

1. THE Connected_Section SHALL display the heading "Tu mundo, ahora conectado".
2. THE Connected_Section SHALL display the text "Lo que escribes en papel también vive en tu app. Escanea las páginas de tu journal y mantén tus pensamientos siempre contigo."
3. THE Connected_Section SHALL display a checklist, in this order, with the items "Digitaliza tus páginas", "Organiza tus ideas", "Accede desde cualquier lugar" and "Un solo espacio, físico y digital".
4. THE Connected_Section SHALL render the checklist as a semantic list with a check icon on each item.
5. THE Connected_Section SHALL display an image of an open handwritten journal with a phone scanning it.
6. WHILE the viewport is at the Desktop_Breakpoint, THE Connected_Section SHALL place the image and the text in two columns, in the same left/right order as the Draft.

### Requirement 9: Haptic Banner (Deferred, out of scope for v0)

The haptic device is not developed yet, so this requirement is not built in v0. The criteria are kept for when the section is added.

**User Story:** As a visitor, I want to learn about the haptic device, so that I know Coralynk offers a more immersive experience.

#### Acceptance Criteria

1. THE Haptic_Banner SHALL display the heading "Una experiencia que también puedes sentir" with "puedes sentir" as a purple/pink Gradient_Highlight.
2. THE Haptic_Banner SHALL display the text "Conecta con nuestro dispositivo háptico para guías de respiración más inmersivas."
3. THE Haptic_Banner SHALL display a button labeled "Conoce más".
4. THE Haptic_Banner SHALL display the haptic device image on the right side.
5. THE Haptic_Banner SHALL render a pastel gradient background with a large corner radius that uses the radius Design_Tokens.

### Requirement 10: Values Section

**User Story:** As a visitor, I want to see the principles behind Coralynk, so that I can trust the product.

#### Acceptance Criteria

1. THE Values_Section SHALL display four items in this order: "Privacidad primero", "Diseñado para ti", "Crece contigo" and "Hábitos reales".
2. THE Values_Section SHALL display for each item an icon, the title and its description: "Tus pensamientos son tuyos. Siempre.", "Un espacio libre de ruido y de dudas.", "Nuevas funcionalidades en cada etapa." and "Pequeños momentos, grandes cambios." respectively.
3. WHILE the viewport is at the Desktop_Breakpoint, THE Values_Section SHALL arrange the four items in a single row.
4. THE Values_Section SHALL build all four items from one reusable component.

### Requirement 11: Closing Section

**User Story:** As a visitor, I want a final prompt to download the app, so that I can start using Coralynk.

#### Acceptance Criteria

1. THE Closing_Section SHALL display the heading "Tu bienestar, contigo siempre" with "contigo siempre" as a coral/pink Gradient_Highlight.
2. THE Closing_Section SHALL display the text "Descarga Coralynk y comienza tu camino hacia una versión más tranquila, más consciente y más tú."
3. THE Closing_Section SHALL display a Google Play badge and an App Store badge as links, each with an accessible name that names the store.
4. THE Closing_Section SHALL display two phone mockups on the right, one showing the Breathe screen and one showing the Journal screen.
5. THE Closing_Section SHALL set each store badge link target to `#` until the user provides final store URLs.

### Requirement 12: Missing Assets and Placeholders

**User Story:** As the product owner, I want the page to be reviewable before all imagery exists, so that we can agree on layout and content now.

#### Acceptance Criteria

1. THE Landing_Page SHALL use the Available_Assets wherever the Draft shows the matching logo or icon.
2. IF an asset in Missing_Assets has not been supplied, THEN THE Landing_Page SHALL render a Placeholder_Asset with the same aspect ratio and position as the matching element in the Draft.
3. THE Landing_Page SHALL render pastel blobs/orbs as CSS gradient shapes until 3D blob assets are supplied.
4. THE Landing_Page SHALL reference each Placeholder_Asset from one clearly named location, so that swapping in the final asset requires changing only that reference.
5. WHEN the user adds a supplied asset to `assets/img`, THE Landing_Page SHALL display that asset without layout changes, as long as the asset keeps the placeholder aspect ratio.
6. THE Landing_Page SHALL reserve width and height for every image so that the layout does not shift during loading.

### Requirement 13: Responsive Behavior

**User Story:** As a visitor on any device, I want the page to be readable and usable, so that I can use it on my phone, tablet or desktop.

#### Acceptance Criteria

1. THE Landing_Page SHALL use a mobile-first CSS approach with min-width media queries at the Tablet_Breakpoint and Desktop_Breakpoint boundaries.
2. WHILE the viewport is at the Mobile_Breakpoint, THE Landing_Page SHALL stack every multi-column block into a single column.
3. WHILE the viewport is at the Tablet_Breakpoint, THE Landing_Page SHALL arrange the Pillars_Section Cards and the Values_Section items in two columns.
4. THE Landing_Page SHALL avoid horizontal scrolling at any viewport width from 320px to 1920px.
5. WHILE the viewport is wider than 1280px, THE Landing_Page SHALL constrain the content to a centered container with a maximum width.
6. THE Landing_Page SHALL size text and spacing with relative units so that text scales when the user changes the browser font size.

### Requirement 14: Page Behavior

**User Story:** As a visitor, I want smooth and polished interactions, so that the page feels premium.

#### Acceptance Criteria

1. WHEN a user activates the mobile menu toggle, THE Landing_Page SHALL open or close the menu and update `aria-expanded`.
2. WHEN a user activates a link inside the open mobile menu, THE Landing_Page SHALL close the menu.
3. WHEN a user activates an in-page anchor link, THE Landing_Page SHALL scroll smoothly to the target section.
4. WHILE the page is scrolled past the Nav_Bar height, THE Nav_Bar SHALL stay fixed at the top of the viewport.
5. WHEN a section enters the viewport for the first time, THE Landing_Page SHALL reveal it with a fade-in transition of at most 600ms.
6. IF JavaScript fails to load, THEN THE Landing_Page SHALL keep all content visible and readable.

### Requirement 15: Fidelity to the Draft

**User Story:** As the product owner, I want the built page to match the Draft closely, so that no design intent is lost.

#### Acceptance Criteria

1. THE Landing_Page SHALL present the six v0 sections in the same top-to-bottom order as the Draft, omitting the deferred Haptic_Banner.
2. THE Landing_Page SHALL reproduce the Spanish copy in Requirements 5 to 11 exactly, including accents and punctuation.
3. WHILE the viewport is 1440px wide, THE Landing_Page SHALL match the Draft's relative positions, proportions and spacing of each section to within 8px.
4. THE Landing_Page SHALL take every color from the Brand_Palette where the Brand_Palette defines it, and SHALL use the Draft only as the reference for Tints and pastel variations that the Brand_Palette does not cover.
5. WHEN the page is compared with the Draft at 1440px width, THE Landing_Page SHALL show the same Gradient_Highlight phrases, button styles and card colors as the Draft.

## Open Items and Assumptions

These items need the user's decision. Each has a default so work can proceed.

1. Missing imagery source: the two Closing_Section phone mockups and the store badges are not in `assets/`. Assumption: use Placeholder_Assets (CSS/SVG shapes and neutral frames) until the user adds files to `assets/img`. Orbs/blobs are CSS gradients and UI icons are inline SVG authored by us. Question: will the user supply the mockups and badges, or should they be generated or sourced?
2. Font: resolved except for one placement. Google Sans (headings and body) and Monda (wordmark and eyebrow text) are supplied in `assets/fonts`. Lavishly Yours (script) was also supplied; assumption: it is not used unless the Draft calls for it. Question: where, if anywhere, should Lavishly Yours be used?
3. Gradient and palette hex values: resolved with the Brand_Palette provided by the user (Coral `#FB6C74`, Heat `#FE597B`, Purple `#9A66EA`, Blue `#5274F4`, Green `#37E29F`, Placeholder `#B0B0B0`, Background `#F6F6F6`), applied in Requirements 1 and 15. Remaining gaps:
   - The dark text color for headlines and body was not in the palette. Assumption: a near-black token derived for the page, to be confirmed. It must reach a 4.5:1 contrast ratio on `#F6F6F6`. Question: does a brand dark color exist?
   - The image may have been cropped. Question: are there additional brand colors beyond these seven?
4. Responsive scope: Assumption: mobile, tablet and desktop, as in Requirement 13. Question: is desktop-only acceptable for v0?
5. Language: Assumption: Spanish only, `lang="es"`, with anchor navigation. Question: is an English version planned?
6. CTA link targets: Assumption: `#` for all buttons and store badges. Question: what are the final targets (app stores, sign-up page, product page)?
7. `index.js` scope: Assumption: mobile menu, smooth scroll, fixed Nav_Bar and scroll reveal, as in Requirement 14. Question: should any of these be dropped or others added?
8. Nav anchors: Assumption: "Inicio" maps to the Hero_Section, "Producto" to the Pillars_Section, "Cómo funciona" to the Connected_Section and "Sobre nosotros" to the Values_Section. Question: is this mapping correct?
9. Breakpoint values: Assumption: 768px and 1024px. Question: does the user prefer other values?
10. Contrast of Coral and Heat text: Coral (`#FB6C74`) on `#F6F6F6` may not reach 4.5:1, so Gradient_Highlight phrases are Large_Text, where the 3:1 threshold applies, and small text must not use Coral or Heat. My own estimate of the contrast against `#F6F6F6` is about 2.6:1 for Coral, 2.8:1 for Heat and 3.6:1 for Purple (to be verified with a contrast checker). That means the coral/pink gradient text may fall short even of 3:1. The white label on the Primary_Button gradient is also about 2.8:1 against Coral, which is below 4.5:1 for normal-size text. Assumption: keep the brand gradients for fills and apply darker shades of Coral and Heat as text-fill stops if Gradient_Highlight fails 3:1. Question: is a darker text-gradient shade acceptable, or should Gradient_Highlight keep the exact brand colors as a deliberate exception? The same question applies to the Primary_Button label (use bold, larger text, or a dark label).

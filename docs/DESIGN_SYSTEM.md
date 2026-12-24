# Shared design system

## Direction
A distinctive Minecraft creator workspace: cinematic world imagery in page content, a restrained dark application shell, emerald utility accents and controlled Ender-purple highlights. Prioritize legibility and lower-end hardware. Do not make the shell resemble a generic admin template or add unrelated platform branding.

## Tokens
`css/tokens.css` defines shared shell semantics: surfaces, text levels, accent/secondary accent, navigation states, borders, focus, statuses, spacing, type sizes, icon sizes, radii, shadow, motion, sidebar width and toolbar height. Existing page colors remain local until deliberately migrated. Avoid defining a competing shell palette in `index.html`.

Theme identifiers stay `dark`, `light`, `emerald`, `ender`; preference storage remains `mmd_site_theme`. Light mode must remain genuinely light with readable contrast. Use semantic tokens in shared shell components and explicit theme overrides only when necessary.

## Typography and spacing
Use the system sans stack declared by `--mmd-font-sans`, which covers Latin and Cyrillic text without a remote font request. Shared shell labels should be readable at 14–16px; group labels are compact but legible. The spacing scale is 4px-based. Avoid shrinking translated labels to fit a fixed row; wrap or reflow instead.

## Navigation and icons
One persistent left navigation on desktop. Use the shared local SVG symbol family in `index.html` with 24px viewBox geometry, `currentColor`, `aria-hidden` for decorative artwork, and distinct silhouettes. Persistent selected state uses one tinted surface and a small accent bar; hover is neutral. Keyboard focus uses a separate visible `:focus-visible` ring. Creator Hub and Community share a destination but remain distinct shortcuts and must not both appear selected.

## Layout and responsive behavior
The brand block occupies the top-left sidebar column and aligns with the 76px content toolbar. Sidebar navigation scrolls internally on short desktop viewports. At 900px and below, the navigation is an off-canvas drawer controlled by an accessible menu button and scrim; the toolbar stays fixed and the page content is offset by its height. At narrow widths, toolbar controls reflow without page-level horizontal scrolling. Test translated labels and actual device widths.

## Motion and accessibility
Shell transitions use short 140–190ms durations and honor `prefers-reduced-motion`. Avoid perpetual or large blur animations. Maintain semantic controls, keyboard access, visible focus, adequate touch targets, meaningful control labels and contrast. Do not hide focus outlines globally.

## Assets
Prefer original voxel artwork, optimized local files, explicit dimensions, appropriate `alt` text and repository-relative URLs. Respect credits and licensing. Do not depend on an external runtime icon CDN. Avoid inventing feature artwork that implies functionality not present.

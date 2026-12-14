# CLAUDE.md — AI Style Guide for nuxt-learning-hub

This file is the authoritative reference for any AI assistant (LLM) working in this codebase.
Read it fully before making any UI or code changes.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Nuxt 3 (file-based routing) |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| Fonts | Self-hosted via Fontsource — Manrope Variable + Lexend Variable (no Google Fonts requests) |
| Icons | Inline SVG through `components/AppIcon.vue` (no icon font) |
| Utilities | VueUse (`@vueuse/nuxt`) |
| Language | TypeScript everywhere (`data/course.ts`, `lib/`, composables, components) |
| Tests | Vitest for the pure modules in `lib/` (`npm test`) |

---

## Design Philosophy — "The Digital Atheneum"

The UI is a **high-end editorial experience**, not a gamified e-learning dashboard.
Think museum-quality presentation: breathing space, typographic hierarchy, and tonal depth over decorative noise.

**Three rules to never break:**
1. No 1px solid borders for sectioning — use background color shifts and whitespace instead.
2. Never pure black (`#000`) or pure red — use `on-surface` (`#191c1e`) and `error` (`#ba1a1a`).
3. No 90-degree corners anywhere — minimum `border-radius: 0.5rem`.

---

## Color Tokens

All tokens are registered in `assets/css/main.css` under `@theme static` (static, so every token is emitted even when only used via `var(--color-…)`) and are available as Tailwind utilities (e.g. `bg-primary`, `text-on-surface`).

### Primary
| Token | Hex | Use |
|---|---|---|
| `primary` | `#00475e` | CTAs, active states, icons, accents |
| `primary-container` | `#1a5f7a` | Gradient pair for primary CTA |
| `primary-fixed` | `#c0e8ff` | Light accent on dark surfaces |
| `primary-fixed-dim` | `#92cfee` | Progress bar fill end, muted accents |
| `on-primary` | `#ffffff` | Text/icons on primary backgrounds |

### Secondary
| Token | Hex | Use |
|---|---|---|
| `secondary` | `#4c616c` | Metadata, badges, secondary labels |
| `secondary-container` | `#cfe6f2` | Chip backgrounds, secondary CTA fill |
| `on-secondary-container` | `#526772` | Text inside secondary containers |

### Tertiary (use sparingly — success/achievement only)
| Token | Hex | Use |
|---|---|---|
| `tertiary` | `#693100` | Warm accent text; **completed lessons and correct quiz answers** |
| `tertiary-fixed` | `#ffdcc6` | Warm chip/badge backgrounds; completed state background |

### Surface (layering system)
Stack surfaces to create depth without borders:

```
surface-container-lowest (#ffffff)   ← content cards
  on top of
surface-container-low   (#f2f4f6)   ← section backgrounds
  on top of
surface-container       (#eceef0)   ← sidebars
  on top of
surface                 (#f8f9fc)   ← page base / body bg
```

| Token | Hex |
|---|---|
| `surface` | `#f8f9fc` |
| `surface-container-lowest` | `#ffffff` |
| `surface-container-low` | `#f2f4f6` |
| `surface-container` | `#eceef0` |
| `surface-container-high` | `#e7e8ea` |
| `surface-container-highest` | `#e1e2e5` |
| `surface-dim` | `#d8dadc` |

### Text
| Token | Hex | Use |
|---|---|---|
| `on-surface` | `#191c1e` | Primary body text |
| `on-surface-variant` | `#40484d` | Secondary/metadata text |
| `outline` | `#70787d` | Decorative separators only. It fails WCAG AA contrast for small text: use `on-surface-variant` for captions and timestamps |
| `outline-variant` | `#c0c8cd` | Divider color (background shift preferred) |

### Feedback
| Token | Hex |
|---|---|
| `error` | `#ba1a1a` |
| `error-container` | `#ffdad6` |

---

## Typography

### Fonts imported in `nuxt.config.ts` → `css`
- **Manrope Variable** (`@fontsource-variable/manrope`) — headlines, section titles, card headings (`font-display`)
- **Lexend Variable** (`@fontsource-variable/lexend`) — body text, labels, UI copy (`font-sans`)
- Icons are inline SVG (see Icons below), not a font

### Rules
- `h1–h6` → Manrope (set globally in `main.css`)
- `body` → Lexend (set globally in `main.css`)
- Metadata labels → all-caps, `letter-spacing: 0.05em`, `on-surface-variant` color
- Never use `font-black` on body text — reserve `font-extrabold` / `font-bold` for Manrope display use

### Type scale
```
Display hero:       font-size: 3.5rem–4.5rem, Manrope 800
Section headline:   font-size: 2rem–2.5rem,  Manrope 700
Card title:         font-size: 1.125rem,      Manrope 700
Body large:         font-size: 1rem,          Lexend 400
Body small / meta:  font-size: 0.75rem–0.875rem, Lexend 400–500
Label / eyebrow:    font-size: 0.7rem, Lexend 500, uppercase, letter-spacing 0.05em
```

---

## Spacing & Layout

- **Max content width:** `1440px` with `px-8` horizontal padding
- **Section vertical padding:** `6rem 0` (≈ `py-24`)
- **Between major sections:** minimum `6rem` gap
- **Card inner padding:** `2rem` standard, `1.5rem` compact
- **Grid gaps:** `1.25rem` (cards), `1.5rem` (bento), `2rem` (large feature grids)

---

## Border Radius Scale

Always use rounded corners. The scale is in `@theme`:

| Class | Value | Use |
|---|---|---|
| `rounded` | `0.25rem` | Micro inputs, tags |
| `rounded-lg` | `0.5rem` | Buttons, small chips |
| `rounded-xl` | `0.75rem` | Standard cards, inputs |
| `rounded-2xl` | `1rem` | Feature cards |
| `rounded-3xl` | `1.5rem` | Hero panels, large containers |
| `rounded-[2rem]` | `2rem` | Course/topic cards |
| `rounded-[2.5rem]` | `2.5rem` | Large hero cards |

---

## Elevation & Shadow

**Ambient shadow formula** (not a hard drop shadow):
```css
box-shadow: 0 0 40px rgba(25, 28, 30, 0.04);   /* resting */
box-shadow: 0 0 40px rgba(25, 28, 30, 0.10);   /* hover   */
```

- Shadow color is always tinted `on-surface` (#191c1e), never pure black.
- Shadow offset is always `0 0` — no directional bias.
- Modals / floating elements: `0 0 40px rgba(25, 28, 30, 0.06)`.
- Never use `shadow-2xl` or larger Tailwind preset shadows — they look too heavy.

---

## Glassmorphism

```css
background: rgba(248, 249, 252, 0.6);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

Use for: fixed nav, video control trays, floating overlays.
Always keep opacity at 60–70% — never fully opaque.

---

## Buttons & CTAs

Use the shared classes from `main.css` (components layer) instead of inline styles:

| Class | Look |
|---|---|
| `.btn` | Base: 2.75rem min height, 0.75rem radius, focus ring, press scale(0.98) |
| `.btn-primary` | `primary` → `primary-container` gradient, white text, hover `brightness(1.08)` |
| `.btn-secondary` | `secondary-container` fill, `primary` text |
| `.btn-ghost` | Transparent, tinted hover |

Other shared classes: `.card` (lowest surface, 1.5rem radius, ambient shadow), `.field` (inputs/selects/textarea), `.eyebrow` (uppercase label).
Done/success state: `bg-tertiary-fixed text-tertiary` (see `LessonCompleteButton.vue`).

### Button shape
Minimum `border-radius: 0.5rem`. Pill buttons use `border-radius: 9999px`.

---

## Icons — inline SVG

Icons come from `components/AppIcon.vue`, a small stroke-icon set (24px grid, `currentColor`):

```html
<AppIcon name="check-circle" :size="18" class="text-primary" />
```

To add an icon, add its path data to the `ICONS` map in `AppIcon.vue` (`|` separates sub-paths). Decorative icons are `aria-hidden`; if an icon is the only content of a button, give the button an `aria-label`.
Do not reintroduce an icon font or a CDN `<link>`: the app makes no third-party requests until the learner presses play on a video.

---

## Animations & Motion

### CSS transitions (Tailwind)
```
transition-all duration-300   → card hover states
transition-transform duration-500–700 → image zoom, rotations
transition-colors duration-200 → text/bg color changes
```

### SVG animations — use SMIL, not CSS transforms
For SVG elements, use `<animateTransform>` and `<animate>` instead of CSS `animation` with `transform-origin`. More reliable cross-browser in SSR/Nuxt context:

```xml
<!-- Rotation around a center point -->
<animateTransform attributeName="transform" type="rotate"
  from="0 250 250" to="360 250 250" dur="12s" repeatCount="indefinite"/>

<!-- Float (translate up/down) -->
<animateTransform attributeName="transform" type="translate"
  values="0,0; 0,-10; 0,0" dur="3s" repeatCount="indefinite"/>

<!-- Blinking -->
<animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/>
```

SMIL ignores `prefers-reduced-motion`, so call `svg.pauseAnimations()` when it matches (see `components/HeroArt.vue`).

### Hover pattern for cards
Use Tailwind: `shadow-ambient` at rest and `hover:shadow-ambient-hover` (tokens in `@theme`). Do not use inline `onmouseover` handlers.

---

## Styling approach

Tailwind utilities backed by the `@theme static` tokens, plus the small set of shared classes in `main.css` (`.btn*`, `.card`, `.field`, `.eyebrow`). Use inline `style` only for one-off values that have no token. Never hard-code a token's hex in a component when a utility exists.

---

## Component Conventions

### Naming
- Pages: `pages/[name].vue` or nested dynamic routes
- Components: PascalCase filenames, e.g. `LessonQuiz.vue`
- Avoid `.client.vue`: read browser-only state (localStorage, clipboard support) after mount instead, so server and client markup match. Progress is read in `useProgress`'s `onMounted` and gated by `ready`.

### Script style
- Use `<script setup>` with TypeScript where possible
- Use `defineProps<{...}>()` generic syntax for type-safe props
- Use `defineEmits<{(e: 'name', value: Type): void}>()` for typed emits

### Composables
- Stored in `composables/` — auto-imported by Nuxt
- Return plain objects or `computed` refs, not reactive proxies where avoidable

---

## File Structure Quick Reference

```
assets/css/main.css          ← Tailwind import, @theme static tokens, base + shared component classes
data/course.ts               ← ALL course content (chapters, lessons, code samples, quizzes, video ids)
lib/course.ts                ← Pure helpers + types: flatten, findLesson, neighbours, totals, search, scoreQuiz
lib/progress.ts              ← Pure progress logic + legacy migration (no storage access)
composables/useCourse.ts     ← { course, lessons, totals }
composables/useProgress.ts   ← Shared progress state, localStorage persistence, cross-tab sync
composables/useToast.ts      ← Toast with optional action (Undo, Next lesson)
layouts/default.vue          ← Skip link, slot, toast host
pages/index.vue              ← Landing
pages/course.vue             ← Shell: sticky header, sidebar (CourseNav), mobile drawer, error boundary
pages/course/index.vue       ← Overview: progress, pace planner, chapter cards, reset + undo
pages/course/chapter/[chapterSlug]/lesson/[lessonSlug].vue ← Lesson (validate() → 404 for unknown slugs)
components/                  ← AppIcon, CodeBlock, CourseNav, HeroArt, LessonCompleteButton, LessonNotes,
                               LessonQuiz, ProgressBar, VideoPlayer (click-to-load youtube-nocookie)
error.vue                    ← 404 / generic error page
tests/                       ← Vitest unit tests for lib/
nuxt.config.ts               ← Tailwind vite plugin, fontsource CSS, VueUse module, head defaults
```

Lesson ids are `"<chapterSlug>/<lessonSlug>"`. Keep slugs stable: they are the URLs and the progress keys.

---

## What NOT to Do

| Avoid | Instead |
|---|---|
| `border: 1px solid` for sectioning | Shift background color between surface tokens |
| `color: #000` or `color: black` | Use `#191c1e` (`on-surface`) |
| `box-shadow` with a directional offset | Use `0 0 40px rgba(25,28,30,0.06)` ambient glow |
| `border-radius: 0` (sharp corners) | Minimum `0.5rem` |
| `@import url(...)` or `<link>` to Google Fonts / icon fonts | Self-host with Fontsource, import in `nuxt.config.ts → css` |
| `outline` colour for small text | `on-surface-variant` (passes AA) |
| Hidden checkboxes or `onmouseover` handlers | Real `<button>`/`<input>` with Tailwind hover and focus styles |
| Fabricated testimonials or stats | Compute figures from `data/course.ts`; leave social proof out |
| Reading `localStorage` during setup/SSR | Read in `onMounted` (see `useProgress`) |
| CSS `animation` with `transform-origin` on SVG elements | Use `<animateTransform>` SMIL attributes |
| Heavy Tailwind shadows (`shadow-2xl`, `shadow-xl`) | `shadow-ambient` / `shadow-ambient-hover` |
| Adding features or refactoring not asked for | Only change exactly what was requested |
| Shipping a change without `npm test` and `npm run build` | Run both; the build must stay free of hydration warnings |

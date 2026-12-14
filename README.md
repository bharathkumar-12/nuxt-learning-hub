# Learning Hub

A course platform for **Mastering Web Development**: 6 chapters, 30 short lessons, from how the web works to deploying a Vue app. Each lesson has a video, a written summary, a code example, a two-question quiz and a notes box. Progress, notes and quiz results are saved in the browser, so there is no account and no backend.

**[Live demo →](https://darling-cuchufli-f007f1.netlify.app/)** (the owner's Netlify deployment; it shows whichever version was last deployed there)

![Landing page](docs/screenshots/landing.png)

| Course overview and pace planner | Lesson with quiz feedback and notes |
| --- | --- |
| ![Course overview](docs/screenshots/overview.png) | ![Quiz and notes](docs/screenshots/quiz.png) |

## What it does

- **Landing page** built from the course data (chapter, lesson and time totals are computed, never typed in). The main button becomes *Continue learning* once you have started.
- **Course overview** (`/course`): overall progress, time left, a **pace planner** ("3 hours a week → finish around 29 December") and a card per chapter with its own progress and Start / Continue / Review button. *Reset progress* has an Undo.
- **Lesson page**: breadcrumb, video, *Mark as complete* (with a "Next lesson" toast action), summary, three learning outcomes, a copyable code sample, a quiz that explains every answer, per-lesson notes and previous / next navigation that crosses chapter boundaries.
- **Sidebar** with lesson search, per-chapter counts and a completion tick on each lesson. On phones it becomes a drawer (a native `<dialog>`, so Escape, focus trapping and focus return come for free).
- **Resume**: the last lesson you opened is remembered and powers every "Continue" button.
- **Real 404s** for unknown lesson URLs (HTTP 404 plus a friendly page), and an error boundary around lessons.

### Accessibility and quality

- Skip link, one `h1` per page, visible focus rings, keyboard-operable everything (the old hidden-checkbox completion control is now a real button).
- State is never shown by colour alone: quiz answers say "Correct answer" / "Your answer", completed lessons carry a check icon.
- Respects `prefers-reduced-motion` (CSS transitions and the hero's SVG animation are paused).
- Fonts are self-hosted (Fontsource) and icons are inline SVG: no Google Fonts or icon-font requests. The YouTube embed is a click-to-load facade on `youtube-nocookie.com`, so nothing third-party loads until you press play.
- Verified with axe (WCAG 2.1 AA + best-practice rules) on the landing page, overview, 404, mobile drawer and all 30 lessons.

## Tech stack

Nuxt 3.21 · Vue 3.5 · TypeScript · Tailwind CSS 4 (`@tailwindcss/vite`) · VueUse · Vitest. No UI kit, no state library: progress is a small pure module (`lib/progress.ts`) behind one composable.

## Getting started

Requires Node 20.19+ or 22.12+ (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm test           # unit tests (Vitest)
npm run typecheck  # vue-tsc via Nuxt
npm run build      # production build into .output/
npm run preview    # serve the production build
```

## How it is organised

```
data/course.ts        all course content: chapters, lessons, code samples, quizzes
lib/course.ts         pure helpers: flatten, find, neighbours, totals, search, quiz scoring
lib/progress.ts       pure progress logic: toggle, resume, time left, finish estimate, legacy migration
composables/          useCourse, useProgress (localStorage + cross-tab sync), useToast
components/           CourseNav, LessonQuiz, LessonNotes, CodeBlock, VideoPlayer, ProgressBar, AppIcon, ...
pages/                landing, /course overview, lesson route, course shell with sidebar
tests/                Vitest unit tests for lib/
```

Add or edit lessons in `data/course.ts`; routes, navigation, totals and search update from it. Lesson URLs keep their original slugs, so existing links still work.

## Things worth knowing

- **Videos are placeholders.** Every lesson currently points at the same YouTube video. Set `videoId` on a lesson in `data/course.ts` to give it its own.
- **Progress lives in this browser** (`localStorage`, key `learning-hub:v1:progress`). Clearing site data clears progress, and it does not sync between devices. The data layer is isolated in `useProgress`, so swapping in an API later touches one file.
- **Old progress is migrated.** Progress saved by the previous version (`progress` key) is converted once on first load; the old key is left untouched.
- Lesson text, code samples and quiz questions are original summaries written for this app. The course is a demo, not an accredited curriculum.

## Design notes

The look follows the "Digital Atheneum" guide in [`CLAUDE.md`](CLAUDE.md): tonal surface layering instead of borders, ambient shadows, Manrope for headings and Lexend for body text.

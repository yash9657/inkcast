# Inkcast design system

Two surfaces, two systems:

- **Part 1, the studio: "Ink, paper, highlighter".** Everything behind Create, Library, Settings and Project. Tokens in `apps/web/app/globals.css`.
- **Part 2, the public site: "Worked Example".** The landing page, examples, sign-in, sign-up, shared films, 404 and error. Tokens in `apps/web/app/site.css`, scoped to `.site`.

The studio did not change when the public site was redesigned in December 2026. Every public page uses part 2.

# Part 1. The studio: Ink, paper, highlighter

The October 2026 revamp. It replaces the evergreen "editorial studio" system. This document is the visual and interaction authority; product behaviour lives in `PRODUCT.md`.

## 1. The idea

Inkcast's output is blue-black ink drawn on a white board. The interface is the **page that ink lands on**: quiet, warm, typographic, so the drawings carry the colour and the personality.

There are three ingredients, and nothing else is decorative:

| Ingredient      | Role                                                        | Never                       |
| --------------- | ----------------------------------------------------------- | --------------------------- |
| **Ink**         | Text, icons, primary buttons, selected edges                | Large tinted backgrounds    |
| **Paper**       | Page, cards, recessed wells, borders                        | Pure white or pure grey     |
| **Highlighter** | Behind the words that matter; the fill of a selected choice | Body text, buttons, borders |

The highlighter is used the way a student uses one: rarely, on purpose. One marked phrase per screen at most. If everything is highlighted, nothing is.

**Not this:** gradients, glass panels, glowing blobs, emoji bullets, purple, icon-in-a-tinted-square feature grids, invented stats or testimonials, slogan triplets ("Your words. Your video. Your way."), filler microcopy ("Your creative workspace").

## 2. Principles for every screen

1. **One obvious next step.** One primary (ink) button per view. Everything else is secondary, ghost or a link.
2. **Say what it is in plain words.** Headlines describe the outcome ("Explain anything with a hand-drawn video"), not a mood.
3. **Defaults first, options on request.** A first-time creator sees the source box, format and length. Voice, style, title and providers are behind "More options" with a one-line summary of the current choices.
4. **Show the real output.** Real thumbnails, real films. Illustrations are labelled as illustrative.
5. **Every state has words.** Loading says what is happening, empty says what to do, errors say how to recover (use `Callout`).
6. **Nothing below 360px breaks.** No horizontal scroll, 44px touch targets.

## 3. Tokens

`apps/web/app/globals.css` is the source of truth, in three layers:

1. **Primitive scales:** `--ink-950…400`, `--paper-50…400`, `--hl-300…700`, `--blue-500/300`. Use these only inside token definitions.
2. **Semantic roles:** `--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`, `--border`, `--border-subtle`, `--input`, `--primary(-foreground)`, `--accent` (hover surface), `--accent-soft` + `--accent-border` (selected), `--highlighter`, `--ring`, `--link`, and the status colours `--success`, `--warning`, `--destructive`, `--info`. The dark theme swaps these roles, never component classes.
3. **Tailwind utilities** via `@theme inline`: `bg-card`, `text-muted-foreground`, `border-border-subtle`, `bg-highlighter`…

The whiteboard palette (`--paper`, `--ink`, `--ink-blue/red/green/amber/violet`) previews the exported video and stays light in both themes.

### Colour roles

| Token                         | Light                 | Dark                          | Use                        |
| ----------------------------- | --------------------- | ----------------------------- | -------------------------- |
| `background`                  | paper-100 `#faf9f5`   | ink-950 `#0c0f16`             | Page                       |
| `card`                        | paper-50              | ink 0.205                     | Working surfaces           |
| `muted`                       | paper-200             | ink 0.235                     | Wells, inactive segments   |
| `foreground`                  | ink-900               | paper                         | Text                       |
| `muted-foreground`            | ink-600 (≥ 4.5:1)     | 0.74 L                        | Secondary text             |
| `border` / `border-subtle`    | paper-400 / 300       | 0.32 / 0.27 L                 | Separation                 |
| `input`                       | 0.72 L (3:1 boundary) | 0.5 L                         | Control edges              |
| `primary`                     | ink-900               | paper                         | The one primary action     |
| `accent-soft`/`accent-border` | highlighter 32% / ink | highlighter 12% / highlighter | Selected tiles and choices |
| `ring`                        | blue-500              | blue-300                      | Focus only                 |

### Type

| Role            | Face                   | Size                     | Where                              |
| --------------- | ---------------------- | ------------------------ | ---------------------------------- |
| `display-xl`    | Newsreader 420         | clamp 42 → 80px, lh 1.02 | Unused since the public site moved |
| `display-lg`    | Newsreader 430         | clamp 32 → 52px          | Unused since the public site moved |
| `display-md`    | Newsreader 450         | clamp 28 → 38px          | App page titles (h1)               |
| h3 / card title | Inter 600              | 16–18px                  | Cards, steps, groups               |
| body            | Inter 400              | 16px / 1.625             | Prose                              |
| UI label        | Inter 500              | 14px                     | Buttons, labels, tabs              |
| meta            | Inter 400–500          | 12px                     | Timestamps, hints                  |
| `eyebrow`       | Inter 600 caps +0.06em | 12px                     | Rare group labels                  |
| mono            | JetBrains Mono         | 12px, `tabular`          | Timecodes, aspect ratios, keys     |
| hand            | Shantell Sans          | any                      | Only when quoting the board        |

`h1` and `h2` default to the serif; `h3`–`h6` default to the sans. Never set UI controls in the serif.

### Space, radius, elevation, motion

- **Spacing:** 4px base. Inside a control 8–12px; between related controls 16–24px; between groups 32–48px; between page sections 80–112px.
- **Layout:** `container-page` (72rem) for pages, `container-content` (60rem) for app forms, `--reading-width` 40rem for prose. Gutter `clamp(16px, 4vw, 40px)`.
- **Radius:** controls 10px (`rounded-md`), boards 12px (`rounded-lg`/`xl`), cards 16px (`rounded-xl`), feature panels 24px (`rounded-3xl`), buttons, chips and segmented controls are pills.
- **Elevation:** flat by default, hairline borders. `shadow-card` for resting cards that need lift, `shadow-pop` for the composer and menus, `shadow-overlay` for dialogs and the hero film.
- **Motion:** 140ms for state, 200ms for layout, `ease-out` (expo). Hover lifts are ≤ 2px. All non-essential motion stops under `prefers-reduced-motion`.

## 4. Components

Everything comes from `components/ui`. If a screen needs something new, add a primitive there.

- **Button.** Pill. `default` (ink), `secondary` (card + border), `outline`, `ghost`, `link`, `destructive`. Sizes xs 28 / sm 36 / default 40 / lg 48.
- **Input / Textarea / Select.** 44px, 10px radius, `border-input`. Focus darkens the border to ink and adds a soft highlighter halo.
- **Tabs.** Segmented pill: `muted` track, the active segment is a raised `card` pill.
- **TileGroup.** Native radios. Selected = `accent-soft` fill, ink edge, and an ink check disc (state is never colour alone).
- **Callout.** `info | warning | destructive | success`, with icon, title, body, optional action. Use for every caveat and error that belongs to content.
- **Chip.** A quiet pill that fills something in: starter questions, examples, edit suggestions. `on="page" | "card"` keeps it one step off its surface. `chipVariants()` for links.
- **Badge.** `default` is a highlighter tag; `neutral`, `success`, `warning`, `destructive` are tinted without borders.
- **`marker` utility.** The highlighter swash behind inline text. Wraps line by line.

## 5. Surfaces

- **Studio shell.** One sticky top bar: logo, Create / Library / Settings, theme, account. No sidebar, no taglines, no footer.
- **Create.** A single centred column: "What do you want to explain?", the source (write / upload / link), starter chips, format and length, a "More options" disclosure (voice, style, title, providers) with its summary, and the Create button.
- **Library.** Title + count + New video. Search and filters. Cards show the real `thumbnail.png`, title, duration, age; status only when not ready.
- **Project.** Back link, serif title, meta, caveats as one Callout, one primary action (Download) beside Share and an overflow menu. Player first, storyboard beside it, refine box beneath.
- **Settings.** "Inkcast works without any keys." Providers as cards with connected state, key field and validation.

## 6. Brand

`assets/brand/geometry.json` is the single geometry: a rounded tile, a pen stroke with a cut nib, and a play shape. Colours come from `--mark-tile`, `--mark-stroke`, `--mark-play`: an ink tile with a paper stroke and a highlighter play in light; a highlighter tile with ink marks in dark. `assets/brand/make-brand-assets.mjs` regenerates the SVG marks, favicon, Apple icon, social card and the renderer's signature from those tokens. The wordmark is lowercase "inkcast" in Inter 600 at -0.03em.

## 7. Accessibility

Visible focus on everything (2px `ring` with a paper gap on filled controls). Labels stay visible; placeholders are examples. Text contrast ≥ 4.5:1 and control boundaries ≥ 3:1 in both themes. Highlighter is never the only signal of state. Reduced motion is respected. Skip link targets `#main` on every layout.

# Part 2. The public site: Worked Example

## The idea

The page is one Inkcast lesson. It opens on a real question, scrolling draws the answer, and the last drawing becomes a real film. The effect is the product, so it cannot be borrowed by changing the colours. Everything else on the page stays still.

## Rules

1. **One signature movement per page.** On the landing page it is the lesson; on /examples one pen draws the row of small boards; elsewhere the one drawing draws itself once. No fade-ups, marquees, parallax or hover lifts.
2. **Drawings come from the renderer.** Never hand-code a stand-in for output. Add a board to `packages/render/scripts/export-site-drawings.mts`, then run `pnpm --filter @inkcast/render site-drawings`.
3. **Say where things come from.** Narration is quoted word for word from a film's captions. Drawings made for the site are described that way. No invented numbers, quotes or logos, and say what the product does badly.
4. **Left-aligned, square and flat.** No pills, cards with borders, shadows, gradients, eyebrows, numbered sections or highlighted headline words.
5. **Hosted and self-hosted differ.** Hosted films stop at about 75 seconds and cannot be edited. Copy that depends on this branches at build time (`deployment.ts`).
6. **A question box says what a question needs.** With no model key, a question on its own gives a film that only repeats it. The note is part of `PromptBox`. Suggestions are ready-made notes from the studio (`prompts.ts`), which work without a key.

## Tokens

| Token          | Value     | Means                                        | Contrast on white |
| -------------- | --------- | -------------------------------------------- | ----------------- |
| `--site-ink`   | `#14213d` | Objects, text                                | 16.0:1            |
| `--site-blue`  | `#1f4fe0` | Signals and position; links to act on, focus | 6.5:1             |
| `--site-red`   | `#d7263d` | What to notice                               | 5.0:1             |
| `--site-green` | `#0b7a4b` | Landscape; success                           | 5.4:1             |
| `--site-mute`  | `#56627b` | Secondary text                               | 6.2:1             |
| `--site-board` | `#eef2f6` | The board, and full-width bands              |                   |

The page is true white. It is a whiteboard, so there is **one theme**: a visitor's dark setting changes nothing here. `.site` also re-points the shared semantic roles (`--primary`, `--border`, `--ring`, radii and so on), so `components/ui` primitives placed inside it take the public look with no props.

**Type.** Familjen Grotesk 600 for headings and the wordmark. Atkinson Hyperlegible Next for everything read or operated, 18px by default and never under 16px (commands go to 14px on phones). Shantell Sans only inside drawings. JetBrains Mono only for commands. The first two load from `lib/site-fonts.ts`, on public pages only.

**Shape.** Corners 3px. Side gutter `max(5vw, 18px)`. Boards run to the edge of the screen.

## Building blocks: `components/site`

- `SiteShell`: every public page goes inside it. Header, `<main id="main">`, footer, fonts and the `.site` scope. Pass `header={null}` or `footer={null}` to drop one.
- `SiteHeader`, `SiteFooter`, `SiteLogo`. Links come from `sectionLinks` in `components/marketing/site-config.ts`. GitHub shows only when `NEXT_PUBLIC_INKCAST_REPO_URL` is set. The public site signs itself with the wordmark; the tile mark stays in the studio and the favicon.
- `PromptBox`: a plain GET form to `/studio?topic=`, with the note about model keys. Works without JavaScript. It shares the studio's 20-character minimum and says what to do about a shorter text.
- `Drawing`: a board as inline SVG, `play`, `scroll` or `still`.
- `Film`: a still, then the native player. Fetches no video before play, recovers from a failed download, and pauses any other film. `data-state` is `idle`, `playing` (which includes loading), `paused` or `failed`. `button="below"` keeps play off a busy drawing.
- `SplitPage`: one message beside one drawing. Sign-in, sign-up, 404 and error.
- Classes: `site-gutter`, `site-title` (h1), `site-heading` (h2), `site-lede`. Buttons are `Button` from `components/ui`.

## Pages

- **/examples** (`examples/`, data in `films.ts`). Each film's section is painted its own board colour, measured from the video, so the frame has no edge. Layout follows the film's shape: wide ones bleed off one side, the tall and the square stand side by side at one height. The "Written by" line is provenance: Inkcast wrote only the GPS film, from the document `examples/benchmarks/gps/source.md`, and it was then repaired by hand. The other five storyboards are in `examples/films/`.
- **Sign-in, sign-up.** Clerk's widget is themed in `app/(auth)/clerk-appearance.ts` with style objects. Class names do nothing there, because Clerk's own styles are unlayered.
- **Share.** The film first, sized to fit the window with its title. A tall or square one puts the title beside it. Unfinished and failed films each have their own drawing and sentence.
- **404 and error.** Loaded on demand (`stops/`), because Next ships the root 404 and error page with every route and the studio must not load this site's styles.

## Motion

The markup is always the finished drawing. `site.css` adds motion only under `prefers-reduced-motion: no-preference`, and scroll-drawing only where `animation-timeline` is supported. There is no scroll listener.

- **Hero:** draws itself once in 5.2 seconds.
- **Lesson, 1024px and wider:** the boards share one pinned 16:9 stage for about three screens. The percentages under `.lp-run` are the script. The last step wipes board `lesson-4` into the GPS film's frame at 1:42. They line up because the board was laid out over that frame, so change them together.
- **Lesson, narrower:** panels stack, and each is drawn as it crosses the screen.
- **Reduced motion, or no support:** the same panels, finished, with nothing pinned.
- **Footer:** one line runs down from the section above and underlines "Drawn by Inkcast".

## Accessibility

Visible 3px focus everywhere; tabbing to the film brings it in front of the drawings, and it stays there while it loads, plays or shows an error. Each drawing has a text alternative. Text is at least 4.5:1. Targets are 44px, except links inside a sentence. Nothing overflows at 360px.

# The films on /examples

Storyboards for five of the six films on the site's `/examples` page. The finished
videos, posters and captions are in `apps/web/public/showcase/`.

| Storyboard         | Pen      | Shape | Length | Voice (Kokoro) |
| ------------------ | -------- | ----- | ------ | -------------- |
| `gradient-descent` | `marker` | 16:9  | 1:57   | `af_heart`     |
| `hash-map`         | `ink`    | 16:9  | 1:44   | `am_michael`   |
| `longitude`        | `pencil` | 16:9  | 1:40   | `bm_george`    |
| `moon-phases`      | `chalk`  | 9:16  | 1:10   | `af_heart`     |
| `pythagoras`       | `marker` | 1:1   | 1:01   | `af_bella`     |

## Who made what

**These are not output from a prompt.** Claude, an AI coding agent, wrote the scripts and
storyboards and drew the vector art for the site (2026-12-23). Gradient descent starts from
`examples/lessons/gradient-descent.lesson.json`, with the narration lightly rewritten.
Inkcast voiced, timed, drew and encoded all five locally, with no API key or paid service.
Typing one of the topics into Inkcast gives a different film.

The sixth film, GPS, is the opposite case. Inkcast wrote it from a document,
`examples/benchmarks/gps/source.md`, which also lists what to draw. It was then repaired by
hand, and two of its pictures are AI-generated illustrations. See
`docs/GPS-LANDING-SHOWCASE.md`. Its storyboard is not in the repo.

## Rendering them again

As with `storyboard-handwritten.json`, copy one to `projects/<name>/storyboard.json` and run
`inkcast rerender <name>`. One thing to know first:

- **The strict quality gate fails all five**, on `ink-on-ink` (elements sharing board space)
  and, for `hash-map` and `pythagoras`, also on `vacant`. They were rendered with `--degrade`.

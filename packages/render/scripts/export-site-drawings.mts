/**
 * Export the public site's drawings from the real renderer.
 *
 *   pnpm --filter @inkcast/render site-drawings
 *
 * Each board below is an ordinary Inkcast storyboard. `compilePlan` turns it into
 * hand-drawn strokes exactly as it does for a film; this script keeps the stroke
 * geometry, works out when each stroke starts and ends, traces the pen, and writes
 * one compact JSON per board to `apps/web/components/site/drawings/`. The page draws
 * those with CSS and does no geometry of its own (`components/site/drawing.tsx`).
 *
 * The compile is seeded, so the same input gives the same file. The scenes are
 * written for the site. They are not taken from the GPS film; board `lesson-4` is
 * laid out to register with that film's frame at 102 s, so one can wipe to the other.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseStoryboard } from '@inkcast/core';
import { compilePlan } from '../src/compile.js';
import { cumulativeLengths, flattenPathData, pointAtLength } from '../src/geom.js';

type P = [number, number];
type Colour = 'ink' | 'blue' | 'red' | 'green' | 'mute' | 'dot';
type Label = { t: string; x: number; y: number; s: number; anchor: 'start' | 'middle' | 'end' };
type Stroke = { d: string; w: number; fill: boolean };

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '../../../apps/web/components/site/drawings');
mkdirSync(OUT, { recursive: true });

let elements: Record<string, unknown>[] = [];
let colours = new Map<string, Colour>();
let labels = new Map<string, Label>();

/* ---------------------------------------------------------------- the pencil box */

function add(element: Record<string, unknown>, c: Colour = 'ink'): string {
  const id = `e${elements.length}`;
  colours.set(id, c);
  const at = Math.min(0.98, elements.length / 200);
  elements.push({ id, enter: { at, duration: 0.5, style: 'draw' }, ...element });
  return id;
}
function bounds(points: P[]) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(2, Math.max(...xs) - x), h: Math.max(2, Math.max(...ys) - y) };
}
function poly(points: P[], c: Colour = 'ink', closed = true, weight = 1) {
  const d = 'M' + points.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
  add({ type: 'path', at: bounds(points), d: d + (closed ? 'Z' : ''), weight }, c);
}
const line = (a: P, b: P, c: Colour = 'ink', weight = 1) => poly([a, b], c, false, weight);
/** Catmull-Rom through the given points, so a bend described by three of them is round. */
function spline(points: P[], closed: boolean, steps = 6): P[] {
  const n = points.length;
  const at = (i: number) =>
    closed ? points[(i + n) % n]! : points[Math.max(0, Math.min(n - 1, i))]!;
  const out: P[] = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const blend = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3); // prettier-ignore
      out.push([blend(p0[0], p1[0], p2[0], p3[0]), blend(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  if (!closed) out.push(points[n - 1]!);
  return out;
}
function smooth(points: P[], c: Colour = 'ink', closed = false, weight = 1) {
  const pts = spline(points, closed).map(([x, y]) => ({ x, y }));
  add({ type: 'path', at: bounds(points), points: pts, closed, weight }, c);
}
function ellipse(x: number, y: number, r: number, c: Colour = 'ink') {
  add({ type: 'shape', shape: 'ellipse', at: { x: x - r, y: y - r, w: r * 2, h: r * 2 } }, c);
}
function text(t: string, x: number, y: number, s: number, c: Colour = 'ink', anchor = 'middle') {
  const id = add({ type: 'text', text: t, at: { x, y, w: 100, h: 50 } }, c);
  labels.set(id, { t, x, y, s, anchor: anchor as Label['anchor'] });
}
function dashed(a: P, b: P, c: Colour, count: number, weight = 1.1) {
  const at = (t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  for (let i = 0; i < count; i++) line(at(i / count), at((i + 0.55) / count), c, weight);
}
/** Body, two ruled panels, struts and a dish. */
function satellite(cx: number, cy: number, s: number, tilt = 0) {
  const r = (x: number, y: number): P => [
    cx + s * (x * Math.cos(tilt) - y * Math.sin(tilt)),
    cy + s * (x * Math.sin(tilt) + y * Math.cos(tilt)),
  ];
  const box = (x: number, y: number, w: number, h: number) =>
    poly([r(x, y), r(x + w, y), r(x + w, y + h), r(x, y + h)]);
  box(-26, -34, 52, 68);
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -150 : 50;
    box(x0, -26, 100, 52);
    for (const k of [25, 50, 75]) line(r(x0 + k, -26), r(x0 + k, 26), 'blue', 0.7);
    line(r(x0, 0), r(x0 + 100, 0), 'blue', 0.7);
    line(r(side * 26, 0), r(side * 50, 0));
  }
  smooth([r(-22, 44), r(-12, 58), r(0, 62), r(12, 58), r(22, 44)]);
  line(r(-22, 44), r(22, 44));
  line(r(0, 62), r(0, 76));
}
function phone(x: number, y: number, w: number) {
  const h = w * 1.95;
  const k = w * 0.13;
  const q = k * 0.25;
  // prettier-ignore
  smooth([[x+k,y],[x+w/2,y],[x+w-k,y],[x+w-q,y+q],[x+w,y+k],[x+w,y+h/2],[x+w,y+h-k],[x+w-q,y+h-q],[x+w-k,y+h],[x+w/2,y+h],[x+k,y+h],[x+q,y+h-q],[x,y+h-k],[x,y+h/2],[x,y+k],[x+q,y+q]], 'ink', true, 1.2);
  line([x + w * 0.4, y + w * 0.09], [x + w * 0.6, y + w * 0.09], 'ink', 1.2);
}
function blueDot(x: number, y: number, r: number, rings: number[]) {
  ellipse(x, y, r, 'dot');
  for (const ring of rings) ellipse(x, y, ring, 'blue');
}

/* -------------------------------------------------------------------- the export */

const round = (n: number, p = 10) => Math.round(n * p) / p;

/**
 * `animated: false` is for boards the page only ever shows finished: strokes that share
 * an ink and a width are joined into one path, and there are no timings and no pen.
 */
type BoardOptions = { style?: string; animated?: boolean };

function board(name: string, W: number, H: number, draw: () => void, options: BoardOptions = {}) {
  const { style = 'marker', animated = true } = options;
  elements = [];
  colours = new Map();
  labels = new Map();
  draw();
  const aspect = W === H ? '1:1' : W > H ? '16:9' : '9:16';
  const storyboard = parseStoryboard({
    version: 1,
    title: name,
    meta: { style, palette: 'color', aspect, outroSec: 0.2 },
    canvas: { x: 0, y: 0, w: W, h: H },
    assets: [],
    scenes: [
      {
        id: 's',
        narration: 'One range places you on a circle around its satellite.',
        durationSec: 20,
        camera: { x: W / 2, y: H / 2, zoom: 1, transition: 0 },
        elements,
      },
    ],
  });
  const plan = compilePlan(storyboard, '/tmp');

  // Drawing time: long strokes take longer, but not in proportion.
  let clock = 0;
  const timed: { c: Colour; from: number; to: number; stroke?: Stroke; label?: Label }[] = [];
  const spend = (cost: number) => [clock, (clock += cost)] as const;
  for (const item of plan.items) {
    const c = colours.get(item.id);
    if (!c) continue;
    const label = labels.get(item.id);
    if (label) {
      const [from, to] = spend(260 + label.t.length * 16);
      timed.push({ c, from, to, label });
      continue;
    }
    for (const prim of item.prims) {
      if (prim.kind !== 'geom') continue;
      const d = prim.d.replace(/-?\d+\.\d+/g, (n) => String(round(+n)));
      const points = flattenPathData(d).flat();
      const length = cumulativeLengths(points).at(-1) ?? 0;
      const [from, to] = spend(40 + length ** 0.8 * 3);
      const fill = prim.fill !== 'none' || c === 'dot';
      timed.push({ c, from, to, stroke: { d, w: round(prim.strokeWidth), fill } });
    }
  }
  const share = (t: number) => round(t / clock, 1000);

  // The pen: sampled finely enough that straight tweens between samples hug the ink.
  const pen: [number, number, number][] = [];
  for (const { from, to, stroke } of timed) {
    if (!stroke) continue;
    const points = flattenPathData(stroke.d).flat();
    const lengths = cumulativeLengths(points);
    const total = lengths.at(-1) ?? 0;
    const straight = !/[CQSA]/i.test(stroke.d);
    const corners = straight ? points.length - 1 : Math.max(3, Math.min(18, total / 90));
    const n = Math.max(1, Math.round(corners));
    for (let i = 0; i <= n; i++) {
      const at = straight ? (lengths[i] ?? total) : (total * i) / n;
      const p = straight ? points[i]! : pointAtLength(points, lengths, at);
      const t = from + (to - from) * (total ? at / total : i / n);
      pen.push([round(t / clock, 10000), Math.round(p[0]), Math.round(p[1])]);
    }
  }

  const items = timed.map(({ c, from, to, stroke, label }) =>
    label
      ? { c, a: share(from), b: share(to), ...label }
      : {
          c,
          a: share(from),
          b: share(to),
          d: stroke!.d,
          w: stroke!.w,
          ...(stroke!.fill ? { f: 1 } : {}),
        },
  );
  const joined = new Map<string, { c: Colour; d: string; w: number; f?: 1 }>();
  for (const { c, stroke } of timed) {
    if (!stroke) continue;
    const key = `${c} ${stroke.w} ${stroke.fill}`;
    const path = joined.get(key);
    if (path) path.d += stroke.d;
    else
      joined.set(key, { c, d: stroke.d, w: stroke.w, ...(stroke.fill ? { f: 1 as const } : {}) });
  }
  const json = JSON.stringify(
    animated ? { w: W, h: H, items, pen } : { w: W, h: H, items: [...joined.values()] },
  );
  writeFileSync(path.join(OUT, `${name}.json`), json + '\n');
  console.log(`${name.padEnd(12)} ${items.length} strokes  ${(json.length / 1024).toFixed(1)} KB`);
}

/* -------------------------------------------------------------------- the boards */

board('hero', 1300, 1120, () => {
  // Four, because the lesson and the film both say it takes four.
  satellite(172, 320, 1.08, -0.42);
  satellite(474, 135, 1.02, -0.12);
  satellite(838, 135, 1.02, 0.12);
  satellite(1132, 320, 1.08, 0.42);
  phone(455, 395, 390);
  // The phone's map: a street grid and a park.
  // prettier-ignore
  {
    smooth([[462,585],[600,578],[740,590],[838,584]], 'mute', false, .8);
    smooth([[462,712],[560,704],[740,698],[838,704]], 'mute', false, .8);
    smooth([[462,842],[600,850],[740,838],[838,846]], 'mute', false, .8);
    smooth([[562,468],[556,620],[566,800],[560,1000]], 'mute', false, .8);
    smooth([[738,468],[744,640],[734,820],[742,1000]], 'mute', false, .8);
    smooth([[600,872],[650,866],[704,874],[708,930],[700,972],[640,978],[598,968],[594,920]], 'green', true, .8);
  }
  dashed([248, 402], [608, 676], 'blue', 12);
  dashed([506, 224], [632, 656], 'blue', 11);
  dashed([806, 224], [668, 656], 'blue', 11);
  dashed([1056, 402], [692, 676], 'blue', 12);
  blueDot(650, 700, 24, [58, 98]);
  // prettier-ignore
  {
    smooth([[20,1090],[250,1058],[455,1045]]);
    smooth([[848,1045],[1050,1056],[1290,1088]]);
    poly([[120,1072],[120,985],[215,975],[215,1062]], 'ink', false);
    poly([[104,992],[166,922],[232,978]], 'ink', false);
    poly([[155,1068],[155,1020],[182,1018],[182,1066]], 'ink', false);
    poly([[1010,1052],[1010,925],[1096,928],[1096,1060]], 'ink', false);
    poly([[1096,970],[1175,975],[1175,1070]], 'ink', false);
  }
  for (const y of [955, 995])
    for (const x of [1030, 1062]) line([x + 8, y], [x + 8, y + 18], 'mute', 0.9);
  line([330, 1052], [330, 985]);
  // prettier-ignore
  smooth([[330,900],[372,925],[375,965],[330,988],[285,965],[288,925]], 'green', true);
});

board('lesson-1', 1600, 900, () => {
  satellite(330, 250, 1.6, -0.3);
  text('sent, stamped with the time', 90, 88, 46, 'ink', 'start');
  phone(1180, 330, 215);
  blueDot(1287, 545, 18, [46]);
  dashed([450, 325], [1165, 505], 'blue', 18, 1.2);
  text('arrives 0.07 s later', 1275, 275, 46, 'blue');
  smooth([[60, 800], [500, 780], [1000, 772], [1540, 792]]); // prettier-ignore
  text('0.07 s × 300,000,000 m/s', 500, 590, 52);
  text('about 21,000 km', 500, 685, 64, 'red');
  line([285, 712], [715, 706], 'red', 1.2);
});

// Two ranges. The second board repeats the first one's half, unanimated, on phones.
const R = 310;
const GAP = 440;
const RISE = Math.sqrt(R * R - (GAP / 2) ** 2);
const CY = 470;
const firstRange = () => {
  satellite(800 - GAP / 2, CY, 0.74, -0.1);
  ellipse(800 - GAP / 2, CY, R);
};
board('lesson-2', 1600, 900, () => {
  firstRange();
  text('you are on this circle', 90, 100, 46, 'ink', 'start');
});
board('lesson-3', 1600, 900, () => {
  satellite(800 + GAP / 2, CY, 0.74, 0.1);
  ellipse(800 + GAP / 2, CY, R);
  ellipse(800, CY - RISE, 20, 'red');
  text('here?', 800, CY - RISE - 88, 52, 'red');
  ellipse(800, CY + RISE, 20, 'red');
  text('or here?', 800, CY + RISE + 140, 52, 'red');
  text('2D schematic', 1550, 850, 36, 'mute', 'end');
});
board('lesson-2-held', 1600, 900, firstRange, { animated: false });

// Registered with the film's own "Four Unknowns Solved Together" frame.
board('lesson-4', 1600, 900, () => {
  const you: P = [510, 500];
  const sats: [number, number, number][] = [
    [364, 258, -0.12],
    [759, 376, 0.12],
    [340, 612, -0.08],
    [705, 730, 0.1],
  ];
  for (const [x, y, tilt] of sats) satellite(x, y, 0.76, tilt);
  for (const [x, y] of sats) {
    const length = Math.hypot(you[0] - x, you[1] - y);
    const u: P = [(you[0] - x) / length, (you[1] - y) / length];
    const near = Math.abs(u[1]) > 0.6 ? 66 : 74;
    line([x + u[0] * near, y + u[1] * near], [you[0] - u[0] * 56, you[1] - u[1] * 56], 'blue', 1.1);
  }
  blueDot(you[0], you[1], 18, [44]);
  text('four unknowns, solved together', 800, 130, 58);
  poly([[1042, 217], [952, 217], [952, 665], [1042, 665]], 'ink', false, 1.2); // prettier-ignore
  text('x', 1124, 292, 64);
  text('y', 1124, 402, 64);
  text('z', 1124, 512, 64);
  text('clock error', 1084, 632, 50, 'red', 'start');
});

// One diagram, three frames, three of the five pens in `styles/`.
const sideBySide = (x: number, y: number, r: number) => {
  const gap = r * 1.42;
  const rise = Math.sqrt(r * r - (gap / 2) ** 2);
  satellite(x - gap / 2, y, r / 400, -0.12);
  ellipse(x - gap / 2, y, r);
  satellite(x + gap / 2, y, r / 400, 0.12);
  ellipse(x + gap / 2, y, r);
  ellipse(x, y - rise, r * 0.055, 'red');
  ellipse(x, y + rise, r * 0.055, 'red');
};
board('wide', 1600, 900, () => sideBySide(800, 450, 350), { animated: false });
const stacked = () => {
  const [r, x, y] = [360, 450, 545];
  const gap = 510;
  const reach = Math.sqrt(r * r - (gap / 2) ** 2);
  satellite(x, y - 20, 0.95, -0.1);
  ellipse(x, y, r);
  satellite(x, y + gap + 20, 0.95, 0.1);
  ellipse(x, y + gap, r);
  ellipse(x - reach, y + gap / 2, 22, 'red');
  ellipse(x + reach, y + gap / 2, 22, 'red');
};
board('tall', 900, 1600, stacked, { style: 'chalk', animated: false });
board('square', 1000, 1000, () => sideBySide(500, 500, 245), {
  style: 'blueprint',
  animated: false,
});

// The footer's line: down from the last section, one loop, then the underline.
// prettier-ignore
board('signoff', 1440, 420, () => {
  smooth([[86,4],[96,70],[150,118],[230,118],[292,84],[300,48],[262,36],[214,62],[206,120],[250,190],[350,270],[480,336],[640,372],[840,382],[1010,374],[1180,368],[1368,372]], 'ink', false, 1);
});
// prettier-ignore
board('signoff-small', 390, 300, () => {
  smooth([[40,4],[44,50],[70,82],[106,74],[118,46],[96,34],[74,58],[70,110],[62,160],[34,205],[22,236],[60,246],[160,243],[260,240],[366,243]], 'ink', false, .8);
});

/* ---------------------------------------------- the examples page: one small board a film */

const arc = (x: number, y: number, r: number, from: number, to: number): P[] => {
  const n = Math.max(4, Math.round(Math.abs(to - from) / 0.35));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
};
const rect = (x: number, y: number, w: number, h: number, c: Colour = 'ink', weight = 1) =>
  poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, true, weight); // prettier-ignore
const sun = (x: number, y: number, r: number, rays: number) => {
  ellipse(x, y, r, 'red');
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const at = (k: number): P => [x + r * k * Math.cos(a), y + r * k * Math.sin(a)];
    line(at(1.4), at(1.8), 'red', 0.9);
  }
};

board('index-gps', 800, 450, () => sideBySide(400, 225, 172), { style: 'blueprint' });
board('index-gradient-descent', 800, 450, () => {
  line([90, 50], [90, 400]);
  line([90, 400], [740, 400]);
  smooth([[110, 330], [230, 368], [370, 350], [520, 262], [650, 140], [710, 66]]); // prettier-ignore
  for (const [x, y] of [[640, 150], [545, 243], [462, 303]] as P[]) ellipse(x, y, 15, 'dot'); // prettier-ignore
  smooth([[612, 128], [560, 160], [540, 212]], 'red'); // prettier-ignore
  smooth([[520, 222], [476, 236], [456, 274]], 'red'); // prettier-ignore
});
board(
  'index-hash-map',
  800,
  450,
  () => {
    rect(80, 120, 640, 90);
    for (let i = 1; i < 8; i++) line([80 + i * 80, 120], [80 + i * 80, 210]);
    ellipse(280, 165, 20, 'dot');
    line([280, 222], [280, 268], 'red');
    rect(240, 275, 80, 80, 'red');
    ellipse(280, 315, 20, 'red');
  },
  { style: 'ink' },
);
board(
  'index-longitude',
  800,
  450,
  () => {
    ellipse(230, 225, 140);
    ellipse(230, 225, 126);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const at = (k: number): P => [230 + k * Math.cos(a), 225 + k * Math.sin(a)];
      line(at(i % 3 ? 112 : 102), at(120));
    }
    line([230, 225], [230, 128], 'red', 1.5);
    line([230, 225], [296, 225], 'red', 1.5);
    sun(585, 120, 38, 10);
    // prettier-ignore
    {
      poly([[510,300],[660,300],[636,344],[536,344]]);
      line([585,300],[585,206]);
      poly([[592,214],[592,288],[650,288]]);
      poly([[578,226],[578,288],[532,288]]);
      smooth([[450,356],[495,346],[540,360],[585,348],[630,360],[675,348],[725,356]], 'blue');
    }
  },
  { style: 'pencil' },
);
board(
  'index-moon-phases',
  253,
  450,
  () => {
    sun(126, 62, 20, 9);
    ellipse(126, 220, 84, 'mute');
    ellipse(126, 220, 22, 'blue');
    for (const [x, y] of [[126, 136], [210, 220], [126, 304], [42, 220]] as P[]) ellipse(x, y, 13); // prettier-ignore
    for (const [i, x] of [40, 83, 126, 169, 212].entries()) {
      ellipse(x, 384, 14);
      const bulge = [0, 7, 0, -7, 0][i]!;
      if (i % 4) smooth([[x, 370], [x + bulge, 384], [x, 398]]); // prettier-ignore
    }
  },
  { style: 'chalk' },
);
board('index-pythagoras', 450, 450, () => {
  rect(75, 75, 300, 300);
  line([75, 249], [201, 75]);
  line([201, 249], [375, 375]);
  rect(207, 81, 162, 162, 'red', 1.3);
  rect(81, 255, 114, 114, 'red', 1.3);
});

/* ------------------------------------------------ sign-in, share, 404 and error boards */

const TAU = Math.PI * 2;

/** A film on a player: a frame, a scrubber stopped at `played`, and its time. */
const player = (played: number, time: string) => {
  rect(60, 90, 1080, 608, 'ink', 1.1);
  line([60, 770], [60 + 1080 * played, 770], 'blue', 1.6);
  line([60 + 1080 * played + 26, 770], [1140, 772], 'mute', 0.8);
  ellipse(60 + 1080 * played, 770, 15, 'dot');
  text(time, 60, 850, 46, 'mute', 'start');
};
// Signing in: a film stopped part-way round its second circle.
board('paused', 1200, 960, () => {
  player(0.42, '1:10');
  satellite(460, 394, 0.66, -0.1);
  ellipse(460, 394, 225);
  satellite(770, 394, 0.66, 0.1);
  smooth(arc(770, 394, 225, Math.PI, Math.PI * 1.95));
  for (let a = Math.PI * 2.02; a < Math.PI * 2.94; a += 0.16)
    smooth(arc(770, 394, 225, a, a + 0.07), 'mute', false, 0.8);
  text('you left it here', 640, 880, 56, 'red');
  smooth([[560, 830], [530, 822], [517, 800]], 'red'); // prettier-ignore
});
// Signing up: the question, and nothing drawn yet but the sea.
board('blank', 1200, 960, () => {
  player(0, '0:00');
  text('what makes the tide come in?', 600, 210, 62);
  // prettier-ignore
  smooth([[110,560],[230,535],[350,566],[470,538],[590,566],[700,542]], 'blue', false, 1.2);
  smooth(arc(930, 380, 78, -2.4, 0.4));
  for (let a = 0.6; a < TAU - 2.6; a += 0.34)
    smooth(arc(930, 380, 78, a, a + 0.15), 'mute', false, 0.8);
});
// A shared film that is still rendering.
board(
  'unfinished',
  1600,
  900,
  () => {
    satellite(580, 450, 0.8, -0.1);
    ellipse(580, 450, 310);
    for (let a = 0; a < TAU - 0.05; a += TAU / 36)
      smooth(arc(1020, 450, 310, a, a + 0.075), 'mute', false, 0.9);
    satellite(1020, 450, 0.8, 0.1);
  },
  { animated: false },
);
// A line that gave out: the error page, and a shared film that failed.
board('broken', 1600, 900, () => {
  satellite(700, 420, 0.95, -0.1);
  smooth([...arc(700, 420, 320, -2.6, 1.05), [812, 742], [796, 790], [832, 806], [826, 838]]); // prettier-ignore
  line([800, 812], [852, 862], 'red', 1.3);
  line([852, 812], [800, 862], 'red', 1.3);
  text('it stopped here', 890, 858, 58, 'red', 'start');
});
// Two ranges that never meet, so there is nowhere to be: the 404.
board('apart', 1600, 900, () => {
  satellite(400, 410, 0.8, -0.1);
  ellipse(400, 410, 300);
  satellite(1200, 410, 0.8, 0.1);
  ellipse(1200, 410, 300);
  line([775, 385], [825, 435], 'red', 1.4);
  line([825, 385], [775, 435], 'red', 1.4);
  text('no crossing, so no such place', 800, 830, 60, 'red');
});

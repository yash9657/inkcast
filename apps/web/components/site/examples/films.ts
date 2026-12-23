import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Board } from '../drawing';
import gps from '../drawings/index-gps.json';
import gradientDescent from '../drawings/index-gradient-descent.json';
import hashMap from '../drawings/index-hash-map.json';
import longitude from '../drawings/index-longitude.json';
import moonPhases from '../drawings/index-moon-phases.json';
import pythagoras from '../drawings/index-pythagoras.json';

/**
 * The films on /examples. Files are in `public/showcase`; the storyboards of the five
 * that Claude wrote are in `examples/films`, with a README that says how they were made.
 * `by` is the provenance line. Do not soften it. Only the GPS film was written by
 * Inkcast: from the document `examples/benchmarks/gps/source.md`, then repaired by hand,
 * with two AI-generated illustrations. See `docs/GPS-LANDING-SHOWCASE.md`.
 */
export type ExampleFilm = {
  id: string;
  title: string;
  /** For the row of small boards at the top. */
  short: string;
  about: string;
  by: string;
  pen: 'blueprint' | 'marker' | 'ink' | 'pencil' | 'chalk';
  penName: string;
  voice: string;
  shape: '16:9' | '9:16' | '1:1';
  width: number;
  height: number;
  length: string;
  video: string;
  poster: string;
  captions: string;
  storyboard?: string;
  board: Board;
};

const CLAUDE = 'Claude';
const wide = { shape: '16:9', width: 1920, height: 1080 } as const;
const files = (id: string) => ({
  id,
  video: `/showcase/${id}.mp4`,
  poster: `/showcase/${id}.webp`,
  captions: `/showcase/${id}.vtt`,
  storyboard: `examples/films/${id}.storyboard.json`,
});

export const FILMS = {
  gps: {
    id: 'gps',
    title: 'How GPS finds your position',
    short: 'GPS',
    about:
      'Why the blue dot takes four satellites, and what a clock error of a millionth of a second costs.',
    by: 'Inkcast, from a one-page document. Edited after the first render. Two pictures are AI-generated illustrations.',
    pen: 'blueprint',
    penName: 'Blueprint',
    voice: 'River, by ElevenLabs',
    ...wide,
    length: '2:47',
    video: '/showcase/gps-v4.mp4',
    poster: '/showcase/gps-v4-poster.jpg',
    captions: '/showcase/gps-v4.vtt',
    board: gps,
  },
  gradientDescent: {
    ...files('gradient-descent'),
    title: 'Gradient descent, one step at a time',
    short: 'Gradient descent',
    about:
      'A walk downhill in fog turns into the method that trains machine-learning models. One step is worked out in numbers.',
    by: `${CLAUDE}, starting from a lesson that ships with Inkcast`,
    pen: 'marker',
    penName: 'Marker',
    voice: 'Heart, by Kokoro',
    ...wide,
    length: '1:57',
    board: gradientDescent,
  },
  moonPhases: {
    ...files('moon-phases'),
    title: 'Why the moon changes shape',
    short: 'Moon phases',
    about: 'It is not Earth’s shadow. It is sunlight, and where you are standing.',
    by: CLAUDE,
    pen: 'chalk',
    penName: 'Chalk',
    voice: 'Heart, by Kokoro',
    shape: '9:16',
    width: 1080,
    height: 1920,
    length: '1:10',
    board: moonPhases,
  },
  pythagoras: {
    ...files('pythagoras'),
    title: 'Why a² + b² = c²',
    short: 'Pythagoras',
    about: 'Slide four triangles around inside a square, and the empty space proves it.',
    by: CLAUDE,
    pen: 'marker',
    penName: 'Marker',
    voice: 'Bella, by Kokoro',
    shape: '1:1',
    width: 1080,
    height: 1080,
    length: '1:01',
    board: pythagoras,
  },
  hashMap: {
    ...files('hash-map'),
    title: 'How a hash map finds things instantly',
    short: 'Hash map',
    about: 'Follow the word “dog” to its slot. Then “owl” lands in the same one.',
    by: CLAUDE,
    pen: 'ink',
    penName: 'Fine liner',
    voice: 'Michael, by Kokoro',
    ...wide,
    length: '1:44',
    board: hashMap,
  },
  longitude: {
    ...files('longitude'),
    title: 'How a clock solved longitude',
    short: 'Longitude',
    about:
      'A shipwreck, a carpenter and a watch. If you know the time in London, you know how far west you are.',
    by: CLAUDE,
    pen: 'pencil',
    penName: 'Pencil',
    voice: 'George, by Kokoro',
    ...wide,
    length: '1:40',
    board: longitude,
  },
} satisfies Record<string, ExampleFilm>;

/** The narration, from the film's own captions. Runs at build time: the page is static. */
export function narration(film: ExampleFilm): string {
  const file = path.join(process.cwd(), 'public', film.captions);
  return readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter((line) => line && line !== 'WEBVTT' && !/^\d+$/.test(line) && !line.includes('-->'))
    .join(' ');
}

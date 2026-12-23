import localFont from 'next/font/local';

/**
 * The public site's two faces. They live apart from `lib/fonts.ts` so that only
 * routes that render `SiteShell` preload them; the studio never does.
 *
 * Both are latin-subset variable woff2 files, SIL OFL 1.1, with their licences beside
 * them in `assets/fonts/site/`. As in `lib/fonts.ts`, every `path` must be a literal.
 */

/** Headings and the wordmark. Weights 400 to 700; the site uses 600. */
const familjen = localFont({
  src: [
    {
      path: '../../../assets/fonts/site/FamiljenGrotesk-Variable.woff2',
      weight: '400 700',
      style: 'normal',
    },
  ],
  variable: '--font-familjen',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

/** Everything that is read or operated. */
const atkinson = localFont({
  src: [
    {
      path: '../../../assets/fonts/site/AtkinsonHyperlegibleNext-Variable.woff2',
      weight: '200 800',
      style: 'normal',
    },
  ],
  variable: '--font-atkinson',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

export const siteFontVariables = `${familjen.variable} ${atkinson.variable}`;

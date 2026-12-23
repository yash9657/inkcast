import { signInRequired } from '@/components/marketing/site-config';

/**
 * What this deployment can promise. Copy only, never enforcement, and fixed at build time
 * like the rest of these prerendered pages.
 */

/** The hosted site makes explainers only, and cannot edit or re-render them. See docs/DEPLOY_VERCEL.md. */
export const hosted = process.env.INKCAST_HOSTED === '1' || process.env.INKCAST_STORAGE === 'blob';

/**
 * The limit that belongs beside every question box. With no Fireworks or Anthropic key the
 * studio uses the local planner (`lib/provider-selection.ts`), which can only rearrange its
 * source, so a question on its own comes back as narration that repeats the question.
 *
 *   accounts on          each account uses its own saved keys, never the operator's
 *   hosted, no accounts  only the operator can add a key, so a visitor cannot
 *   self-hosted          whoever runs it adds a key in Settings
 */
const whoseKey = signInRequired
  ? 'needs your own model key, which you add in Settings'
  : hosted
    ? 'needs a model key, which only the owner of this site can add'
    : 'needs a model key, which you add in Settings';

export const questionNote = `A question on its own ${whoseKey}. Without one, Inkcast can only rearrange your words, so give it notes or a document.`;

export const accountNote = signInRequired
  ? 'You sign in first, and what you typed waits for you.'
  : hosted
    ? 'You need no account.'
    : 'It runs on your machine, and you need no account.';

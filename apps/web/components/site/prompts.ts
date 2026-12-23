import { EXAMPLES, MIN_SOURCE_CHARS } from '@/components/studio/options';

/**
 * What the question boxes accept and suggest, from the studio's own list and limit, so
 * the public pages cannot offer something the studio then refuses.
 */
export const PROMPT_MIN = MIN_SOURCE_CHARS;

/** True with or without a model key, and long enough to submit as it stands. */
export const PROMPT_PLACEHOLDER = 'A question, or your notes';

/**
 * Ready-made notes, not questions: they work with no model key. The gradient descent notes
 * are left out because the local planner reads their formula aloud symbol by symbol.
 */
export const STARTERS = EXAMPLES.filter(({ id }) => id === 'photosynthesis' || id === 'https');

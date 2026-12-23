/**
 * What to say about a text the studio would refuse, or `null` when it would take it.
 * Apart from `prompts.ts` so the browser does not download the studio's example documents.
 */
export function tooShort(text: string, min: number): string | null {
  const length = text.trim().length;
  if (length === 0) return 'Type a question or some notes first.';
  if (length >= min) return null;
  return `That is too short. Use at least ${min} characters, so say a little more about what to explain.`;
}

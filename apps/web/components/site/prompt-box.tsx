import { questionNote } from './deployment';
import { PromptForm } from './prompt-form';
import { PROMPT_MIN, PROMPT_PLACEHOLDER } from './prompts';

/**
 * The question box, with the one thing to know before using it. Everything here is
 * decided on the server; `PromptForm` only adds the message for a text that is too short.
 */
export function PromptBox({
  id,
  label = 'What should it explain?',
  placeholder = PROMPT_PLACEHOLDER,
  action = 'Draw it',
}: {
  id: string;
  label?: string;
  placeholder?: string;
  action?: string;
}) {
  return (
    <PromptForm
      id={id}
      label={label}
      placeholder={placeholder}
      action={action}
      min={PROMPT_MIN}
      note={questionNote}
    />
  );
}

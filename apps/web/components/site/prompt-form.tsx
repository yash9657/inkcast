'use client';

import { useRef, useState } from 'react';
import {
  STUDIO_HREF,
  STUDIO_TOPIC_MAX,
  STUDIO_TOPIC_PARAM,
} from '@/components/marketing/site-config';
import { Button } from '@/components/ui';
import { tooShort } from './too-short';

/**
 * A plain GET form to `/studio?topic=`, so it works before JavaScript loads and the
 * question survives a sign-in (see `site-config.ts`). The limits are native attributes;
 * with JavaScript, the browser's own message is replaced by one that says what to do.
 */
export function PromptForm({
  id,
  label,
  placeholder,
  action,
  min,
  note,
}: {
  id: string;
  label: string;
  placeholder: string;
  action: string;
  min: number;
  note: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [problem, setProblem] = useState<string | null>(null);

  const refuse = (event: { preventDefault(): void }) => {
    const found = tooShort(input.current?.value ?? '', min);
    if (!found) return;
    event.preventDefault();
    setProblem(found);
    input.current?.focus();
  };

  return (
    <form action={STUDIO_HREF} method="get" className="site-prompt" onSubmit={refuse}>
      <label htmlFor={id}>{label}</label>
      <div>
        <input
          ref={input}
          id={id}
          name={STUDIO_TOPIC_PARAM}
          type="text"
          required
          minLength={min}
          maxLength={STUDIO_TOPIC_MAX}
          autoComplete="off"
          enterKeyHint="go"
          placeholder={placeholder}
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? `${id}-problem ${id}-note` : `${id}-note`}
          onInvalid={refuse}
          onChange={(event) => {
            if (problem && !tooShort(event.target.value, min)) setProblem(null);
          }}
        />
        <Button type="submit" size="lg">
          {action}
        </Button>
      </div>
      <p id={`${id}-problem`} role="alert" className="site-prompt-problem">
        {problem}
      </p>
      <p id={`${id}-note`} className="site-prompt-note">
        {note}
      </p>
    </form>
  );
}

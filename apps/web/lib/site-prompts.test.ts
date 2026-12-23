import assert from 'node:assert/strict';
import test from 'node:test';
import { GenerateFields } from '../app/api/_lib/schemas';
import { PROMPT_MIN, PROMPT_PLACEHOLDER, STARTERS } from '../components/site/prompts';
import { tooShort } from '../components/site/too-short';
import { findExample } from '../components/studio/options';

/** The API's own rule, which is the one that finally refuses a text. */
const accepted = (text: string) => GenerateFields.shape.text.safeParse(text).success;

test('everything the public question boxes suggest can be submitted as it stands', () => {
  assert.equal(STARTERS.length, 2);
  for (const { id, text } of STARTERS) {
    assert.equal(findExample(id)?.text, text, `${id} opens in the studio`);
    assert.equal(tooShort(text, PROMPT_MIN), null);
    assert.ok(accepted(text), `${id} is accepted by the API`);
  }
  assert.equal(tooShort(PROMPT_PLACEHOLDER, PROMPT_MIN), null);
  assert.ok(accepted(PROMPT_PLACEHOLDER));
});

test('the public box draws the line where the API does', () => {
  for (const text of [
    '',
    'What is a hash map?',
    `  ${'a'.repeat(PROMPT_MIN - 1)}  `,
    'a'.repeat(PROMPT_MIN),
    'How do vaccines work?',
  ])
    assert.equal(tooShort(text, PROMPT_MIN) === null, accepted(text), JSON.stringify(text));
});

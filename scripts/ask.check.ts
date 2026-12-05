// Run: node --experimental-strip-types scripts/ask.check.ts
import assert from 'node:assert/strict';

import type {Span} from '../src/data/dataDef.ts';
import {ask, tokenize} from '../src/lib/ask.ts';

const span = (id: string, title: string, bullets: string[], tags: string[] = [], period = '2024'): Span => ({
  id,
  kind: 'role',
  title,
  org: 'Org',
  period,
  start: '2024-01',
  end: null,
  bullets,
  tags,
});

const spans = [
  span('pay', 'Backend', ['Took Checkout.com payments live.', 'Wrote docs.'], ['NestJS']),
  span('ai', 'ChartiAI', ['Whisper ASR + LLM summarization.'], ['LLM pipelines'], '2024 – Present'),
  span('none', 'Other', ['Maintained legacy systems.']),
];

assert.deepEqual(tokenize('What are the Payments?'), ['are', 'payment']);
assert.equal(ask('payments', spans)[0].span.id, 'pay');
assert.equal(ask('payments', spans)[0].line, 'Took Checkout.com payments live.');
// Tag hits outrank a lone bullet hit; "ai" must not match inside "maintained".
assert.deepEqual(
  ask('llm ai', spans).map(h => h.span.id),
  ['ai'],
);
assert.equal(ask('present', spans)[0].span.id, 'ai');
assert.deepEqual(ask('   ', spans), []);
console.log('ask.check: ok');

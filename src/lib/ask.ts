import type {Span} from '../data/dataDef';

export interface Hit {
  span: Span;
  /** The bullet that best matches the query, or the first bullet. */
  line: string;
  score: number;
}

const STOP = new Set(['the', 'and', 'for', 'with', 'what', 'has', 'have', 'does', 'did', 'his', 'him', 'any', 'show']);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const tokenize = (query: string): string[] =>
  query
    .toLowerCase()
    .split(/[^a-z0-9.+#/-]+/)
    .map(t => t.replace(/^[./-]+|[./-]+$/g, ''))
    .filter(t => t.length >= 2 && !STOP.has(t))
    // Crude singular: "payments" also matches "payment".
    .map(t => (t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t));

const countMatches = (terms: RegExp[], text: string) => terms.filter(re => re.test(text)).length;

/**
 * Keyword search over the résumé spans. Title/org hits weigh 3, tag hits 2, bullet/period/note hits 1.
 * ponytail: plain substring-at-word-start scoring, swap for a proper index if the data ever grows past a page.
 */
export const ask = (query: string, spans: Span[], limit = 4): Hit[] => {
  const terms = tokenize(query).map(t => new RegExp(`\\b${escape(t)}`, 'i'));
  if (!terms.length) return [];

  return spans
    .map(span => {
      const bulletScores = span.bullets.map(b => countMatches(terms, b));
      const best = bulletScores.indexOf(Math.max(...bulletScores));
      const score =
        3 * countMatches(terms, `${span.title} ${span.org}`) +
        2 * countMatches(terms, span.tags.join(' ')) +
        countMatches(terms, `${span.period} ${span.note ?? ''}`) +
        bulletScores.reduce((a, b) => a + b, 0);
      return {span, line: span.bullets[Math.max(best, 0)], score};
    })
    .filter(hit => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

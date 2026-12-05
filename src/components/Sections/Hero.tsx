import {ClipboardDocumentIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, FormEvent, memo, useCallback, useEffect, useMemo, useState} from 'react';

import {askPresets, CALENDLY_URL, EMAIL, SectionId, spans, summary, tagline} from '../../data/data';
import {Span} from '../../data/dataDef';
import {ask} from '../../lib/ask';
import {useSite} from '../SiteState';

type Line =
  | {type: 'prompt'; text: string}
  | {type: 'call'; text: string}
  | {type: 'info'; text: string}
  | {type: 'hit'; span: Span; text: string};

interface Run {
  id: number;
  label: string;
  query: string;
}

const buildLines = (run: Run | null): Line[] => {
  if (!run) return [];
  const hits = ask(run.query, spans);
  return [
    {type: 'prompt', text: run.label},
    {type: 'call', text: `search_resume(query: "${run.query}")`},
    {
      type: 'info',
      text: hits.length
        ? `${hits.length} of ${spans.length} entries matched, best first`
        : 'Nothing matched. Try a technology like NestJS, or a company like Netguru.',
    },
    ...hits.map(({span, line}): Line => ({type: 'hit', span, text: line})),
  ];
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const AskConsole: FC = memo(() => {
  const {selectSpan} = useSite();
  const [run, setRun] = useState<Run | null>(null);
  const [shown, setShown] = useState(0);
  const [input, setInput] = useState('');
  const lines = useMemo(() => buildLines(run), [run]);

  const start = useCallback((label: string, query: string) => {
    setRun({id: Date.now(), label, query});
    setShown(prefersReducedMotion() ? Number.MAX_SAFE_INTEGER : 0);
  }, []);

  // The page's one orchestrated moment: the console answers its first question on load.
  useEffect(() => {
    const t = setTimeout(() => start(askPresets[0].label, askPresets[0].query), 500);
    return () => clearTimeout(t);
  }, [start]);

  useEffect(() => {
    if (shown >= lines.length) return;
    const t = setTimeout(() => setShown(s => s + 1), shown < 2 ? 320 : 140);
    return () => clearTimeout(t);
  }, [shown, lines.length]);

  const onSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const q = input.trim();
      if (!q) return;
      start(q, q);
      setInput('');
    },
    [input, start],
  );

  const onInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value), []);
  const running = shown < lines.length;

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-line bg-panel shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h2 className="font-mono text-xs text-muted [font-stretch:75%]">ask-the-resume</h2>
        <span className="flex items-center gap-1.5 font-mono text-xs text-muted [font-stretch:75%]">
          <span className={classNames('h-1.5 w-1.5 rounded-full', running ? 'animate-live bg-coral' : 'bg-muted')} />
          {running ? 'searching' : 'idle'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line px-4 py-3">
        {askPresets.map(p => (
          <PresetButton key={p.label} label={p.label} onRun={start} query={p.query} />
        ))}
      </div>

      <div
        aria-live="polite"
        className="h-80 space-y-2 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed">
        {lines.slice(0, shown).map((line, i) => (
          <ConsoleLine key={`${run?.id}-${i}`} line={line} onOpen={selectSpan} />
        ))}
        {running ? <span aria-hidden className="inline-block h-4 w-2 animate-caret bg-amber align-middle" /> : null}
      </div>

      <form className="flex items-center gap-2 border-t border-line px-4 py-3" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="ask-input">
          Ask about a skill, company, or project
        </label>
        <span aria-hidden className="font-mono text-amber">
          &gt;
        </span>
        <input
          autoComplete="off"
          className="min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-sm text-ink placeholder:text-muted/70 focus:ring-0"
          id="ask-input"
          onChange={onInput}
          placeholder="Try kubernetes, fastapi, or mentoring"
          value={input}
        />
        <button
          className="rounded border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-amber hover:text-ink"
          type="submit">
          Search
        </button>
      </form>
      <p className="border-t border-line px-4 py-2 text-xs text-muted">
        Runs in your browser over this page's résumé data. No model involved.
      </p>
    </div>
  );
});
AskConsole.displayName = 'AskConsole';

const PresetButton: FC<{label: string; query: string; onRun: (label: string, query: string) => void}> = memo(
  ({label, query, onRun}) => {
    const onClick = useCallback(() => onRun(label, query), [label, query, onRun]);
    return (
      <button
        className="rounded-full border border-line px-3 py-1 text-xs text-ink transition-colors hover:border-lilac hover:bg-raise"
        onClick={onClick}
        type="button">
        {label}
      </button>
    );
  },
);
PresetButton.displayName = 'PresetButton';

const ConsoleLine: FC<{line: Line; onOpen: (id: string, scroll?: boolean) => void}> = memo(({line, onOpen}) => {
  const open = useCallback(() => line.type === 'hit' && onOpen(line.span.id, true), [line, onOpen]);

  switch (line.type) {
    case 'prompt':
      return (
        <p className="animate-line text-ink">
          <span className="text-amber">&gt;</span> {line.text}
        </p>
      );
    case 'call':
      return <p className="animate-line text-lilac">{line.text}</p>;
    case 'info':
      return <p className="animate-line text-muted">{line.text}</p>;
    case 'hit':
      return (
        <button
          className="group block w-full animate-line rounded border border-transparent px-2 py-1.5 text-left transition-colors hover:border-line hover:bg-raise"
          onClick={open}
          type="button">
          <span className={classNames('font-semibold', line.span.kind === 'role' ? 'text-amber' : 'text-lilac')}>
            {line.span.title}
          </span>
          <span className="text-muted">, {line.span.org}</span>
          <span className="mt-0.5 line-clamp-2 block font-sans text-[13px] text-ink/80">{line.text}</span>
          <span className="mt-0.5 block text-[11px] text-muted group-hover:text-amber">Open in career trace</span>
        </button>
      );
  }
});
ConsoleLine.displayName = 'ConsoleLine';

const Hero: FC = memo(() => {
  const {copyEmail} = useSite();
  return (
    <section
      className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-20"
      id={SectionId.Ask}>
      <div className="flex flex-col justify-center">
        <h1 className="font-mono text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-tight [font-stretch:112.5%]">
          Ahmed
          <br />
          Alsabbahy
        </h1>
        <p className="mt-6 font-mono text-base text-amber [font-stretch:75%] sm:text-lg">{tagline}</p>
        <div className="mt-6 max-w-[62ch] space-y-4 text-[17px] leading-relaxed text-ink/85">
          {summary.map(p => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            className="rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
            href={`mailto:${EMAIL}`}>
            Email {EMAIL}
          </a>
          <button
            aria-label="Copy email address"
            className="rounded-md border border-line p-2.5 text-muted transition-colors hover:border-muted hover:text-ink"
            onClick={copyEmail}
            type="button">
            <ClipboardDocumentIcon aria-hidden className="h-5 w-5" />
          </button>
          <a
            className="rounded-md border border-line px-4 py-2.5 text-sm text-ink transition-colors hover:border-muted"
            href={CALENDLY_URL}
            rel="noreferrer"
            target="_blank">
            Book a 30-minute call
          </a>
        </div>
      </div>
      <AskConsole />
    </section>
  );
});

Hero.displayName = 'Hero';
export default Hero;

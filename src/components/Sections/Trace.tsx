import {XMarkIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, KeyboardEvent, memo, useCallback, useEffect, useMemo, useState} from 'react';

import {SectionId, spans} from '../../data/data';
import {Span} from '../../data/dataDef';
import {useSite} from '../SiteState';

const monthIndex = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

const formatDuration = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr` : '', m ? `${m} mo` : ''].filter(Boolean).join(' ') || '1 mo';
};

// Server render uses the latest end date in the data; the client swaps in the real current month after mount.
const FALLBACK_NOW = Math.max(...spans.map(s => (s.end ? monthIndex(s.end) : 0)));
const AXIS_START = Math.min(...spans.map(s => monthIndex(s.start))) - 1;

const groups: {kind: Span['kind']; label: string; hint: string}[] = [
  {kind: 'role', label: 'Employment', hint: 'Full-time roles'},
  {kind: 'project', label: 'Side projects', hint: 'Part-time and independent'},
];

const Trace: FC = memo(() => {
  const {selectedSpan, selectSpan, activeSkill, setActiveSkill} = useSite();
  const [now, setNow] = useState(FALLBACK_NOW);

  useEffect(() => {
    const d = new Date();
    setNow(Math.max(FALLBACK_NOW, d.getFullYear() * 12 + d.getMonth()));
  }, []);

  const axisEnd = now + 2;
  const total = axisEnd - AXIS_START;
  const pct = useCallback((idx: number) => ((idx - AXIS_START) / total) * 100, [total]);

  const years = useMemo(() => {
    const out: number[] = [];
    for (let y = Math.ceil(AXIS_START / 12); y * 12 <= now; y++) out.push(y);
    return out;
  }, [now]);

  const ordered = useMemo(() => groups.flatMap(g => spans.filter(s => s.kind === g.kind)), []);

  // Arrow keys walk the waterfall like a trace viewer.
  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const i = ordered.findIndex(s => s.id === selectedSpan);
      const next = ordered[(i + (e.key === 'ArrowDown' ? 1 : -1) + ordered.length) % ordered.length];
      selectSpan(next.id);
      document.getElementById(`span-${next.id}`)?.focus();
    },
    [ordered, selectedSpan, selectSpan],
  );

  const clearSkill = useCallback(() => setActiveSkill(null), [setActiveSkill]);
  const selected = spans.find(s => s.id === selectedSpan) ?? spans[0];

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id={SectionId.Trace}>
      <div className="max-w-[62ch]">
        <h2 className="font-mono text-2xl font-bold [font-stretch:112.5%] sm:text-3xl">Career trace</h2>
        <p className="mt-3 text-ink/80">
          Every role and side project as a span on one timeline, from 2020 to today. Select a span to read what happened
          inside it, or use the arrow keys to step through.
        </p>
      </div>

      {activeSkill ? (
        <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">
          Highlighting spans that used <span className="font-mono text-ink">{activeSkill}</span>
          <button
            className="flex items-center gap-1 rounded border border-line px-2 py-0.5 text-xs text-ink hover:border-muted"
            onClick={clearSkill}
            type="button">
            <XMarkIcon aria-hidden className="h-3.5 w-3.5" />
            Clear
          </button>
        </p>
      ) : null}

      <div className="mt-8 rounded-lg border border-line bg-panel/80" onKeyDown={onKeyDown}>
        {/* Year axis */}
        <div className="grid grid-cols-1 border-b border-line md:grid-cols-[16rem_1fr]">
          <div className="hidden px-4 py-2 font-mono text-xs text-muted [font-stretch:75%] md:block">span</div>
          <div className="relative mx-4 h-8 md:mx-0 md:mr-6">
            {years.map(y => (
              <span
                className="absolute top-2 -translate-x-1/2 font-mono text-[11px] text-muted [font-stretch:75%]"
                key={y}
                style={{left: `${pct(y * 12)}%`}}>
                {y}
              </span>
            ))}
          </div>
        </div>

        {groups.map(group => (
          <div className="border-b border-line last:border-b-0" key={group.kind}>
            <p className="px-4 pb-1 pt-3 text-xs text-muted">
              <span className={classNames('font-semibold', group.kind === 'role' ? 'text-amber' : 'text-lilac')}>
                {group.label}
              </span>{' '}
              <span>{group.hint}</span>
            </p>
            <ul className="pb-2">
              {spans
                .filter(s => s.kind === group.kind)
                .map(span => (
                  <SpanRow
                    dimmed={!!activeSkill && !span.tags.includes(activeSkill)}
                    endIdx={span.end ? monthIndex(span.end) + 1 : now + 1}
                    key={span.id}
                    onSelect={selectSpan}
                    pct={pct}
                    selected={span.id === selected.id}
                    span={span}
                    years={years}
                  />
                ))}
            </ul>
          </div>
        ))}
      </div>

      <SpanDetail now={now} span={selected} />
    </section>
  );
});
Trace.displayName = 'Trace';

const SpanRow: FC<{
  span: Span;
  selected: boolean;
  dimmed: boolean;
  endIdx: number;
  years: number[];
  pct: (idx: number) => number;
  onSelect: (id: string) => void;
}> = memo(({span, selected, dimmed, endIdx, years, pct, onSelect}) => {
  const onClick = useCallback(() => onSelect(span.id), [onSelect, span.id]);
  const left = pct(monthIndex(span.start));
  const width = Math.max(pct(endIdx) - left, 0.8);
  const live = span.end === null;
  const color = span.kind === 'role' ? 'bg-amber' : 'bg-lilac';

  return (
    <li>
      <button
        aria-pressed={selected}
        className={classNames(
          'grid w-full grid-cols-1 items-center gap-1 border-l-2 px-4 py-1.5 text-left transition-[opacity,background-color] md:grid-cols-[16rem_1fr] md:gap-0 md:pl-[14px] md:pr-0',
          selected ? 'border-amber bg-raise' : 'border-transparent hover:bg-raise/60',
          dimmed && !selected && 'opacity-30',
        )}
        id={`span-${span.id}`}
        onClick={onClick}
        type="button">
        <span className="min-w-0 truncate pr-3 text-sm">
          <span className="font-semibold text-ink">{span.kind === 'role' ? span.org : span.title}</span>{' '}
          <span className="text-muted">{span.kind === 'role' ? span.title : span.org}</span>
        </span>
        <span className="relative block h-5 md:mr-6">
          {years.map(y => (
            <span
              aria-hidden
              className="absolute inset-y-0 w-px bg-line/60"
              key={y}
              style={{left: `${pct(y * 12)}%`}}
            />
          ))}
          <span
            className={classNames('absolute top-1 h-3 rounded-sm', color, selected ? 'opacity-100' : 'opacity-75')}
            style={{left: `${left}%`, width: `${width}%`}}>
            {live ? (
              <span
                aria-hidden
                className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 animate-live rounded-full bg-coral"
              />
            ) : null}
          </span>
          <span className="sr-only">
            {span.period}
            {live ? ', still running' : ''}
          </span>
        </span>
      </button>
    </li>
  );
});
SpanRow.displayName = 'SpanRow';

const SpanDetail: FC<{span: Span; now: number}> = memo(({span, now}) => {
  const {activeSkill, setActiveSkill} = useSite();
  const months = (span.end ? monthIndex(span.end) : now) - monthIndex(span.start) + 1;
  const attrs: [string, string][] = [
    [span.kind === 'role' ? 'company' : 'what', span.org],
    ['period', span.period],
    ['duration', formatDuration(months) + (span.end ? '' : ' and counting')],
    ...(span.location ? ([['where', span.location]] as [string, string][]) : []),
  ];

  return (
    <article
      aria-live="polite"
      className={classNames(
        'mt-6 grid gap-8 rounded-lg border bg-panel p-5 sm:p-7 lg:grid-cols-[18rem_1fr]',
        span.kind === 'role' ? 'border-amber/50' : 'border-lilac/50',
      )}>
      <div>
        <h3 className="font-mono text-xl font-bold leading-tight [font-stretch:112.5%]">{span.title}</h3>
        <dl className="mt-4 space-y-2 font-mono text-[13px]">
          {attrs.map(([k, v]) => (
            <div className="grid grid-cols-[5.5rem_1fr] gap-2" key={k}>
              <dt className="text-muted [font-stretch:75%]">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        {span.note ? <p className="mt-4 text-sm text-muted">{span.note}</p> : null}
      </div>
      <div>
        <ul className="space-y-3 text-[15px] leading-relaxed text-ink/90">
          {span.bullets.map(b => (
            <li className="relative pl-5" key={b}>
              <span
                aria-hidden
                className={classNames(
                  'absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full',
                  span.kind === 'role' ? 'bg-amber' : 'bg-lilac',
                )}
              />
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {span.tags.map(tag => (
            <TagButton active={tag === activeSkill} key={tag} onToggle={setActiveSkill} tag={tag} />
          ))}
        </div>
      </div>
    </article>
  );
});
SpanDetail.displayName = 'SpanDetail';

export const TagButton: FC<{tag: string; active: boolean; onToggle: (tag: string | null) => void; count?: number}> =
  memo(({tag, active, onToggle, count}) => {
    const onClick = useCallback(() => onToggle(active ? null : tag), [active, onToggle, tag]);
    return (
      <button
        aria-pressed={active}
        className={classNames(
          'rounded border px-2 py-1 text-left font-mono text-xs transition-colors [font-stretch:87.5%]',
          active ? 'border-amber bg-amber text-bg' : 'border-line text-ink hover:border-muted',
          count === 0 && !active && 'text-muted',
        )}
        onClick={onClick}
        type="button">
        {tag}
        {count !== undefined ? (
          <span className={active ? 'ml-1.5 text-bg/70' : 'ml-1.5 text-muted'}>{count}</span>
        ) : null}
      </button>
    );
  });
TagButton.displayName = 'TagButton';

export default Trace;

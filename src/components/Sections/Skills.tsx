import classNames from 'classnames';
import {FC, memo, useCallback, useMemo} from 'react';

import {SectionId, skillGroups, spans} from '../../data/data';
import {Span} from '../../data/dataDef';
import {useSite} from '../SiteState';
import {TagButton} from './Trace';

const Skills: FC = memo(() => {
  const {activeSkill, setActiveSkill, selectSpan} = useSite();

  const counts = useMemo(() => {
    const out = new Map<string, number>();
    spans.forEach(s => s.tags.forEach(t => out.set(t, (out.get(t) ?? 0) + 1)));
    return out;
  }, []);

  const usedIn = useMemo(() => (activeSkill ? spans.filter(s => s.tags.includes(activeSkill)) : []), [activeSkill]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" id={SectionId.Skills}>
      <div className="max-w-[62ch]">
        <h2 className="font-mono text-2xl font-bold [font-stretch:112.5%] sm:text-3xl">Skills</h2>
        <p className="mt-3 text-ink/80">
          Pick a skill to see where it was used. The number is how many roles and projects on this page used it; the
          career trace above highlights them too.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="grid gap-8 sm:grid-cols-2">
          {skillGroups.map(group => (
            <div key={group.name}>
              <h3 className="text-sm font-semibold text-muted">{group.name}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map(skill => (
                  <TagButton
                    active={skill === activeSkill}
                    count={counts.get(skill) ?? 0}
                    key={skill}
                    onToggle={setActiveSkill}
                    tag={skill}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <aside aria-live="polite" className="h-fit rounded-lg border border-line bg-panel p-5 lg:sticky lg:top-20">
          {!activeSkill ? (
            <p className="text-sm text-muted">Select a skill and its roles and projects show up here.</p>
          ) : (
            <>
              <h3 className="font-mono text-sm text-ink [font-stretch:87.5%]">{activeSkill}</h3>
              {usedIn.length ? (
                <ul className="mt-4 space-y-1">
                  {usedIn.map(span => (
                    <UsedInItem key={span.id} onOpen={selectSpan} span={span} />
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  Listed on the CV as a core skill, but none of the roles or projects here call it out by name.
                </p>
              )}
            </>
          )}
        </aside>
      </div>
    </section>
  );
});
Skills.displayName = 'Skills';

const UsedInItem: FC<{span: Span; onOpen: (id: string, scroll?: boolean) => void}> = memo(({span, onOpen}) => {
  const onClick = useCallback(() => onOpen(span.id, true), [onOpen, span.id]);
  return (
    <li>
      <button
        className="flex w-full items-baseline gap-3 rounded px-2 py-1.5 text-left text-sm transition-colors hover:bg-raise"
        onClick={onClick}
        type="button">
        <span
          aria-hidden
          className={classNames('h-2 w-2 shrink-0 rounded-sm', span.kind === 'role' ? 'bg-amber' : 'bg-lilac')}
        />
        <span className="min-w-0 flex-1">
          <span className="text-ink">{span.kind === 'role' ? span.org : span.title}</span>
          <span className="block text-xs text-muted">{span.period}</span>
        </span>
      </button>
    </li>
  );
});
UsedInItem.displayName = 'UsedInItem';

export default Skills;

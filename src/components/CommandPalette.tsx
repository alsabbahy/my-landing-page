import {Combobox, Dialog} from '@headlessui/react';
import {MagnifyingGlassIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, Fragment, memo, useCallback, useMemo, useState} from 'react';

import {CALENDLY_URL, navSections, RESUME_URL, socialLinks, spans} from '../data/data';
import {scrollToSection, useSite} from './SiteState';

interface Command {
  id: string;
  group: 'Go to' | 'Actions' | 'Career trace';
  label: string;
  hint?: string;
  run: () => void;
}

const openUrl = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

const CommandPalette: FC = memo(() => {
  const {paletteOpen, setPaletteOpen, copyEmail, selectSpan} = useSite();
  const [query, setQuery] = useState('');

  const commands = useMemo<Command[]>(
    () => [
      ...navSections.map(
        (s): Command => ({id: `go-${s.id}`, group: 'Go to', label: s.label, run: () => scrollToSection(s.id)}),
      ),
      {id: 'copy', group: 'Actions', label: 'Copy email address', run: copyEmail},
      {
        id: 'cv',
        group: 'Actions',
        label: 'Download CV (PDF)',
        run: () => {
          window.location.href = RESUME_URL;
        },
      },
      {id: 'call', group: 'Actions', label: 'Book a 30-minute call', run: () => openUrl(CALENDLY_URL)},
      ...socialLinks.map(
        (s): Command => ({id: s.label, group: 'Actions', label: `Open ${s.label}`, run: () => openUrl(s.href)}),
      ),
      ...spans.map(
        (s): Command => ({
          id: `span-${s.id}`,
          group: 'Career trace',
          label: s.kind === 'role' ? `${s.org}, ${s.title}` : `${s.title}, ${s.org}`,
          hint: s.period,
          run: () => selectSpan(s.id, true),
        }),
      ),
    ],
    [copyEmail, selectSpan],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter(c => `${c.label} ${c.hint ?? ''}`.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  const close = useCallback(() => {
    setPaletteOpen(false);
    setQuery('');
  }, [setPaletteOpen]);

  const onChange = useCallback(
    (cmd: Command | null) => {
      if (!cmd) return;
      close();
      // Let the dialog unmount (and restore scroll) before acting.
      requestAnimationFrame(() => cmd.run());
    },
    [close],
  );

  const onQuery = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value), []);

  return (
    <Dialog className="relative z-50" onClose={close} open={paletteOpen}>
      <div aria-hidden className="fixed inset-0 bg-bg/70 backdrop-blur-sm" />
      <div className="fixed inset-0 flex items-start justify-center px-4 pt-[12vh]">
        <Dialog.Panel className="w-full max-w-xl overflow-hidden rounded-lg border border-line bg-panel shadow-2xl">
          <Dialog.Title className="sr-only">Jump to a section or run an action</Dialog.Title>
          <Combobox nullable onChange={onChange}>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <MagnifyingGlassIcon aria-hidden className="h-5 w-5 text-muted" />
              <Combobox.Input
                autoComplete="off"
                className="h-12 flex-1 border-0 bg-transparent p-0 font-mono text-sm text-ink placeholder:text-muted/70 focus:ring-0"
                onChange={onQuery}
                placeholder="Search sections, actions, or companies"
              />
              <kbd className="rounded bg-raise px-1.5 font-mono text-[11px] text-muted">Esc</kbd>
            </div>
            <Combobox.Options className="max-h-[50vh] overflow-y-auto py-2" static>
              {filtered.length === 0 ? (
                <p className="px-4 py-6 text-sm text-muted">No matches. Try a company name, like LXT.</p>
              ) : (
                filtered.map((cmd, i) => (
                  <Fragment key={cmd.id}>
                    {i === 0 || filtered[i - 1].group !== cmd.group ? (
                      <li className="px-4 pb-1 pt-3 text-xs text-muted" role="presentation">
                        {cmd.group}
                      </li>
                    ) : null}
                    <Combobox.Option as={Fragment} value={cmd}>
                      {({active}) => (
                        <li
                          className={classNames(
                            'mx-2 flex cursor-pointer items-baseline justify-between gap-4 rounded px-3 py-2 text-sm',
                            active ? 'bg-raise text-ink' : 'text-ink/85',
                          )}>
                          <span>{cmd.label}</span>
                          {cmd.hint ? <span className="font-mono text-xs text-muted">{cmd.hint}</span> : null}
                        </li>
                      )}
                    </Combobox.Option>
                  </Fragment>
                ))
              )}
            </Combobox.Options>
          </Combobox>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
});

CommandPalette.displayName = 'CommandPalette';
export default CommandPalette;

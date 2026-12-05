import {ArrowDownTrayIcon, MagnifyingGlassIcon} from '@heroicons/react/24/outline';
import {FC, memo, useCallback, useEffect, useState} from 'react';

import {navSections, RESUME_URL} from '../../data/data';
import {useSite} from '../SiteState';

export const useShortcutLabel = () => {
  const [label, setLabel] = useState('Ctrl K');
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setLabel('⌘K');
  }, []);
  return label;
};

const TopBar: FC = memo(() => {
  const {setPaletteOpen} = useSite();
  const shortcut = useShortcutLabel();
  const openPalette = useCallback(() => setPaletteOpen(true), [setPaletteOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a className="font-mono text-sm font-semibold tracking-tight text-ink" href="#top">
          ahmed<span className="text-muted">.alsabbahy</span>
        </a>
        <nav aria-label="Sections" className="hidden flex-1 gap-5 md:flex">
          {navSections.map(({id, label}) => (
            <a className="text-sm text-muted transition-colors hover:text-ink" href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <button
            className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-sm text-muted transition-colors hover:border-muted hover:text-ink"
            onClick={openPalette}
            type="button">
            <MagnifyingGlassIcon aria-hidden className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only">Jump to</span>
            <kbd className="hidden whitespace-nowrap rounded bg-raise px-1.5 font-mono text-[11px] text-ink sm:inline">
              {shortcut}
            </kbd>
          </button>
          <a
            className="flex items-center gap-1.5 rounded-md bg-amber px-3 py-1.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
            download
            href={RESUME_URL}>
            <ArrowDownTrayIcon aria-hidden className="h-4 w-4" />
            <span>CV</span>
          </a>
        </div>
      </div>
    </header>
  );
});

TopBar.displayName = 'TopBar';
export default TopBar;

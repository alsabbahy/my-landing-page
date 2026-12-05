import {createContext, FC, memo, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState} from 'react';

import {EMAIL, SectionId} from '../data/data';

interface SiteState {
  selectedSpan: string;
  activeSkill: string | null;
  paletteOpen: boolean;
  toast: string | null;
  selectSpan: (id: string, scroll?: boolean) => void;
  setActiveSkill: (skill: string | null) => void;
  setPaletteOpen: (open: boolean) => void;
  copyEmail: () => void;
}

const Ctx = createContext<SiteState | null>(null);

export const useSite = (): SiteState => {
  const value = useContext(Ctx);
  if (!value) throw new Error('useSite must be used inside <SiteStateProvider>');
  return value;
};

export const scrollToSection = (id: SectionId) => document.getElementById(id)?.scrollIntoView({block: 'start'});

const SiteStateProvider: FC<PropsWithChildren> = memo(({children}) => {
  const [selectedSpan, setSelectedSpan] = useState('netguru');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const selectSpan = useCallback((id: string, scroll = false) => {
    setSelectedSpan(id);
    if (scroll) scrollToSection(SectionId.Trace);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => setToast(`Copied ${EMAIL}`))
      .catch(() => setToast(`Couldn't copy. The address is ${EMAIL}`));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // ⌘K / Ctrl+K opens the command palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const value = useMemo(
    () => ({selectedSpan, activeSkill, paletteOpen, toast, selectSpan, setActiveSkill, setPaletteOpen, copyEmail}),
    [selectedSpan, activeSkill, paletteOpen, toast, selectSpan, copyEmail],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
        role="status">
        {toast ? (
          <p className="animate-toast rounded-md border border-line bg-panel px-4 py-2 font-mono text-sm text-ink shadow-lg">
            {toast}
          </p>
        ) : null}
      </div>
    </Ctx.Provider>
  );
});

SiteStateProvider.displayName = 'SiteStateProvider';
export default SiteStateProvider;

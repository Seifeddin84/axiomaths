'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  SITE_THEMES,
  FONT_PACKS,
  loadFonts,
  THEME_STORAGE_KEY,
  FONT_STORAGE_KEY,
  type SiteThemeId,
  type FontPackId,
} from '@/lib/siteThemes';

// Theme menu in the navbar, beside the light/dark button: colours ("Thème") and fonts ("Police"),
// chosen independently and stored only in this browser. "Classique" (the current look) is the default:
// nothing changes for a visitor who never opens the menu.

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice still applies until the page is reloaded */
  }
}

const noop = () => () => {};

const selectClass =
  'min-h-[44px] w-full rounded-md border border-gray-300 bg-white px-1 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100';

export default function ThemeSwitcher() {
  // read once from the browser after hydration ('classic' on the server), no setState in an effect
  const savedTheme = useSyncExternalStore(
    noop,
    () => {
      const saved = readStorage(THEME_STORAGE_KEY);
      return saved && SITE_THEMES.some((t) => t.id === saved) ? (saved as SiteThemeId) : 'classic';
    },
    () => 'classic' as SiteThemeId,
  );
  const savedFont = useSyncExternalStore(
    noop,
    () => {
      const saved = readStorage(FONT_STORAGE_KEY);
      return saved && FONT_PACKS.some((f) => f.id === saved) ? (saved as FontPackId) : 'theme';
    },
    () => 'theme' as FontPackId,
  );
  const [pickedTheme, setPickedTheme] = useState<SiteThemeId | null>(null);
  const [pickedFont, setPickedFont] = useState<FontPackId | null>(null);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const theme = pickedTheme ?? savedTheme;
  const font = pickedFont ?? savedFont;

  // close on a click outside or on Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const root = () => document.documentElement;

  const applyTheme = (id: SiteThemeId) => {
    setPickedTheme(id);
    writeStorage(THEME_STORAGE_KEY, id === 'classic' ? null : id);
    if (font === 'theme') loadFonts(SITE_THEMES.find((t) => t.id === id)?.fonts ?? null);
    if (id === 'classic') root().removeAttribute('data-ax-theme');
    else root().setAttribute('data-ax-theme', id);
  };

  const applyFont = (id: FontPackId) => {
    setPickedFont(id);
    writeStorage(FONT_STORAGE_KEY, id === 'theme' ? null : id);
    if (id === 'theme') {
      loadFonts(SITE_THEMES.find((t) => t.id === theme)?.fonts ?? null);
      root().removeAttribute('data-ax-font');
    } else {
      loadFonts(FONT_PACKS.find((f) => f.id === id)?.fonts ?? null);
      root().setAttribute('data-ax-font', id);
    }
  };

  const resetAll = () => {
    applyFont('theme');
    applyTheme('classic');
  };

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Choisir le thème du site"
        aria-expanded={open}
        title="Thème"
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-accent-500 dark:hover:text-primary-400 transition-colors"
      >
        {/* palette */}
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Thème du site"
          className="absolute right-0 top-full mt-2 z-50 w-[min(18rem,calc(100vw-1.5rem))] rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-xl dark:border-gray-700 dark:bg-gray-900"
        >
          <label className="mb-2 flex flex-col gap-1 font-semibold text-gray-700 dark:text-gray-300">
            Thème
            <select value={theme} onChange={(e) => applyTheme(e.target.value as SiteThemeId)} className={selectClass}>
              {SITE_THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="mb-2 flex flex-col gap-1 font-semibold text-gray-700 dark:text-gray-300">
            Police
            <select value={font} onChange={(e) => applyFont(e.target.value as FontPackId)} className={selectClass}>
              {FONT_PACKS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-semibold text-accent-600 hover:underline dark:text-primary-400"
            >
              Revenir au thème classique
            </button>
            <span className="text-xs text-gray-500 dark:text-gray-400">Gardé sur cet appareil</span>
          </div>
        </div>
      )}
    </div>
  );
}

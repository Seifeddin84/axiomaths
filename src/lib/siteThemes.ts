// Site themes, chosen by each visitor from the theme menu in the navbar (src/components/ThemeSwitcher.tsx).
// Two independent choices, both stored only in the visitor's browser:
//   - colours ("thème"): palette, paper tone, corners, boxes   → data-ax-theme on <html>
//   - fonts  ("police"):  overrides the theme's own fonts       → data-ax-font on <html>
// The CSS is in src/app/themes.css. DEFAULT_THEME + its own fonts is what a visitor gets without a choice
// ("classic", the original orange/teal, is the :root block of themes.css, i.e. no data-ax-theme at all).
// Light/dark is a third choice, stored as 'theme' = 'dark' | 'light' (light when nothing is stored).

const GF = 'https://fonts.googleapis.com/css2?display=swap&family=';
const GARAMOND = GF + 'EB+Garamond:ital,wght@0,400;0,600;0,700;1,400'; // + Playfair Display, already loaded
const PT = GF + 'PT+Sans:wght@400;700&family=PT+Serif:ital,wght@0,400;0,700;1,400';
const ATKINSON = GF + 'Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400';

// Labels are what visitors read in the menu; ids are stored in their browsers, so they never change.
// Listed in the order shown in the menu (default first).
export const SITE_THEMES = [
  { id: 'bleu', label: 'Bleu, fond blanc (par défaut)', fonts: null }, // Manuel's navy palette + Roboto everywhere
  { id: 'classic', label: 'Orange et turquoise', fonts: null },
  { id: 'vert', label: 'Vert doux', fonts: null },
  { id: 'lisible', label: 'Grande lisibilité', fonts: ATKINSON },
  { id: 'manuel', label: 'Manuel scolaire (bleu)', fonts: null }, // Crimson Pro is already loaded
  { id: 'lebosse-vert', label: 'Livre ancien, vert', fonts: GARAMOND },
  { id: 'lebosse-bleu', label: 'Livre ancien, bleu', fonts: GARAMOND },
  { id: 'lebosse', label: 'Livre ancien, brique', fonts: GARAMOND },
  { id: 'lebosse-noir', label: 'Livre ancien, noir et rouge', fonts: GARAMOND },
  { id: 'mir', label: 'Manuel russe, bleu', fonts: PT },
  { id: 'mir-pur', label: 'Manuel russe, noir', fonts: null }, // Computer Modern, self-hosted in public/fonts/cmu
] as const;

export const FONT_PACKS = [
  { id: 'theme', label: 'Celle du thème', fonts: null },
  { id: 'atkinson', label: 'Très lisible (Atkinson)', fonts: ATKINSON },
  { id: 'roboto', label: 'Moderne (Roboto et Lora)', fonts: null },
  { id: 'crimson', label: 'Manuel scolaire (Crimson)', fonts: null },
  { id: 'garamond', label: 'Livre ancien (Garamond)', fonts: GARAMOND },
  { id: 'pt', label: 'Manuel russe (PT Serif)', fonts: PT },
  { id: 'cmu', label: 'Style LaTeX (Computer Modern)', fonts: null }, // self-hosted, loaded on first use
] as const;

export type SiteThemeId = (typeof SITE_THEMES)[number]['id'];
export type FontPackId = (typeof FONT_PACKS)[number]['id'];

/** What every visitor sees until they pick something else (decided 2026-12-04, afternoon: white paper, navy, Roboto). */
export const DEFAULT_THEME: SiteThemeId = 'bleu';
/** Extra stylesheet the default theme needs, linked in <head> (none: Roboto is always loaded). */
export const DEFAULT_THEME_FONTS: string | null = null;

export const THEME_STORAGE_KEY = 'ax-theme';
export const DARK_STORAGE_KEY = 'theme';
export const FONT_STORAGE_KEY = 'ax-font';

// Adds a font stylesheet once; nothing is downloaded for fonts nobody picked.
export function loadFonts(href: string | null) {
  if (!href || document.querySelector(`link[data-ax-fonts="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.setAttribute('data-ax-fonts', href);
  document.head.appendChild(link);
}

// Runs in <head> before the first paint, so a chosen theme never flashes the default one.
// ?theme=<id> / ?font=<id> pick (and remember) a choice; ?theme=<default> and ?font=theme reset them.
// It also restores the light/dark choice, so the page never flashes the other mode.
export const THEME_BOOT_SCRIPT = `(function(){try{
var T=${JSON.stringify(Object.fromEntries(SITE_THEMES.map((t) => [t.id, t.fonts])))};
var F=${JSON.stringify(Object.fromEntries(FONT_PACKS.map((t) => [t.id, t.fonts])))};
var q=new URLSearchParams(location.search),ls=localStorage,h=document.documentElement;
function load(u){if(!u||document.querySelector('link[data-ax-fonts="'+u+'"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href=u;l.setAttribute('data-ax-fonts',u);document.head.appendChild(l);}
function pick(param,key,map,dflt){var v=q.get(param);if(v&&map.hasOwnProperty(v)){if(v===dflt)ls.removeItem(key);else ls.setItem(key,v);}
var c=ls.getItem(key);return c&&c!==dflt&&map.hasOwnProperty(c)?c:null;}
var t=pick('theme','${THEME_STORAGE_KEY}',T,'${DEFAULT_THEME}')||'${DEFAULT_THEME}';
var f=pick('font','${FONT_STORAGE_KEY}',F,'theme');
if(t==='classic')h.removeAttribute('data-ax-theme');else{h.setAttribute('data-ax-theme',t);if(!f)load(T[t]);}
if(ls.getItem('${DARK_STORAGE_KEY}')==='dark')h.classList.add('dark');else h.classList.remove('dark');
if(f){h.setAttribute('data-ax-font',f);load(F[f]);}
}catch(e){}})();`;

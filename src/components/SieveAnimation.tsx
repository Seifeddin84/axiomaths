'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { clampN, columnOf, sieveEvents, SIEVE_MAX_N, SIEVE_MIN_N, type SieveEvent } from '@/lib/sieve';

/**
 * Animated sieve of Eratosthenes (lessons on prime numbers + the blog).
 *
 * In markdown (lessons and blog): an HTML block on its own lines, blank line before and after:
 *
 *     <ax-sieve n="100" cols="10">
 *     </ax-sieve>
 *
 * `n` (10…2000) and `cols` (6, 10 or 30) are only the starting values: the reader can change both.
 * French or Arabic: the `lang` prop (the lesson card passes its own language).
 * Colours follow the site theme (src/app/themes.css): `accent-*` for the prime in progress and the cell just
 * crossed, `bg-white` / `gray-*` for paper and ink; the text font is inherited from the lesson or post.
 */

type Lang = 'fr' | 'ar';

const COLUMN_CHOICES = [6, 10, 30] as const;

const sup2 = (p: number) => `${p}²`;

const T = {
  fr: {
    title: "Le crible d'Ératosthène",
    play: 'Lecture',
    pause: 'Pause',
    step: 'Étape suivante',
    restart: 'Recommencer',
    speed: 'Vitesse',
    columns: 'Colonnes',
    current: 'Premier en cours',
    crossed: 'Barrés',
    primes: 'Premiers trouvés',
    left: 'À examiner',
    gridLabel: (n: number) => `Grille des entiers de 1 à ${n}`,
    intro: (n: number) =>
      `On écrit les entiers de 1 à ${n}. On va barrer tous les nombres qui ne sont pas premiers : ce qui restera, ce sont les nombres premiers.`,
    one: '1 n’est pas premier (il n’a qu’un seul diviseur) : on le barre.',
    prime2: '2 n’est pas barré : c’est le premier nombre premier. On l’entoure, puis on barre tous ses multiples : 4, 6, 8, …',
    prime: (p: number) =>
      `${p} n’est pas barré : aucun nombre plus petit (autre que 1) ne le divise, donc ${p} est premier. On l’entoure, puis on barre ses multiples à partir de ${sup2(p)} = ${p * p} : les multiples plus petits, comme ${2 * p}, sont déjà barrés.`,
    cross: (v: number, p: number) => `On barre ${v} = ${p} × ${v / p}.`,
    already: (v: number, by: number) => `${v} est déjà barré (multiple de ${by}).`,
    columnsLeft: (p: number, cols: number[]) =>
      `Fin du passage de ${p}. Dans cette grille, il ne reste des candidats que dans les colonnes qui commencent par ${list(cols, 'fr')}.`,
    why: (p: number, w: number) =>
      `Ce n’est pas un hasard : un nombre premier plus grand que ${p} n’a aucun diviseur commun avec ${w} (autre que 1), donc il tombe dans une colonne c telle que PGCD(c, ${w}) = 1.`,
    stop: (p: number, n: number) =>
      `Le nombre suivant non barré est ${p}, et ${sup2(p)} = ${p * p} > ${n}. Un nombre composé inférieur ou égal à ${n} a un diviseur premier dont le carré ne dépasse pas ${n}, donc plus petit que ${p} : il est déjà barré. Tous les nombres restants sont premiers.`,
    done: (count: number, n: number) => `Terminé : il y a ${count} nombres premiers inférieurs ou égaux à ${n}.`,
  },
  ar: {
    title: 'غربال إراتوستينس',
    play: 'تشغيل',
    pause: 'إيقاف مؤقّت',
    step: 'الخطوة الموالية',
    restart: 'إعادة',
    speed: 'السرعة',
    columns: 'الأعمدة',
    current: 'العدد الأوّلي الحالي',
    crossed: 'مشطوبة',
    primes: 'أعداد أوّلية',
    left: 'لم تُفحص بعد',
    gridLabel: (n: number) => `جدول الأعداد من 1 إلى ${n}`,
    intro: (n: number) =>
      `نكتب الأعداد الصحيحة الطبيعية من 1 إلى ${n}. سنشطب كلّ عدد ليس أوّليا، فيبقى في الجدول الأعداد الأوّلية فقط.`,
    one: 'العدد 1 ليس أوّليا (له قاسم واحد فقط): نشطبه.',
    prime2: 'العدد 2 غير مشطوب: إنّه أوّل الأعداد الأوّلية. نحيطه بدائرة ثمّ نشطب كلّ مضاعفاته: 4 و 6 و 8 …',
    prime: (p: number) =>
      `العدد ${p} غير مشطوب: لا يقسمه أيّ عدد أصغر منه غير 1، إذن ${p} أوّلي. نحيطه بدائرة ثمّ نشطب مضاعفاته بداية من ${sup2(p)} = ${p * p}، لأنّ المضاعفات الأصغر مثل ${2 * p} مشطوبة من قبل.`,
    cross: (v: number, p: number) => `نشطب ${v} = ${p} × ${v / p}.`,
    already: (v: number, by: number) => `العدد ${v} مشطوب من قبل (مضاعف لـ ${by}).`,
    columnsLeft: (p: number, cols: number[]) =>
      `انتهينا من مضاعفات ${p}. في هذا الجدول لم يبق مرشّحون إلّا في الأعمدة التي تبدأ بـ ${list(cols, 'ar')}.`,
    why: (p: number, w: number) =>
      `ليس ذلك صدفة: العدد الأوّلي الأكبر من ${p} ليس له مع ${w} أيّ قاسم مشترك غير 1، فهو يقع في عمود يبدأ بعدد ليس له مع ${w} أيّ قاسم مشترك غير 1.`,
    stop: (p: number, n: number) =>
      `العدد الموالي غير المشطوب هو ${p}، و ${sup2(p)} = ${p * p} > ${n}. كلّ عدد مركّب أصغر من ${n} أو يساويه له قاسم أوّلي مربّعه لا يتجاوز ${n}، أي أصغر من ${p}، فقد شُطب من قبل. إذن كلّ الأعداد الباقية أوّلية.`,
    done: (count: number, n: number) => `انتهى الغربال: عدد الأعداد الأوّلية الأصغر من ${n} أو المساوية له هو ${count}.`,
  },
} as const;

function list(xs: number[], lang: Lang) {
  if (xs.length <= 1) return xs.join('');
  const head = xs.slice(0, -1).join(lang === 'ar' ? ' و ' : ', ');
  return `${head}${lang === 'ar' ? ' و ' : ' et '}${xs[xs.length - 1]}`;
}

// how long an event holds the screen, in "crossing" units (a crossing = 1)
function weight(e: SieveEvent): number {
  switch (e.kind) {
    case 'one': return 5;
    case 'prime': return 10;
    case 'cross': return e.fresh ? 1 : 0.6;
    case 'passEnd': return e.columns ? 14 : 0;
    case 'stop': return 16;
    case 'reveal': return 0.35;
    case 'done': return 0;
  }
}

// crossings per second for the 10 positions of the speed slider
const RATES = [1.5, 2.5, 4, 6, 9, 14, 22, 40, 80, 200];

// cell state
const CROSSED = 1, PRIME = 2; // 0 = not decided yet

interface RunState {
  idx: number;                       // number of events applied
  cell: Uint8Array;
  current: number | null;            // prime whose multiples are being crossed
  last: number | null;               // last crossed cell
  message: string;
  sub: string | null;
  why: string | null;
  crossed: number;
  primes: number;
}

function freshState(n: number, t: (typeof T)[Lang]): RunState {
  return {
    idx: 0,
    cell: new Uint8Array(n + 1),
    current: null,
    last: null,
    message: t.intro(n),
    sub: null,
    why: null,
    crossed: 0,
    primes: 0,
  };
}

/** What the render reads: a copy of the run state (the engine itself lives in a ref). */
const snapshot = (s: RunState): RunState => ({ ...s, cell: s.cell.slice() });

function apply(s: RunState, e: SieveEvent, n: number, width: number, t: (typeof T)[Lang]) {
  s.idx++;
  switch (e.kind) {
    case 'one':
      s.cell[1] = CROSSED;
      s.crossed++;
      s.message = t.one;
      s.sub = null;
      break;
    case 'prime':
      s.cell[e.p] = PRIME;
      s.primes++;
      s.current = e.p;
      s.last = null;
      s.message = e.p === 2 ? t.prime2 : t.prime(e.p);
      s.sub = null;
      s.why = null;
      break;
    case 'cross':
      s.last = e.v;
      if (e.fresh) {
        s.cell[e.v] = CROSSED;
        s.crossed++;
        s.sub = t.cross(e.v, e.p);
      } else {
        s.sub = t.already(e.v, e.by);
      }
      break;
    case 'passEnd':
      s.last = null;
      if (e.columns) {
        s.message = t.columnsLeft(e.p, e.columns);
        s.why = e.coprime ? t.why(e.p, width) : null;
        s.sub = null;
      }
      break;
    case 'stop':
      s.current = null;
      s.last = null;
      s.message = t.stop(e.p, n);
      s.sub = null;
      s.why = null;
      break;
    case 'reveal':
      s.cell[e.v] = PRIME;
      s.primes++;
      s.last = e.v;
      break;
    case 'done':
      s.last = null;
      s.message = t.done(e.count, n);
      break;
  }
}

// "Étape suivante" stops right after one of these
const isMilestone = (e: SieveEvent) =>
  e.kind === 'one' || e.kind === 'prime' || e.kind === 'stop' || e.kind === 'done' ||
  (e.kind === 'passEnd' && e.columns !== null);

export interface SieveAnimationProps {
  n?: number | string;
  cols?: number | string;
  lang?: Lang;
}

export default function SieveAnimation({ n: nProp = 100, cols: colsProp = 10, lang = 'fr' }: SieveAnimationProps) {
  const t = T[lang];

  const initialCols = (COLUMN_CHOICES as readonly number[]).includes(Number(colsProp)) ? Number(colsProp) : 10;
  const [n, setN] = useState(() => clampN(Number(nProp)));
  const [nDraft, setNDraft] = useState(String(clampN(Number(nProp))));
  const [cols, setCols] = useState(initialCols);
  const [speed, setSpeed] = useState(4); // index into RATES
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<RunState>(() => freshState(clampN(Number(nProp)), T[lang]));

  const events = useMemo(() => sieveEvents(n, cols), [n, cols]);
  const engine = useRef<RunState | null>(null);
  const budget = useRef(0);
  const getEngine = () => (engine.current ??= freshState(n, t));

  /** New run from the start (also when n or the grid width changes). */
  const restart = (nextN = n) => {
    engine.current = freshState(nextN, t);
    budget.current = 0;
    setPlaying(false);
    setView(snapshot(engine.current));
  };
  const reset = () => restart();

  const finished = view.idx >= events.length;

  // playback: requestAnimationFrame, `RATES[speed]` crossing-units per second
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let prev = performance.now();
    const frame = (now: number) => {
      budget.current += ((now - prev) / 1000) * RATES[speed];
      prev = now;
      const s = engine.current ??= freshState(n, T[lang]);
      let changed = false;
      while (s.idx < events.length && budget.current >= weight(events[s.idx])) {
        budget.current -= weight(events[s.idx]);
        apply(s, events[s.idx], n, cols, T[lang]);
        changed = true;
      }
      if (changed) setView(snapshot(s));
      if (s.idx >= events.length) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, events, n, cols, lang]);

  const step = () => {
    const s = getEngine();
    setPlaying(false);
    budget.current = 0;
    while (s.idx < events.length) {
      const e = events[s.idx];
      apply(s, e, n, cols, t);
      if (isMilestone(e)) break;
    }
    setView(snapshot(s));
  };

  const commitN = () => {
    const v = clampN(Number(nDraft));
    setNDraft(String(v));
    if (v !== n) {
      setN(v);
      restart(v);
    }
  };

  const s = view;
  const left = n - s.crossed - s.primes;
  const small = cols >= 30;

  return (
    <div
      className="ax-sieve not-prose my-8 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 p-3 sm:p-5"
    >
      <div className="text-base sm:text-lg font-black text-gray-900 dark:text-gray-100 mb-3">{t.title}</div>

      {/* counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {[
          [t.current, s.current ?? '—'],
          [t.crossed, s.crossed],
          [t.primes, s.primes],
          [t.left, left],
        ].map(([label, value]) => (
          <div key={String(label)} className="border border-gray-300 dark:border-gray-600 px-3 py-2">
            <div className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</div>
            <div className="text-xl sm:text-2xl font-black tabular-nums text-gray-900 dark:text-gray-100">{value}</div>
          </div>
        ))}
      </div>

      {/* narration */}
      <div aria-live="polite" className="min-h-[5.5rem] mb-3 text-[15px] leading-relaxed text-gray-800 dark:text-gray-200">
        <p className="m-0">{s.message}</p>
        {s.why && <p className="m-0 mt-1 text-gray-600 dark:text-gray-400 italic">{s.why}</p>}
        {s.sub && <p className="m-0 mt-1 text-sm text-gray-500 dark:text-gray-400 tabular-nums">{s.sub}</p>}
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
        <button
          type="button"
          onClick={() => (finished ? (reset(), setPlaying(true)) : setPlaying(p => !p))}
          className="px-3 py-1.5 border-2 border-gray-900 dark:border-gray-100 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 font-bold"
        >
          {playing ? `❚❚ ${t.pause}` : `▶ ${t.play}`}
        </button>
        <button
          type="button"
          onClick={step}
          disabled={finished}
          className="px-3 py-1.5 border-2 border-gray-400 dark:border-gray-500 text-gray-900 dark:text-gray-100 font-semibold disabled:opacity-40"
        >
          {t.step}
        </button>
        <button
          type="button"
          onClick={reset}
          className="px-3 py-1.5 border-2 border-gray-400 dark:border-gray-500 text-gray-900 dark:text-gray-100 font-semibold"
        >
          ↺ {t.restart}
        </button>
        <label className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
          {t.speed}
          <input
            type="range"
            min={0}
            max={RATES.length - 1}
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            className="w-24 accent-gray-900 dark:accent-gray-100"
          />
        </label>
        <label className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
          <span dir="ltr">n =</span>
          <input
            type="number"
            inputMode="numeric"
            min={SIEVE_MIN_N}
            max={SIEVE_MAX_N}
            value={nDraft}
            onChange={e => setNDraft(e.target.value)}
            onBlur={commitN}
            onKeyDown={e => e.key === 'Enter' && commitN()}
            className="w-20 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 bg-transparent text-gray-900 dark:text-gray-100 tabular-nums"
          />
        </label>
        <label className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
          {t.columns}
          <select
            value={cols}
            onChange={e => {
              setCols(Number(e.target.value));
              restart();
            }}
            className="px-1 py-1 border-2 border-gray-300 dark:border-gray-600 bg-transparent text-gray-900 dark:text-gray-100"
          >
            {COLUMN_CHOICES.map(c => (
              <option key={c} value={c} className="text-gray-900">
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* grid */}
      <div className="overflow-x-auto">
        <div
          role="img"
          aria-label={t.gridLabel(n)}
          className="grid gap-px"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(${small ? 26 : 22}px, 1fr))`,
            maxWidth: cols === 6 ? 360 : cols === 10 ? (n > 120 ? 460 : 560) : undefined,
          }}
        >
          {Array.from({ length: n }, (_, i) => {
            const v = i + 1;
            const st = s.cell[v];
            const isCurrent = v === s.current;
            const isLast = v === s.last;
            return (
              <div
                key={v}
                data-col={columnOf(v, cols)}
                className={[
                  'relative flex items-center justify-center aspect-square tabular-nums select-none transition-colors duration-150',
                  small ? 'text-[11px]' : cols === 10 ? 'text-[13px] sm:text-base' : 'text-sm sm:text-base',
                  isLast ? 'bg-accent-100 dark:bg-accent-900/40' : '',
                  st === CROSSED
                    ? 'text-gray-400 dark:text-gray-500 line-through decoration-gray-500 decoration-2'
                    : 'text-gray-900 dark:text-gray-100',
                ].join(' ')}
              >
                {st === PRIME ? (
                  <span
                    className={[
                      'flex items-center justify-center rounded-full font-bold',
                      small ? 'w-[24px] h-[24px] border' : 'w-[88%] h-[88%] border-2',
                      isCurrent
                        ? 'bg-accent-600 border-accent-600 text-white'
                        : 'border-gray-900 dark:border-gray-100',
                    ].join(' ')}
                  >
                    {v}
                  </span>
                ) : (
                  v
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

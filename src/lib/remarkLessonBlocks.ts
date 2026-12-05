/* eslint-disable @typescript-eslint/no-explicit-any */
import { visit } from 'unist-util-visit';
import { createSlugger } from '@/lib/headingSlug';

/**
 * remark plugin for lessons (works together with `remark-directive`).
 *
 *   :::definition[Fonction polynôme]      -> coloured box "Définition 1 — Fonction polynôme"
 *   ...
 *   :::
 *
 *   ::::check                             -> "Vérifie-toi" box, with a hidden answer
 *   Question...
 *   :::answer
 *   Réponse...
 *   :::
 *   ::::
 *
 * It also gives every h2 / h3 an id (same rule as the table of contents).
 */

export const BLOCKS: Record<string, { label: string; numbered: boolean }> = {
  definition: { label: 'Définition', numbered: true },
  theorem:    { label: 'Théorème', numbered: true },
  property:   { label: 'Propriété', numbered: true },
  corollary:  { label: 'Conséquence', numbered: false },
  example:    { label: 'Exemple', numbered: true },
  method:     { label: 'Méthode', numbered: true },
  proof:      { label: 'Démonstration', numbered: false },
  curious:    { label: 'Pour les curieux', numbered: false },
  remark:     { label: 'Remarque', numbered: false },
  warning:    { label: 'Attention', numbered: false },
  trap:       { label: 'Piège', numbered: false },
  intuition:  { label: "L'idée", numbered: false },
  check:      { label: 'Vérifie-toi', numbered: true },
  challenge:  { label: 'Défi', numbered: false },
  tic:        { label: 'Avec un tableur', numbered: false },
  history:    { label: 'Math et culture', numbered: false },
  summary:    { label: 'Synthèse', numbered: false },
  offprogram: { label: 'Hors programme', numbered: false },
};

/** Arabic box labels (same keys as BLOCKS). Numbering uses Western digits, as in the Tunisian textbooks. */
export const BLOCKS_AR: Record<string, string> = {
  definition: 'تعريف',
  theorem:    'مبرهنة',
  property:   'خاصية',
  corollary:  'نتيجة',
  example:    'مثال',
  method:     'طريقة',
  proof:      'برهان',
  curious:    'للفضوليين',
  remark:     'ملاحظة',
  warning:    'تنبيه',
  trap:       'فخّ',
  intuition:  'الفكرة',
  check:      'اختبر نفسك',
  challenge:  'تحدٍّ',
  tic:        'مع الحاسوب',
  history:    'رياضيات وثقافة',
  summary:    'خلاصة',
  offprogram: 'خارج البرنامج',
};

const ANSWER_LABEL = { fr: 'Voir la réponse', ar: 'عرض الإجابة' };

/** Folded « hors programme » box: the pupil has to click it on purpose, and the first line says why it matters. */
const OFFPROGRAM = {
  fr: {
    hint: 'Pas au programme officiel · cliquer pour afficher',
    warn: [
      'Attention : ce qui suit n’est ',
      'pas au programme officiel',
      '. En devoir ou au bac, ne l’utilise jamais sans le démontrer : la réponse risque de valoir zéro.',
    ],
  },
  ar: {
    hint: 'خارج البرنامج الرسمي · انقر للعرض',
    warn: ['تنبيه : ما يلي ', 'خارج البرنامج الرسمي', '. في الفرض أو في الباكالوريا لا تستعمله أبدًا دون برهان، وإلا قد تُلغى الإجابة.'],
  },
};
/** the first Synthèse box of a lesson gets this id: « Aller à la synthèse » links and the PDF of the synthesis use it */
export const SYNTHESE_ID = 'synthese';

export interface LessonBlocksOptions {
  lang?: 'fr' | 'ar';
  /** theorem boxes link to their entry of the theorems wiki (off when rendering the wiki itself) */
  wikiLinks?: boolean;
  /**
   * Wiki entry id of a theorem name (`wikiIdForName` of theoremKeys.ts). Passed in by the server-side lesson
   * renderer, so this plugin imports no Node module and can also run in the browser (exercise solutions).
   * Without it there are no wiki links.
   */
  wikiId?: (name: string) => string;
  /** "Propriété 1", "Propriété 2"… (default). Off for exercise solutions: the box title is enough. */
  numbered?: boolean;
  /** give every h2 / h3 an id for the table of contents (default). Off in exercises: ids would repeat on a page. */
  headingIds?: boolean;
}

const WIKI_LINK = {
  fr: 'Démonstration complète et rédaction type examen : liste des théorèmes →',
  ar: 'البرهان الكامل وتحريره : قائمة المبرهنات ←',
};
const SKETCH_LINK = {
  fr: 'Voir la démonstration complète dans la liste des théorèmes →',
  ar: 'البرهان الكامل في قائمة المبرهنات ←',
};
const REDACTION_LABEL = { fr: 'Rédaction', ar: 'التحرير' };
/** a proof laid out as a step table is titled as the structure of the proof; the prose write-up is « Rédaction » */
const PROOF_TABLE_LABEL = { fr: 'Structure de la démonstration', ar: 'هيكل البرهان' };
const hasTable = (n: { type?: string; children?: unknown[] }): boolean =>
  n.type === 'table' || (n.children ?? []).some(c => hasTable(c as { type?: string; children?: unknown[] }));

const text = (value: string) => ({ type: 'text', value });

function el(tagName: string, className: string | null, children: any[]) {
  return {
    type: 'paragraph', // any mdast node works: hName decides the html tag
    data: { hName: tagName, hProperties: className ? { className: [className] } : {} },
    children,
  };
}

export default function remarkLessonBlocks(options: LessonBlocksOptions = {}) {
  const lang = options.lang === 'ar' ? 'ar' : 'fr';
  const wikiLinks = options.wikiLinks !== false && !!options.wikiId;
  const numbered = options.numbered !== false;
  const headingIds = options.headingIds !== false;
  const wikiLink = (name: string, label: string) => ({
    type: 'paragraph',
    data: { hName: 'p', hProperties: { className: ['lesson-box__wiki'] } },
    children: [{ type: 'link', url: `/theoremes#${options.wikiId?.(name)}`, children: [text(label)] }],
  });
  return (tree: any, file: any) => {
    const counters: Record<string, number> = {};
    const slug = createSlugger();
    const source: string = String(file?.value ?? '');

    visit(tree, (node: any, index: number | undefined, parent: any) => {
      // ---- heading ids ---------------------------------------------------
      if (headingIds && node.type === 'heading' && (node.depth === 2 || node.depth === 3)) {
        const start = node.position?.start?.offset;
        const end = node.position?.end?.offset;
        if (start !== undefined && end !== undefined) {
          const raw = source.slice(start, end).replace(/^#+\s*/, '').replace(/\s*#*\s*$/, '');
          node.data = { ...(node.data ?? {}), hProperties: { ...(node.data?.hProperties ?? {}), id: slug(raw) } };
        }
        return;
      }

      // ---- unknown inline / leaf directives: give the text back ----------
      if (node.type === 'textDirective' || node.type === 'leafDirective') {
        if (parent && index !== undefined) {
          const replacement = [text(`${node.type === 'leafDirective' ? '::' : ':'}${node.name}`), ...(node.children ?? [])];
          parent.children.splice(index, 1, ...replacement);
          return index + replacement.length;
        }
        return;
      }

      if (node.type !== 'containerDirective') return;

      const name: string = node.name;
      const children: any[] = node.children ?? [];
      const labelNode = children[0]?.data?.directiveLabel ? children.shift() : null;
      const labelChildren: any[] = labelNode?.children ?? [];
      const attrs = node.attributes ?? {};

      // ---- hidden answer -------------------------------------------------
      if (name === 'answer') {
        node.data = { hName: 'details', hProperties: { className: ['lesson-answer'] } };
        node.children = [
          el('summary', null, labelChildren.length ? labelChildren : [text(ANSWER_LABEL[lang])]),
          el('div', 'lesson-answer__body', children),
        ];
        return;
      }

      // ---- exam-style write-up of a proof: one idea per line -------------
      if (name === 'redaction') {
        // each source line becomes its own paragraph (a new idea), as on an exam sheet
        const lines: any[] = [];
        for (const child of children) {
          if (child.type !== 'paragraph') {
            lines.push(child);
            continue;
          }
          let current: any[] = [];
          const flush = () => {
            if (current.some(n => n.type !== 'text' || n.value.trim())) lines.push({ type: 'paragraph', children: current });
            current = [];
          };
          for (const n of child.children) {
            if (n.type === 'text' && n.value.includes('\n')) {
              const parts = n.value.split('\n');
              parts.forEach((part: string, k: number) => {
                if (k > 0) flush();
                if (part) current.push({ ...n, value: part });
              });
            } else current.push(n);
          }
          flush();
        }
        node.data = { hName: 'div', hProperties: { className: ['lesson-redaction'] } };
        node.children = [el('p', 'lesson-redaction__label', [text(REDACTION_LABEL[lang])]), ...lines];
        return;
      }

      // ---- sign / variation tables ----------------------------------------
      if (name === 'signs') {
        node.data = { hName: 'div', hProperties: { className: ['sign-table'] } };
        node.children = children;
        return;
      }

      // ---- coloured boxes -------------------------------------------------
      const block = BLOCKS[name];
      if (!block) {
        node.data = { hName: 'div', hProperties: { className: [`lesson-${name}`] } };
        return;
      }

      const label =
        name === 'proof' && hasTable(node)
          ? PROOF_TABLE_LABEL[lang]
          : lang === 'ar' ? BLOCKS_AR[name] ?? block.label : block.label;
      let kind = label;
      if (block.numbered && numbered) {
        counters[name] = (counters[name] ?? 0) + 1;
        kind = `${label} ${counters[name]}`;
      }

      const header = el('div', 'lesson-box__header', [
        el('span', 'lesson-box__kind', [text(kind)]),
        ...(labelChildren.length ? [el('span', 'lesson-box__title', labelChildren)] : []),
      ]);

      const hProperties: Record<string, unknown> = { className: ['lesson-box', `lesson-box--${name}`] };
      if (attrs.id) hProperties.id = attrs.id;
      else if (name === 'summary' && headingIds && !counters.__synthese) {
        counters.__synthese = 1;
        hProperties.id = SYNTHESE_ID;
      }

      // a theorem of a lesson links to its wiki entry (full proof + exam-style write-up)
      if (wikiLinks && name === 'theorem') {
        const start = node.position?.start?.offset;
        const firstLine = start !== undefined ? source.slice(start).split('\n', 1)[0] : '';
        const title = /^:+theorem\[([^\]]*)\]/.exec(firstLine)?.[1]?.trim();
        const wikiName = String(attrs.wiki ?? title ?? '').trim();
        if (wikiName) children.push(wikiLink(wikiName, WIKI_LINK[lang]));
      }
      // a « Pour les curieux » sketch links to the full proof: :::curious[Idée]{theorem="Théorème de Rolle"}
      if (wikiLinks && name === 'curious' && attrs.theorem) children.push(wikiLink(String(attrs.theorem), SKETCH_LINK[lang]));

      // proof of an admitted theorem, beyond the programme: folded by default
      if (name === 'curious') {
        const tag = el('span', 'lesson-box__tag', [text(lang === 'ar' ? 'خارج البرنامج' : 'hors programme')]);
        node.data = { hName: 'details', hProperties };
        node.children = [
          { type: 'curiousSummary', data: { hName: 'summary', hProperties: { className: ['lesson-box__header'] } }, children: [...header.children, tag] },
          el('div', 'lesson-box__body', children),
        ];
        return;
      }

      // beyond the official programme (typically the last line of a Synthèse): folded, with an explicit warning
      if (name === 'offprogram') {
        const o = OFFPROGRAM[lang];
        const tag = el('span', 'lesson-box__tag', [text(o.hint)]);
        const warning = el('p', 'lesson-offprogram__warning', [
          text(o.warn[0]),
          { type: 'strong', children: [text(o.warn[1])] },
          text(o.warn[2]),
        ]);
        hProperties.className = [...(hProperties.className as string[]), 'lesson-offprogram'];
        node.data = { hName: 'details', hProperties };
        node.children = [
          { type: 'offprogramSummary', data: { hName: 'summary', hProperties: { className: ['lesson-box__header'] } }, children: [...header.children, tag] },
          el('div', 'lesson-box__body', [warning, ...children]),
        ];
        return;
      }

      node.data = { hName: 'div', hProperties };
      node.children = [header, el('div', 'lesson-box__body', children)];
    });
  };
}

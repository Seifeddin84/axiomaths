# CLAUDE.md — Axiomaths

Axiomaths (axiomaths.com.tn) is a Next.js site (deployed on Vercel) that serves
math exercises for the **Tunisian curriculum** (collège 7ème–9ème, lycée 1ère–4ème).
Each exercise is one markdown file in `exercises/`, with YAML frontmatter.

Main job in this repo: **create exercise files**, either by extracting them from
photos/screenshots or by generating new ones in the house style.

---

## 1. Ground rules

- **Never push to `main`.** Work on a branch `claude/<short-topic>`, open a PR,
  and let Seifeddine review the Vercel preview before merging.
- **Never publish math you have not verified.** Every value, limit, identity or
  "Montrer que…" claim gets checked with SymPy (or numerically) before commit.
  Two published errors were found in the first audit (#67 wrong identity for
  (a−b)³, #88 index typo), which is why this rule exists.
- **Never invent missing content.** If a photo is cut off (left margin, last
  line, missing statement), skip that exercise and say what's missing in the PR.
- **PR #1 (`audit/theme-and-performance`) is a dead end: ignore it completely and never talk about it.**
  Never merge, publish, review, rebase, list, summarise or mention it (not in replies, PR descriptions, commit
  messages or questions), and never ask what to do with it. Leave it out silently of any list of open PRs, and
  whatever "merge all" says. Decided by Seifeddine on 2026-11-20, reinforced on 2026-11-27.
- **Chapitres : seule source = `canonical_chapters.md` (projet Claude), orthographe exacte, et toujours les mots en
  majuscule (Title Case) : « Notion de Polynômes », « Fonction Logarithme Népérien », « Suites Arithmétiques et
  Géométriques ». Petits mots en minuscule (de, du, des, la, le, les, et, à, un, une, sa, dans, sur, en, ou, aux),
  article élidé en minuscule mais mot suivant en majuscule (« d'Étude », « l'Espace »). Le validateur compare à
  l'identique (casse comprise) la valeur du champ `chapter` des exercices *et* des leçons. Jamais de nom inventé,
  raccourci ou paraphrasé. Décidé par Seifeddine le 2026-11-27.
- List every judgement call (fixed typo, corrected statement, guessed section
  or source) in the PR description so it can be reviewed.

## 2. Workflow for a batch

1. `git fetch origin main && git checkout -b claude/<topic> origin/main`
2. **Duplicate check first.** For each exercise, grep a distinctive formula,
   the professor, or the school: `grep -rlF '\tan\left(\dfrac{\pi}{x}' exercises/`,
   `grep -ril "Ayari" exercises/`. Formulas are written in several ways, so try 2–3 variants. Existing match → improve that file
   (missing question, solution, typo) instead of creating a duplicate.
3. Allocate UIDs and filenames with the helper (never by hand):
   `python3 next_exercise.py --school lycee --level 4eme --section "Mathématiques" --chapter "Intégrales" --count 3`
4. Write the files (format below). Figures → section 6.
5. Verify: SymPy checks (keep the script out of the repo),
   `python3 validate_exercises.py ./exercises` (must be 0 errors),
   `node check_katex.mjs <changed files>` (must parse).
   Run `npm run build` if anything in `src/` changed.
6. Commit, push, open PR with: list of new UIDs, fixes, skipped items + why, open questions.

## 2b. Banque : règles permanentes (décidées par Seifeddine)

- **R1. Tout exercice va dans la banque**, quelle que soit sa source (séries, devoirs, bacs…).
  Les doublons banque / devoir / bac sont **voulus** : ne pas dédoublonner, ne pas demander.
  Seuls contrôles : collisions d'uid et fichiers créés deux fois par erreur.
- **R2. La mathématique prime sur la source.** Énoncé juste et solution vérifiée ; une source mal
  retrouvée ne fait pas rejeter l'exercice. On n'affiche jamais une fausse citation : sans lien
  retrouvé, étiquette honnête (« Axiomaths », « résultat classique »).
- **R3. Vision.** Alimenter la banque avec (a) archives / scans, (b) contenu Axiomaths généré en masse dans
  le style tunisien (cible ~50 % de contenu propre à terme ; archive en croissance lente, contenu propre en
  croissance rapide), (c) exercices retrouvés / adaptés depuis les connaissances de Claude, l'internet et les
  livres. Toute adaptation est vérifiée par le code (SymPy / Fractions) avant publication.
- **R4. Répétition d'une IDÉE** (pas de copies avec seulement des chiffres changés). Pour comprendre une
  technique, un élève fort a besoin de 5 à 7 exercices (jusqu'à 10) du même type, *dans le même domaine*, avec
  des habillages différents (valeur absolue, comparaison, simplification, suppression des radicaux, n-ième
  terme, produit remarquable…) ; pour des élèves plus faibles viser 7–10 avec des marches plus petites
  (**à tester** sur de vrais élèves). En plus : variation **par chapitre** (la même idée dans un autre
  chapitre = transfert). Parcours type : 2 techniques nues, 3–4 habillages, 2 déguisements forts, 1 piège,
  puis des exercices de transfert ; hypothèse à tester : finir par un exercice mixte.
- **R5. Champs de frontmatter optionnels** (après `tags`, tolérés par le validateur et le parseur) :
  `provenance` (own | adapted | scan), `source_url` (lien réellement retrouvé), `adapted_from` (texte libre),
  `source_checked` (true seulement si le contenu propre de la page a été lu pendant la session et correspond),
  `idea` (technique, identifiant court partagé entre chapitres : `telescopage`, `denestage`…),
  `dressing` (habillage dans le chapitre), `rung` (1 technique nue · 2 habillages · 3 déguisement fort ·
  4 piège · 5 transfert). `source` reste le texte affiché. **Depuis le 2026-12-05 (Seifeddine) : `idea`, `dressing`
  et `rung` sont renseignés sur chaque nouvel exercice** (généré, adapté ou scanné) ; `idea` est l'identifiant de la
  technique (le même sur toute l'échelle), `dressing` dit en quelques mots ce qui change à cet échelon. Pas d'`idea`
  inventée pour remplir : si l'exercice n'a pas d'idée claire, on le dit dans la PR.
- **R7. Échelles (Seifeddine, 2026-12-05).** Tout bon problème, et **chaque exercice venu d'un scan**, est décliné
  en échelle : on cherche systématiquement une version pour **chaque niveau du collège** (7ème, 8ème, 9ème : nombres,
  aires, triangles isométriques, Thalès, Pythagore, repère, volumes…), puis des versions lycée avec l'outil propre au
  niveau (1ère quart de tour / rapports trigonométriques, 2ème rotations / homothéties / loi des sinus, 3ème produit
  scalaire / formules d'addition / complexes, 4ème Maths déplacements, antidéplacements, similitudes, et les sections
  Sciences Exp., Technique, Informatique quand le chapitre existe). Varier aussi le **type** (calcul, preuve guidée,
  contre-exemple / piège, réciproque, transfert dans l'espace ou en analyse) et la **difficulté** (au moins un Facile
  par échelle ; jamais un lot entièrement Difficile). Une adaptation impossible à un niveau (outil absent du programme)
  est sautée et signalée dans la PR. Toutes les versions partagent la même `idea` et se lient dans les deux sens.
- **R6. Ordre des vagues** pour la suite des imports et générations : d'abord **3ème Économie (3 ES) et 8ème**,
  puis **1ère année et 2ème Sciences**.
- **Étoiles → difficulté** (séries .tex) : ★ et ★★ → Facile, ★★★ → Moyen, ★★★★ → Difficile.
- **Séries générées par Axiomaths** : `source: "Axiomaths"`, `professor: "Axiomaths"`, `year` = année courante.

## 2c. Figures TikZ → PNG, et devoirs

- Une figure TikZ d'un `.tex` devient un PNG : `tikzpicture` isolé dans `\documentclass{standalone}` (pdfLaTeX),
  couleur `axmain` redéfinie en noir, puis `pdftocairo -png -r 240 -singlefile`. Nom : `<stem>.png`, puis
  `<stem>-2.png`, … (voir §6). Couleur conservée seulement quand plusieurs courbes doivent se distinguer.
- **Devoirs** (page `/devoirs`) : un PDF + un YAML dans `public/exams/` (`exams.ts` lit les `.yaml`).
  Champ optionnel `corrige_filename` : le PDF du corrigé, affiché par le bouton « Corrigé ». Le devoir va aussi,
  exercice par exercice, dans la banque (R1).
- `axiomath.sty` de référence : `latex/axiomath.sty` v2.3 (contient `prop`, `\ib`, `rappels`, `\sommaire`, l'option `mir`) ; compiler avec xelatex.

## 3. Filename & UID

`{n}-{school}-{level}[-{section_slug}]-{chapter_slug}-{UID7}.md`

- `n` = integer uid (`111`), `UID7` = zero-padded (`0000111`). UIDs are global and
  sequential; `next_exercise.py` scans frontmatter of `.md` and `.mdx`.
- `section_slug` only for lycée 2ème–4ème: `maths`, `sciences`,
  `sciences-experimentales`, `informatique`, `eco`, `technique`, `lettres`.
- `chapter_slug`: ASCII, no accents, hyphens. Arabic chapters → pass a French
  `--chapter-slug` (e.g. `operations-et-calcul`).
- The site reads `uid` from frontmatter; filenames are not used for routing.
- Extension is `.md` (exactly once — `.md.md` happened before).

## 4. Frontmatter (exact field order)

```yaml
---
uid: "0000111"
school: "lycee"                 # "lycee" | "college"
level: "4eme"                   # college: 7eme 8eme 9eme | lycee: 1ere 2eme 3eme 4eme
section: "Mathématiques"        # see rules below
chapter: "Intégrales"           # MUST be in CANONICAL_CHAPTERS of validate_exercises.py, spelled exactly
source: "Lycée la Soukra : Ariana"   # school + devoir/série, as printed
title: "Suite d'intégrales et logarithme"   # short, descriptive, French (Arabic for collège)
country: "Tunisie"
year: 2025                      # integer, or null if unknown
professor: "M. Haj Ali"         # as printed, or null
difficulty: "Moyen"             # "Facile" | "Moyen" | "Difficile"  (never "Moyenne")
points: 7                       # integer from the barème, or null
tags: ["integrales", "integration-par-parties"]   # kebab-case ASCII, 3–6 tags
bac: "1990-principale-maths"    # optional: id of the bac paper (public/bac/<id>/) it comes from
recommended: true               # optional: worth showing to students → "★ Recommandé" badge + filter
---
```

Section rules:
- Collège and lycée **1ère**: `section: null`.
- Lycée 2ème–4ème: one string, or a list when the exercise fits several sections
  (the site shows it under each): `["Sciences", "Informatique"]`.
- **2ème Sciences and 2ème Informatique are one and the same** (same maths textbook:
  « Sections : Sciences – Technologie de l'informatique »). Always write
  `section: ["Sciences", "Informatique"]` for them (lessons: `sections: ["Sciences", "Informatique"]`).
  The site also merges them on load (`src/lib/sections.ts`), so a file tagged with only one still
  shows under both; the validator warns about it.
- Use the site's section names: 2ème → `Sciences`, `Informatique`,
  `Économie et Service`, `Lettres`; 3ème/4ème → `Mathématiques`,
  `Sciences Expérimentales`, `Economie et Gestion`, `Informatique`, `Technique`, `Lettres`.
  (Not "Technologies de l'Informatique": the 2ème Informatique page would not list it.)
- Typical 4ème analysis (ln, exp, intégrales, réciproques) with no section printed → `"Mathématiques"`,
  and say so in the PR.

## 5. Body format (house style)

- **Language**: collège statements in **Arabic** (as in the Tunisian manuals);
  lycée in **French**. Solutions in the same language as the statement.
- Statement, then a line `---`, then `## Solution`.
  No solution yet → `Pas de solution encore.`
- Numbering: `1.` for questions, `a.` / `b.` for sub-questions, sub-items indented
  3 spaces, **blank line between items** (otherwise markdown merges them).
  Parts: `### Partie A`, `### Partie B`.
- Math: KaTeX via remark-math. Inline `$…$`, display `$$…$$` on its own line.
  Prefer `\dfrac`, `\lim\limits_{x \to +\infty}`, `\displaystyle\int_a^b … \, dx`,
  `\ln`, `\mathbb{R}`, `\mathbb{N}^*`, `\vec{AB}` (or `\overrightarrow{AB}`),
  decimal comma `1{,}9`. Intervals: `]0, +\infty[` (no `\]`/`\[` — they break KaTeX).
  Inside a numbered item, `$$…$$` renders *inline* (small sums/integrals): write `$$\displaystyle …$$`.
  "f^{2n}(x)" meaning a power → say so: "où $f^{k}(x)$ désigne $(f(x))^k$".
- Solutions: **house style below** (detailed, boxed reminders, one idea per line), same numbering as the
  statement. `**Vrai.**` / `**Faux.**` + one-line justification for V-F.
  A short *Remarque* is welcome when it opens a door (e.g. a link to another exercise,
  a famous constant).
- Inside a numbered item, consecutive lines **merge into one paragraph**. In solutions, put each step on its own
  line with a blank line before it (keep the 3-space indent) so the steps stay readable.
- **Links between exercises** (same theme, follow-up, same constant): use the deep link
  `[exercice n°116](/lycee/4eme/mathematiques/integrales#ex-0000116)` — path = level / section / chapter
  in lowercase ASCII with hyphens (the page normalizes accents), anchor `#ex-<UID7>` opens and scrolls to the card.
  Link both ways. College: `/college/<level>/<chapter>#ex-…`.
- A devoir with several exercises → **one file per exercise**, same `source`,
  `professor`, `year`; `points` from each exercise's barème.

**Recommandé.** Set `recommended: true` only for exercises a teacher would pick to show
in class: a classic result reached step by step (Stirling, Leibniz series, e as a limit),
an elegant idea, or a question that links several chapters. Keep it rare (≈ 1 in 5),
or the filter stops meaning anything.

**Défi.** `defi: true` (optional) marks a challenge beyond the programme (olympiad style, off-programme tools such as
inversion, Simson, conics in 3ème). The site shows it in its chapter *after* every regular exercise, with a rose card
and a « 🔥 Défi · hors programme » badge, whatever the sort order. Use the closest canonical chapter. A défi may also be
adapted into a regular exercise of the chapter when the idea fits naturally (R4: no clones).

**Bac papers.** An exercise taken from a paper in `public/bac/<id>/` gets `bac: "<id>"`,
`source: "Bac <year> <session>, Ex. n"` and the paper's `sujet.tex` gets `\banque{<UID7>}`
in that block: the links then go both ways.

### Solutions: house style (rule since 2026-11-18, for every exercise we generate)

Model: Seifeddine's "corrigé détaillé" of the Thalès series (_maths_tutoring). The audience is the **weak and the
average pupil**: detailed, clean, nothing skipped.

- **Reminders in boxes.** Each course tool the exercise needs (theorem, property, formula, definition) is recalled
  in a box *before* the step that uses it (at the top of the solution, or at the start of the numbered item):
  `:::property[Thalès : direct et réciproque]` … `:::`. One box per tool, 1–3 boxes per exercise, not more.
  The key formula inside is framed with `\boxed{…}` (key formulas only, and the final results worth keeping).
- **Steps.** Same numbering as the statement. One idea per line, each step its own paragraph (blank line between).
  Say which property is used ("D'après le rappel…", "Thalès de sommet $A$"). Show the intermediate computation
  (no skipped algebra); display equations on their own line (`$$\displaystyle …$$` inside a numbered item).
  Justify every "Montrer que" fully; finish a question with its result, and a *Contrôle* line when a quick
  check exists.
- **End of the solution** (when useful): `:::intuition` (the idea in one or two lines) and `:::trap` (the typical
  wrong move, one or two lines). Optional `:::method` for a recipe that will be reused.
- **Box kinds** (same as the lessons, unnumbered here): `property`, `theorem`, `definition`, `method`, `example`,
  `remark`, `warning`, `intuition` (« L'idée »), `trap` (« Piège »). Title in brackets, no title needed for
  `intuition`/`trap`. Collège (Arabic) solutions get Arabic labels automatically.
- **Syntax.** `:::kind[Title]` on its own line, content, `:::` on its own line, blank line before and after.
  Inside a numbered item indent the whole box (every line) by the item's indentation (3 spaces).
  Boxes work only in the solution part, nothing else changes for exercises without a `:::` line.
- Reference example: exercise **#44** (2ème Sciences/Informatique, suites).
- Older solutions recall a property as a quote, `> **Produit nul.** …`: `src/lib/remarkReminderBoxes.ts` renders those
  as the same boxes (kind guessed from the title: Définition → bleu, Théorème/Thalès → orange, Méthode/Outils → violet,
  Piège → rouge, otherwise Propriété → teal). New solutions still use the `:::` syntax.

## 6. Figures

- Path: `public/exercises/images/<same stem as the .md>.png`;
  in markdown: `![short description](/exercises/images/<stem>.png)`, placed where
  the statement refers to it.
- Prefer **redrawing** the figure cleanly (matplotlib, white background, black
  lines, hatching where the original hatches) over cropping a photo. Check the PNG
  visually before committing.
- Style: old-textbook, pure black on white, **including graph theory and geometry**. Colour only when it
  clearly helps understanding or use, and then sharp colours (see the lessons log, 2026-11-13).
- **Mir-book look** (2026-11-27): thin uniform black lines, dashed construction lines, italic Computer Modern labels,
  thin axes with small arrowheads, "Fig. n" caption under the figure. Full rule + matplotlib/TikZ presets:
  `.claude/skills/axiomath-design/SKILL.md` §4b.

## 7. Extraction from photos — rules

- After extracting a scan, apply **R7**: propose (and, unless told otherwise, write in the same PR) collège and
  other-level versions of each good exercise, with `idea` / `dressing` / `rung` filled in.

- Be faithful to the text. Silently fix pure typos/OCR noise
  ("dérivable en à droite" → "dérivable à droite", "primitive de U" → "de u").
- If the statement is **mathematically wrong** (false for some n, wrong value),
  make the minimal correction and list it in the PR. Example: "pour tout n non nul"
  where n = 1 makes f(2n) undefined → "pour tout n ≥ 2".
- Don't merge an exercise with the end of the previous one on the same photo.
- Rotated/blurred photos: read carefully; numeric hints that disagree with the
  math (e.g. "α ≈ 1,8" when α ≈ 1,895) are corrected and flagged.
- Unknown source/year/professor → `source: "Série d'exercices — <chapitre>"`,
  `year: null`, `professor: null`, and ask in the PR.

## 8. Generating new exercises

- Stay inside the official program of the level/section and the canonical chapter.
- Match the style of existing exercises of the same chapter (read 2–3 first):
  progressive questions, "Montrer que … En déduire …", a final question that
  ties things together.
- Calibrate `difficulty` against existing files of the same chapter.
- Generated exercises: `source: "Axiomaths"`, `professor: "Axiomaths"`, `year` = current year.
- Always include a full verified solution, in the house style of §5 (boxed reminders, step by step).

## 9. Tools in the repo

| file | use |
|---|---|
| `next_exercise.py` | next UID(s) + canonical filename (non-interactive) |
| `validate_exercises.py` | frontmatter/chapter/difficulty/UID checks — must report 0 errors |
| `check_katex.mjs` | parses all formulas with KaTeX (needs `npm ci`) |
| `scripts/inbox_convert.py` | converts the `.tex` exercises in `inbox/tex/` (from `_maths_tutoring`) to site exercises — see §11 |
| `create_exercise.py` | legacy interactive generator — outdated naming/sections, don't use |
| `scripts/classroom_post.py` | posts `inbox/classroom/*/*/post.yaml` to Google Classroom as drafts (`--check` validates; run by `.github/workflows/classroom.yml` on merge) |
| `latex/axiomath.sty` | Seifeddine's handout package v2.3 (xelatex); option `mir` = Mir rendering for lycée pilote (`latex/MIR_MODE.md`, examples in `latex/examples/`, font in `latex/fonts/literaturnaya/`); `axiomath-mir.sty` is an alias |
| `.claude/skills/axiomath-design/` | design system + UI audit checklist — read it before any change to `src/` UI, CSS or Tailwind |

## 9b. Wiki des mathématiciens (`mathematicians/*.md`, page `/resources/mathematicians`)

- Un fichier par mathématicien : frontmatter `name`, `slug` (nom de famille, sert au tri), `birth`, `death` (négatifs pour
  av. J.-C.), `dates` (optionnel : texte affiché pour les dates approximatives, « vers 287 – 212 av. J.-C. »), `nationality`,
  `letter` (initiale du nom de famille), `fields`, `portrait` (`/mathematicians/<slug>.jpg`, fichier déposé dans `public/mathematicians/` ;
  absent du dépôt, le portrait est simplement masqué par le composant. Seifeddine charge lui-même les images ; Claude n'en télécharge pas).
- Corps : présentation, `## Contributions majeures`, puis `## Dans les exercices d'AxioMath` avec les liens profonds vers les
  exercices (§5) où le théorème ou le nom intervient. Pas de citation inventée ; dates et attributions vérifiées (une
  attribution douteuse est dite telle : droite de Simson = Wallace 1799).
- Chaque fois qu'un exercice utilise un théorème ou un résultat **nommé**, le mathématicien a sa fiche (ajouter l'exercice à
  la liste si la fiche existe déjà). Fait le 2026-11-22 pour toute la banque ; pas de portrait téléchargé.

## 10. Known quirks

- UIDs run 1–619 with no gap (2027-01-01); #70 and #74 are `.mdx`.
- Collège 9ème files #62–66 have `section: "التاسعة أساسي"` (harmless; validator ignores collège sections).

## 11. Inbox hand-off from `_maths_tutoring`

The Claude Project `_maths_tutoring` generates pupils' homework in LaTeX and also drops each exercise as a
`.tex` file in `inbox/tex/<level>/` (branch `inbox/<date>-<topic>`, PR into main, never main itself). **This
project is the manager**: only it allocates UIDs, writes `exercises/`, and publishes. The format contract
the other project follows is `inbox/README.md` (single source of truth; change it there, not in prompts).
The converter maps the tutoring solution constructs to the house style of §5: `prop` → `:::property[…]`,
`\ib{}` → `\boxed{}`, `Idée :` / `Piège :` lines → `:::intuition` / `:::trap` (tested on the Thalès corrigé).

The converter reads both the contract format and the tutoring project's native handout file (`corr` … `\axsol` … `\end{corr}`,
`qcm`); first real batch: 37 files of 8ème (fractions, symétrie centrale), UIDs 306–342 (renumbered from 264–300, which collided with the 3ème Éco import).

Vercel does not build `inbox/*` branches (`vercel.json` `ignoreCommand`; they only add `.tex`), so the tutoring PR has no
preview: the preview to test is the one of our `claude/convert-<batch>` PR. The tutoring project splits a series into one
file per exercise itself (`inbox/README.md`, rule 3).

**Automatic hand-off (rules 6–8 of `inbox/README.md`, 2026-11-27):** every exercise of every série/devoir reaches the
inbox without asking; the pupils' PDFs + `post.yaml` go to `inbox/classroom/<level>/<batch>/` and are posted to Classroom
as **drafts** when the PR is merged (`.github/workflows/classroom.yml`, `scripts/classroom_post.py`). Corrigés are always
detailed with boxes at every level; only the styling changes: `latex/axiomath.sty` (colours) or with the `mir` option
(Mir, for lycée pilote; `latex/MIR_MODE.md`). Exercises with `% audience: "pilote"` get `audience: "pilote"` and the tag `pilote`.

Workflow for a batch (Seifeddine says "new batch", or `git ls-remote --heads origin 'inbox/*'`):

1. `git fetch --depth=50 origin inbox/<branch>` then `git checkout -b claude/convert-<batch> origin/inbox/<branch>`
   (our PR carries the tutoring commits, so one merge closes both PRs).
2. `python3 -B scripts/inbox_convert.py --dry-run` (`-B`: `__pycache__` is tracked, do not dirty it),
   then without `--dry-run`. Files it skips stay in `inbox/tex/` with the reason; fix the metadata or the TeX
   by hand, or send the problem back to the tutoring project through Seifeddine.
3. The script does **not** make anything trustworthy. For every converted exercise, still do §2 and the lessons log (§12):
   - re-derive statement claims and the solution independently (SymPy / numeric, script outside the repo);
   - read the `.md` against the `.tex` (lost question, merged lines, wrong numbering) and open every PNG;
   - triage the "possible duplicate" warnings (an exercise in the bank *and* in a devoir is accepted, but an
     exercise duplicated inside the batch is not);
   - solutions must be step-by-step for a weak pupil; calibrate `difficulty` against the chapter;
   - generated content: `source: "Axiomaths"`, `professor: "Axiomaths"` stay as the script wrote them;
     `provenance`, `dressing`, `rung`, `batch` are kept in the frontmatter (practice-set bookkeeping);
     `recommended` is never set by the tutoring project.
4. `python3 validate_exercises.py ./exercises` (0 errors) and `node check_katex.mjs <new files>`.
5. Commit, push, PR with: new UIDs, skipped files and why, fixes and judgement calls, open questions.
   Seifeddine tests the preview and merges; never push to main.

## 12. Lessons log (append corrections from Seifeddine here)

- 2026-10-30: first batch. Screenshots of the tan(π/x) exercise and the Rafeha Mnihla DC3
  were already in the repo (#31, #32–34) → duplicate check is step 1.
  #32 had silently lost a question at extraction → after extracting, re-count
  the questions against the photo.
- 2026-10-30 (Seifeddine): **change of variable** is not a theorem in the Bac program but is used as a
  technique and accepted in solutions. Use it when it is the natural route (e.g. $t = 1/u$, $x = \tan\theta$);
  when a derivative-based proof also exists, give it as the main proof or as *Autre méthode*.
- 2026-11-13 (Seifeddine): **figures in the old-textbook style by default**: pure black on white, thin
  lines, hatching instead of fills, serif/CM labels (exercise PNGs *and* lesson SVGs). Use colour only
  when the figure cannot be read without it (e.g. several curves that must be told apart).
  Refined the same day: this holds for graph theory and geometry too. Colour is the **exception**, allowed
  when it adds real value to understanding or ease of use (a path in a graph, a highlighted element in a
  geometry figure, curves to tell apart); then use **sharp, saturated colours**, a few at most, and keep
  everything else black.
- 2026-11-13 (Seifeddine): **audit every exercise before adding it to the bank.** Re-derive the
  statement's claims and the printed solution independently (SymPy / numeric), not just the final
  answer; a printed error is corrected minimally and listed in the PR (see Ex. 13 of the 2ème manual, #195).
- 2026-11-13 (pupil test on a laptop, relayed by Seifeddine): a below-average pupil found the
  **solutions too crude** and wants **detailed, step-by-step** ones, and the **lessons too long**.
  For new exercises, write solutions a weak student can follow (one operation per line, say which
  rule is used, no skipped algebra); keep lessons short, with the "À retenir" first.
- 2026-11-13: Éco Séries 7 and 10 are Seifeddine's own compilations (PDF dates March–April 2021),
  so `year: 2021` there is the year of the série, not of an original bac; #182 keeps 2009 (Bac ES Amérique du Nord).
- 2026-11-17: import des séries Thalès (16), Calcul numérique (16), Défis (4) et du devoir 2ème Sciences
  « Polynômes et barycentre » (4) : UIDs 224–263 ; règles R1–R6 ci-dessus. Les exercices Défis portent
  `provenance: adapted`. `source_checked: true` = contenu de la page lu via WebSearch (WebFetch était bloqué
  par la liste d'autorisation de la session) et conforme ; la note de la *Mathematical Gazette* (Cambridge)
  n'a jamais été lue : elle reste une référence historique non vérifiée.
- 2026-11-18 (Seifeddine): **all solutions in the house style of §5** (boxed reminders, framed key formulas,
  detailed steps for weak and average pupils, « L'idée » / « Piège » at the end), modelled on his Thalès corrigé;
  rule for every exercise we generate from now on. Existing solutions stay as they are until rewritten.
- 2026-11-19 (Seifeddine): solution boxes must **catch the eye like the LaTeX handouts** (tcolorbox: solid coloured
  title bar, white text, full frame); `\boxed{}` gets an orange frame. Pupils prefer the **card view**: it has the
  filters (difficulty chips, teacher, order easy → hard), not only the table.
- 2026-11-22 (Seifeddine): **défis** (interesting exercises that go beyond the programme) stay in the bank, visible but
  **last in their chapter** and tinted rose, with the tags kept; R4 still applies (no duplicates, no clones). Implemented
  as `defi: true` (frontmatter, parser, card/table views, converter, `inbox/README.md`). A dedicated `/defis` page across
  levels is a possible second step, not built yet. Lesson: check each generated figure for label collisions (Simson
  figure #383 had two feet sitting on vertices; P was moved by search over the circle).
- 2026-12-04: inbox batches 2ème Translations (M. Sofiene Chtioui, #440–442) and 7ème التناظر المحوري (#443–452).
  The tutoring `.tex` used `\vect{AB}` (from `axiomath.sty`), which KaTeX does not know: the converter now maps it to
  `\overrightarrow`. The three leftover 3ème files in `inbox/tex/3eme/` were skipped on purpose in November (a near-duplicate
  statistics exercise, two clones of the papillon/Morley series): leave them out of conversions.
- 2026-11-22: Bac 2001 session principale (scan sans couche texte, lu page par page) : sujet ajouté dans `public/bac/2001-principale-maths/`
  (retapé en `axiobac`) et les trois blocs en banque, UIDs 401–403. Le scan imprime « 2 » en exposant à la place de « e » dans
  « a = 1 + e^{iθ} » (Ex. 1, 2°) : lu e^{iθ}, signalé dans `sujet.yaml`. Le problème ne cite pas Wallis mais démontre la
  récurrence et le produit de Wallis (u_n = ∫₀^∞ dt/chⁿt = W_{n-1}) : la fiche Wallis le renvoie vers #403, avec la précision que
  le nom n'apparaît pas dans le sujet. Pour compiler `axiobac` dans l'environnement : `apt-get install texlive-lang-french texlive-fonts-extra`.
- 2026-12-05: first scan of the 1986 CNP manual « Mathématique, 5ème année de l'enseignement secondaire (Math-Sciences
  et Math-Technique) » (old 5ème = today's 2ème Sciences): #453–476, `provenance: scan`, `year: 1986`, `professor: null`.
  Its legend (Démonstration, Exemple, Remarque, Propriété, Exercice d'application / résolu / de recherche, Thème de
  recherche) maps well onto `rung`. The 7 « Discuter suivant m » equations of p. 127 were split one per file (practice
  set, `idea: signe-des-racines`). Exercises that point to a course remark not on the photo were left out.
- 2026-12-05 (Seifeddine): **similar triangles are not in the programme.** In the 2ème Sciences manual they appear only in
  the *Explorer* activities 35–36 of « Trigonométrie et mesure des grandeurs », not in its *Synthèse* (pp. 85–86: loi des
  sinus, aire et 2R = abc/2S, El-Kashi, 3 cas d'isométrie, and the metric relations of the right triangle AH·BC = AB·AC,
  AH² = HB·HC, AB² = BH·BC, which pupils may quote directly). Checked on the book by Seifeddine. In activity 35 itself,
  question 2 is the SAS case and question 3 the SSS case. Rule: prove with programme tools (rapports trigonométriques, loi des sinus, El-Kashi,
  Pythagore, homothéties), then **name** the similarity at the end in a `:::remark` (« ces triangles sont dits semblables »),
  or give it as *Autre méthode, pour les curieux*. #479 was rewritten this way; practice set #481–486 (`idea: triangles-semblables`).
  Lesson: "it's in the textbook" ≠ "it's in the programme" — check the *Synthèse* before relying on a tool.
- 2026-12-05 (Seifeddine): **ladders, not islands.** A good problem becomes a ladder across levels and difficulties: a
  numeric collège version (Facile, rung 1), a guided lycée proof (rung 2), a version with the level's own tool (rotation,
  homothétie, produit scalaire, complexes, similitude, déplacement/antidéplacement; rung 3), a converse or a disguise
  (rung 4), an analysis transfer (rung 5). Same `idea` across the ladder, linked both ways. First ladders: #490–508
  (triangular numbers, perpendicular chords, square and 45°, arctan/Machin, tangent circles r = r₁ + r₂, Ptolémée).
  Never ship a batch that is all Difficile (the Wirtinger batch #487–489 was).
- 2026-12-05 (Seifeddine): R7 (ladders for every scan and every good problem, every collège level, varied types and
  difficulties) and `idea`/`dressing`/`rung` on every new exercise. Second ladder batch: Viviani (#509 7ème aires,
  #510 8ème triangles isométriques, #511 8ème tétraèdre, #512 9ème contre-exemple, #514 1ère sinus) and Erdős–Mordell
  (#513 9ème repère, #515 2ème équilatéral, #516 3ème cas général). Pythagore is a **9ème** tool (العلاقات القياسية),
  not 8ème; the pyramid volume is 8ème (الهرم والمخروط والكرة).
- 2026-12-05: three Saturday défis from the Instagram set, chosen by Seifeddine for recreation: #517 (p ≡ 1 [3] ⇔ p = x² + 3y²,
  4ème Divisibilité, a² ≡ −3 admitted, pigeonhole), #518 (relation de Fuss, 3ème Produit scalaire, puissance d'un point),
  #519 (Finsler–Hadwiger, 2ème Trigonométrie, Héron + x, y, z tangent lengths). All `defi: true`. First merge of
  everything to main was asked explicitly by Seifeddine the same day (PRs #87–#91, then #88).
- 2026-12-05 (Seifeddine): **lesson Synthèse** = last box of every lesson, programme items only (manual wording), with an
  « Aller à la synthèse » link and « Cours / Synthèse en PDF » buttons (browser print, `LessonAccordion.tsx` + print CSS in
  `globals.css`). Off-programme items go in a nested `:::offprogram` box, folded with a warning, never printed: pupils must
  click on purpose (« les élèves moyens ne lisent pas l'étiquette et prennent des zéros »). Rules in `lessons/_GUIDE.md`.
- 2026-12-05 (Seifeddine): **bac notation**: never write $\mathcal C^1$, $C^n$ ; say « dérivable sur $I$ et de dérivée continue »,
  « admet une dérivée première / seconde ». **Cauchy–Schwarz is not taught**: either give it as an admitted result in the
  statement, or prove it in a dedicated part (discriminant of $\int (f + \lambda g)^2 \geq 0$) before using it.
- 2027-01-01: three inbox batches converted together (#520–619: 1ère pilote, 2ème Suites, 7ème révision). Converter fixes:
  `$a=$\ib{$b$}` no longer gives the broken `$a=$$\boxed{b}$` (`check_katex.mjs` does not catch it), `\vect` is mapped in inline
  math too, and the Arabic lines « الفكرة » / « انتبه » become `:::intuition` / `:::trap`. Corrections to remember: the word
  « الجذر » (racine carrée) is 8ème, not 7ème; a « Piège » must describe a *false* move (BP/PA = BH/HC is true, BP/PA = PH/AC is not);
  an exercise taken out of a série keeps neither its « Fig. 2 » number nor a title shared by several others.

---
uid: "0000479"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Centre du cercle inscrit : la symétrie qui révèle l'angle droit"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["cercle-inscrit", "triangles-semblables", "symetrie-orthogonale", "bissectrice", "triangle-rectangle"]
recommended: true
provenance: "adapted"
adapted_from: "identité vue sur Instagram (@math.kashani58), énoncée sans preuve ; questions et solutions Axiomaths"
idea: "distance-sommet-centre-inscrit"
dressing: "symétrie par rapport à une bissectrice et triangles semblables"
rung: 3
---

Soit $ABC$ un triangle rectangle en $C$. On note $\alpha = \widehat{BAC}$ et $\beta = \widehat{ABC}$. Le cercle inscrit dans $ABC$ a pour centre $I$ : c'est le point de concours des bissectrices.

Soit $P$ le symétrique de $C$ par rapport à la droite $(BI)$.

![Triangle et cercle inscrit](/exercises/images/479-lycee-2eme-sciences-trigonometrie-0000479.png)

1. Montrer que $P$ appartient au segment $[AB]$ et que $BP = BC$.

2.
   a. Montrer que $IP = IC$ et que $\widehat{IPB} = \widehat{ICB} = 45°$.

   b. En déduire que $\widehat{IPA} = 135°$.

3. Montrer que $\widehat{AIP} = \dfrac{\beta}{2}$.

4.
   a. Montrer que les triangles $AIP$ et $ABI$ sont semblables.

   b. En déduire que $AI^2 = AB \times AP$.

5. Conclure que $AI^2 = AB\,(AB - BC)$. En posant $AB = a$, $BC = b$ et $AI = c$, cela s'écrit $a^2 - c^2 = ab$.

6. **Et si l'angle en $C$ n'est pas droit ?** On suppose seulement que $ABC$ est un triangle tel que $BC < AB$. On note $\gamma = \widehat{ACB}$ et on définit $P$ de la même façon.

   a. Montrer que $P \in [AB]$, que $\widehat{IPA} = 180° - \dfrac{\gamma}{2}$ et que $\widehat{AIP} = \dfrac{\gamma - \alpha}{2}$.

   b. Montrer que $AI^2 = AB \times AP$ si et seulement si $\gamma = 90°$.

   c. En déduire que, dans un triangle $ABC$ quelconque, $AI^2 = AB\,(AB - BC)$ si et seulement si $ABC$ est rectangle en $C$.

---
## Solution

:::property[Symétrie orthogonale et bissectrice]
Une symétrie orthogonale conserve les **distances** et les **angles**. La bissectrice d'un angle en est un **axe de symétrie** : la symétrie d'axe la bissectrice de $\widehat{xOy}$ échange les demi-droites $[Ox)$ et $[Oy)$.
:::

:::property[Triangles semblables]
Deux triangles sont **semblables** s'ils ont leurs angles deux à deux égaux ; leurs côtés homologues sont alors proportionnels.

Il suffit que deux angles soient égaux deux à deux, ou qu'un angle soit égal et compris entre deux côtés proportionnels.
:::

1. $(BI)$ est la bissectrice de $\widehat{ABC}$. La symétrie $s$ d'axe $(BI)$ transforme la demi-droite $[BC)$ en $[BA)$.

   Donc $P = s(C)$ est sur $[BA)$, et $BP = BC$ ($B$ est sur l'axe, $s$ conserve les distances).

   Dans le triangle rectangle, l'hypoténuse est le plus grand côté : $BC < AB$. Donc $BP < BA$ et $P \in [AB]$, $P \neq A$.

2.
   a. $s$ fixe $I$ et $B$ et transforme $C$ en $P$ : $IP = IC$ et $\widehat{IPB} = \widehat{ICB}$.

      $(CI)$ est la bissectrice de l'angle droit $\widehat{ACB}$ : $\widehat{ICB} = 45°$.

   b. $A$, $P$, $B$ sont alignés et $P$ est entre $A$ et $B$ : les angles $\widehat{IPA}$ et $\widehat{IPB}$ sont supplémentaires.

      $$\displaystyle \widehat{IPA} = 180° - 45° = 135°$$

3. Dans le triangle $AIP$ : $\widehat{IAP} = \dfrac{\alpha}{2}$ ($(AI)$ est la bissectrice et $P \in [AB]$).

   $$\displaystyle \widehat{AIP} = 180° - 135° - \dfrac{\alpha}{2} = 45° - \dfrac{\alpha}{2}$$

   Or $\alpha + \beta = 90°$, donc $45° = \dfrac{\alpha}{2} + \dfrac{\beta}{2}$ et $\boxed{\widehat{AIP} = \dfrac{\beta}{2}}$.

4.
   a. Dans les triangles $AIP$ et $ABI$ :

      - $\widehat{IAP} = \widehat{BAI} = \dfrac{\alpha}{2}$ (c'est le même angle) ;
      - $\widehat{AIP} = \dfrac{\beta}{2} = \widehat{ABI}$ (question 3 et bissectrice $(BI)$).

      Deux angles égaux deux à deux : les triangles sont semblables, avec la correspondance $A \leftrightarrow A$, $I \leftrightarrow B$, $P \leftrightarrow I$.

   b. Les côtés homologues sont proportionnels :

      $$\displaystyle \dfrac{AI}{AB} = \dfrac{AP}{AI} \implies \boxed{AI^2 = AB \times AP}$$

5. $AP = AB - BP = AB - BC$ (question 1), donc :

   $$\boxed{AI^2 = AB\,(AB - BC)}$$

   Avec $AB = a$, $BC = b$, $AI = c$ : $c^2 = a^2 - ab$, soit $a^2 - c^2 = ab$.

6.
   a. La question 1 n'utilisait que $BC < AB$ : $P \in [AB]$ et $BP = BC$.

      $\widehat{IPB} = \widehat{ICB} = \dfrac{\gamma}{2}$ (symétrie et bissectrice $(CI)$), donc $\widehat{IPA} = 180° - \dfrac{\gamma}{2}$.

      Dans le triangle $AIP$ :

      $$\displaystyle \widehat{AIP} = 180° - \dfrac{\alpha}{2} - \left(180° - \dfrac{\gamma}{2}\right) = \dfrac{\gamma - \alpha}{2}$$

      (Il est positif : $BC < AB$ et le plus grand côté est opposé au plus grand angle, donc $\alpha < \gamma$.)

   b. Si $\gamma = 90°$, c'est la question 4.

      Réciproquement, si $AI^2 = AB \times AP$, alors $\dfrac{AI}{AB} = \dfrac{AP}{AI}$. Les triangles $AIP$ et $ABI$ ont l'angle $\widehat{A}$ commun compris entre deux côtés proportionnels : ils sont semblables, avec la même correspondance.

      Donc $\widehat{AIP} = \widehat{ABI}$, c'est-à-dire $\dfrac{\gamma - \alpha}{2} = \dfrac{\beta}{2}$, soit $\gamma = \alpha + \beta$.

      Comme $\alpha + \beta + \gamma = 180°$ : $2\gamma = 180°$, $\boxed{\gamma = 90°}$.

   c. Si $BC < AB$ : $AP = AB - BC$ et le 6.b donne l'équivalence.

      Si $BC \geq AB$ : $AB\,(AB - BC) \leq 0 < AI^2$, l'égalité est fausse ; et le triangle n'est pas rectangle en $C$ (l'hypoténuse $AB$ serait le plus grand côté).

      **Conclusion :** $AI^2 = AB\,(AB - BC)$ **caractérise** les triangles rectangles en $C$.

:::intuition
Tout repose sur $45° = \dfrac{\alpha}{2} + \dfrac{\beta}{2}$ : c'est l'angle droit en $C$, et lui seul, qui rend les deux triangles semblables.
:::

:::trap
Écrire les rapports des triangles semblables sans la bonne correspondance : ici $I$ correspond à $B$, pas à $I$.
:::

:::remark[La même identité, autrement]
La même égalité est démontrée dans l'[exercice n°477](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000477) (tangentes et Pythagore, 1ère), l'[exercice n°478](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000478) (trigonométrie, 1ère), l'[exercice n°480](/lycee/4eme/mathematiques/nombres-complexes#ex-0000480) (nombres complexes, 4ème).
:::

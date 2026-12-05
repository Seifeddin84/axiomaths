---
uid: "0000479"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Centre du cercle inscrit : symétrie et loi des sinus"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["cercle-inscrit", "loi-des-sinus", "symetrie-orthogonale", "bissectrice", "triangle-rectangle"]
recommended: true
provenance: "adapted"
adapted_from: "identité vue sur Instagram (@math.kashani58), énoncée sans preuve ; questions et solutions Axiomaths"
idea: "distance-sommet-centre-inscrit"
dressing: "symétrie par rapport à une bissectrice et loi des sinus"
rung: 3
---

Soit $ABC$ un triangle rectangle en $C$. On note $\alpha = \widehat{BAC}$ et $\beta = \widehat{ABC}$. Le cercle inscrit dans $ABC$ a pour centre $I$ : c'est le point de concours des bissectrices.

Soit $P$ le symétrique de $C$ par rapport à la droite $(BI)$.

![Triangle et cercle inscrit](/exercises/images/479-lycee-2eme-sciences-trigonometrie-0000479.png)

1. Montrer que $P$ appartient au segment $[AB]$ et que $BP = BC$.

2.
   a. Montrer que $IP = IC$ et que $\widehat{IPB} = \widehat{ICB} = 45°$.

   b. En déduire que $\widehat{IPA} = 135°$.

3. Montrer que $\widehat{AIP} = \dfrac{\beta}{2}$ et que $\widehat{AIB} = 135°$.

4.
   a. En appliquant la loi des sinus dans le triangle $AIP$, montrer que $AP = \dfrac{AI\,\sin\frac{\beta}{2}}{\sin 135°}$.

   b. En appliquant la loi des sinus dans le triangle $ABI$, montrer que $AI = \dfrac{AB\,\sin\frac{\beta}{2}}{\sin 135°}$.

   c. En déduire que $\dfrac{AP}{AI} = \dfrac{AI}{AB}$, puis que $AI^2 = AB \times AP$.

5. Conclure que $AI^2 = AB\,(AB - BC)$. En posant $AB = a$, $BC = b$ et $AI = c$, cela s'écrit $a^2 - c^2 = ab$.

---
## Solution

:::property[Symétrie orthogonale et bissectrice]
Une symétrie orthogonale conserve les **distances** et les **angles**. La bissectrice d'un angle en est un **axe de symétrie** : la symétrie d'axe la bissectrice de $\widehat{xOy}$ échange les demi-droites $[Ox)$ et $[Oy)$.
:::

:::property[Loi des sinus]
Dans un triangle $ABC$, avec $a = BC$, $b = AC$ et $c = AB$ :

$$\boxed{\dfrac{a}{\sin\widehat{A}} = \dfrac{b}{\sin\widehat{B}} = \dfrac{c}{\sin\widehat{C}}}$$
:::

1. $(BI)$ est la bissectrice de $\widehat{ABC}$. La symétrie $s$ d'axe $(BI)$ transforme la demi-droite $[BC)$ en $[BA)$.

   Donc $P = s(C)$ est sur $[BA)$, et $BP = BC$ ($B$ est sur l'axe, $s$ conserve les distances).

   Dans le triangle rectangle, l'hypoténuse est le plus grand côté : $BC < AB$. Donc $BP < BA$ et $P \in [AB]$, $P \neq A$.

2.
   a. $s$ fixe $I$ et $B$ et transforme $C$ en $P$ : $IP = IC$ et $\widehat{IPB} = \widehat{ICB}$.

      $(CI)$ est la bissectrice de l'angle droit $\widehat{ACB}$ : $\widehat{ICB} = 45°$.

   b. $A$, $P$, $B$ sont alignés et $P$ est entre $A$ et $B$ : les angles $\widehat{IPA}$ et $\widehat{IPB}$ sont supplémentaires.

      $$\displaystyle \widehat{IPA} = 180° - 45° = 135°$$

3. $(AI)$ et $(BI)$ sont des bissectrices : $\widehat{IAB} = \dfrac{\alpha}{2}$ et $\widehat{IBA} = \dfrac{\beta}{2}$. Comme $\alpha + \beta = 90°$ :

   $$\displaystyle \dfrac{\alpha}{2} + \dfrac{\beta}{2} = 45°$$

   Dans le triangle $AIP$ ($P \in [AB]$, donc $\widehat{IAP} = \dfrac{\alpha}{2}$) :

   $$\displaystyle \widehat{AIP} = 180° - 135° - \dfrac{\alpha}{2} = 45° - \dfrac{\alpha}{2} = \dfrac{\beta}{2}$$

   Dans le triangle $AIB$ :

   $$\displaystyle \widehat{AIB} = 180° - \dfrac{\alpha}{2} - \dfrac{\beta}{2} = 180° - 45° = 135°$$

4.
   a. Dans le triangle $AIP$, le côté $AP$ est opposé à l'angle $\widehat{AIP} = \dfrac{\beta}{2}$ et le côté $AI$ à l'angle $\widehat{IPA} = 135°$. D'après la loi des sinus :

      $$\displaystyle \dfrac{AP}{\sin\frac{\beta}{2}} = \dfrac{AI}{\sin 135°} \implies AP = \dfrac{AI\,\sin\frac{\beta}{2}}{\sin 135°}$$

   b. Dans le triangle $ABI$, le côté $AI$ est opposé à l'angle $\widehat{ABI} = \dfrac{\beta}{2}$ et le côté $AB$ à l'angle $\widehat{AIB} = 135°$ :

      $$\displaystyle \dfrac{AI}{\sin\frac{\beta}{2}} = \dfrac{AB}{\sin 135°} \implies AI = \dfrac{AB\,\sin\frac{\beta}{2}}{\sin 135°}$$

   c. On divise chaque égalité par la longueur qui apparaît au second membre :

      $$\displaystyle \dfrac{AP}{AI} = \dfrac{\sin\frac{\beta}{2}}{\sin 135°} \qquad \dfrac{AI}{AB} = \dfrac{\sin\frac{\beta}{2}}{\sin 135°}$$

      Les deux rapports sont égaux : $\dfrac{AP}{AI} = \dfrac{AI}{AB}$, d'où $\boxed{AI^2 = AB \times AP}$.

5. $AP = AB - BP = AB - BC$ (question 1), donc :

   $$\boxed{AI^2 = AB\,(AB - BC)}$$

   Avec $AB = a$, $BC = b$, $AI = c$ : $c^2 = a^2 - ab$, soit $a^2 - c^2 = ab$.

   *Contrôle* avec $BC = 3$, $CA = 4$, $AB = 5$ : le rayon du cercle inscrit vaut $1$ et $AI^2 = 1^2 + 3^2 = 10 = 5 \times (5 - 3)$.

:::intuition
Les triangles $AIP$ et $ABI$ ont les mêmes angles ($\dfrac{\alpha}{2}$, $\dfrac{\beta}{2}$ et $135°$) : la loi des sinus donne alors le **même rapport** entre côtés correspondants. Tout repose sur $\dfrac{\alpha}{2} + \dfrac{\beta}{2} = 45°$, c'est-à-dire sur l'angle droit en $C$.
:::

:::trap
Associer un côté au mauvais angle dans la loi des sinus : chaque côté va avec l'angle **opposé** ($AP$ avec $\widehat{AIP}$, pas avec $\widehat{IAP}$).
:::

:::remark[Autre méthode, pour les curieux : les triangles semblables]
Deux triangles dont les angles sont égaux deux à deux sont dits **semblables** : leurs côtés correspondants sont alors proportionnels (activité 35 du chapitre « Trigonométrie et mesure des grandeurs »). C'est exactement ce que la question 4 a démontré pour $AIP$ et $ABI$, avec la correspondance $A \leftrightarrow A$, $I \leftrightarrow B$, $P \leftrightarrow I$.

Avec cet outil, on peut aussi prouver la **réciproque** : si $AI^2 = AB\,(AB - BC)$, le triangle est rectangle en $C$. Une preuve complète, avec les nombres complexes, est dans l'[exercice n°480](/lycee/4eme/mathematiques/nombres-complexes#ex-0000480).
:::

:::remark[La même identité, autrement]
La même égalité est démontrée dans l'[exercice n°477](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000477) (tangentes et Pythagore, 1ère), l'[exercice n°478](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000478) (trigonométrie, 1ère), l'[exercice n°480](/lycee/4eme/mathematiques/nombres-complexes#ex-0000480) (nombres complexes, 4ème).
:::

---
uid: "0000499"
school: "lycee"
level: "1ere"
section: null
chapter: "Quart de Tour"
source: "Axiomaths"
title: "Carré, diagonale et angle de 45° : le quart de tour"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["quart-de-tour", "carre", "pythagore", "triangles-isometriques"]
provenance: "adapted"
adapted_from: "carré coupé par sa diagonale, a² + b² = c² (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "carre-45-degres"
dressing: "quart de tour"
rung: 2
---

Soit $ABCD$ un carré et $P$, $Q$ deux points de la diagonale $[AC]$, $P$ entre $A$ et $Q$, tels que $\widehat{PDQ} = 45°$.

On note $R$ le quart de tour de centre $D$ qui envoie $A$ sur $C$, et $P' = R(P)$.

![Figure](/exercises/images/499-lycee-1ere-quart-de-tour-0000499.png)

1. Justifier qu'un tel quart de tour existe.

2. Montrer que $CP' = AP$ et $\widehat{DCP'} = 45°$.

3. En déduire que le triangle $QCP'$ est rectangle en $C$.

4.
   a. Montrer que $\widehat{QDP'} = 45°$.

   b. En déduire que les triangles $PDQ$ et $P'DQ$ sont isométriques, puis que $P'Q = PQ$.

5. Montrer que $AP^2 + QC^2 = PQ^2$.

6. Application : le carré a pour côté $12$, $AP = 3\sqrt{2}$ et $QC = 4\sqrt{2}$. Calculer $PQ$ et vérifier que $AP + PQ + QC = AC$.

---
## Solution

:::property[Quart de tour]
Un quart de tour de centre $D$ envoie $M$ sur $M'$ avec $DM' = DM$ et $\widehat{MDM'} = 90°$. Il **conserve les distances et les angles**.
:::

1. $DA = DC$ (côtés du carré) et $\widehat{ADC} = 90°$ : le quart de tour de centre $D$ dans le sens de $A$ vers $C$ envoie $A$ sur $C$.

2. $R$ envoie $A$ sur $C$ et $P$ sur $P'$ : il conserve les distances, donc $CP' = AP$.

   Il envoie le triangle $DAP$ sur le triangle $DCP'$ et conserve les angles : $\widehat{DCP'} = \widehat{DAP} = 45°$ (la diagonale coupe l'angle droit $\widehat{DAB}$ en deux).

3. $\widehat{QCP'} = \widehat{QCD} + \widehat{DCP'} = 45° + 45° = 90°$ : le triangle $QCP'$ est rectangle en $C$.

4.
   a. $\widehat{PDP'} = 90°$ (quart de tour) et $\widehat{PDQ} = 45°$, donc $\widehat{QDP'} = 90° - 45° = 45°$.

   b. Dans les triangles $PDQ$ et $P'DQ$ : $DP = DP'$, le côté $[DQ]$ est commun, et $\widehat{PDQ} = \widehat{P'DQ} = 45°$.

   Ils ont un angle égal compris entre deux côtés égaux : ils sont isométriques, et $P'Q = PQ$.

5. Pythagore dans le triangle $QCP'$ rectangle en $C$ : $QC^2 + CP'^2 = P'Q^2$.

   Avec $CP' = AP$ et $P'Q = PQ$ :

   $$\boxed{AP^2 + QC^2 = PQ^2}$$

6. $PQ^2 = 18 + 32 = 50$, donc $PQ = 5\sqrt{2}$.

   *Contrôle* : $AP + PQ + QC = 12\sqrt{2}$ et $AC = 12\sqrt{2}$ (diagonale d'un carré de côté $12$).

:::intuition
Le quart de tour « replie » le morceau $[AP]$ contre le morceau $[QC]$ en formant un angle droit en $C$ : les trois longueurs deviennent les côtés d'un triangle rectangle.
:::

:::trap
Ne pas confondre : c'est $\widehat{PDQ}$ qui vaut $45°$, pas $\widehat{ADP}$.
:::

:::remark[Pour aller plus loin]
Les mêmes longueurs en repère, au collège : [exercice n°498](/college/9eme/%D8%A7%D9%84%D8%AA%D8%B9%D9%8A%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%88%D9%8A#ex-0000498). La réciproque, avec un antidéplacement : [exercice n°501](/lycee/4eme/mathematiques/deplacements-antideplacements#ex-0000501).
:::

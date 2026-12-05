---
uid: "0000500"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Rotations"
source: "Axiomaths"
title: "Un carré, un point sur un côté, et une rotation"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["rotations", "carre", "angles", "pythagore"]
provenance: "adapted"
adapted_from: "carré coupé par sa diagonale, a² + b² = c² (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "carre-45-degres"
dressing: "construction avec un point sur un côté"
rung: 3
---

Soit $ABCD$ un carré et $M$ un point du segment $[AB]$ distinct de $A$ et de $B$. On note $Q$ le point de la diagonale $[AC]$ tel que $QM = QB$, et $P$ le point d'intersection des droites $(DM)$ et $(AC)$.

![Figure](/exercises/images/500-lycee-2eme-sciences-rotations-0000500.png)

1. Montrer que $QD = QB$. En déduire que $QD = QM$.

2.
   a. Justifier que $\widehat{QDA} = \widehat{QBA}$.

   b. Montrer que $\widehat{QMB} = \widehat{QBA}$, puis que $\widehat{QDA} + \widehat{QMA} = 180°$.

3. En utilisant la somme des angles du quadrilatère $ADQM$, montrer que $\widehat{DQM} = 90°$.

4. En déduire que la rotation de centre $Q$ et d'angle $90°$ qui envoie $D$ sur $M$ existe, et que $\widehat{PDQ} = 45°$.

5. Soit $r$ la rotation de centre $D$ et d'angle $90°$ qui envoie $A$ sur $C$, et $P' = r(P)$. En s'inspirant de la figure, montrer que $AP^2 + QC^2 = PQ^2$.

---
## Solution

:::property[Rotation]
Une rotation conserve les distances et les mesures d'angles. Si $r$ a pour centre $D$ et pour angle $90°$, alors $DP' = DP$ et $\widehat{PDP'} = 90°$.
:::

1. La diagonale $(AC)$ est la médiatrice de l'autre diagonale $[BD]$. $Q$ est sur $(AC)$, donc $QD = QB$. Comme $QM = QB$, on a $QD = QM$.

2.
   a. La symétrie d'axe $(AC)$ échange $B$ et $D$ et fixe $A$ et $Q$ : elle envoie l'angle $\widehat{QBA}$ sur $\widehat{QDA}$, donc ils sont égaux.

   b. Le triangle $QMB$ est isocèle en $Q$ : $\widehat{QMB} = \widehat{QBM} = \widehat{QBA}$.

   $A$, $M$, $B$ sont alignés dans cet ordre : $\widehat{QMA} + \widehat{QMB} = 180°$. Donc :

   $$\displaystyle \widehat{QDA} + \widehat{QMA} = \widehat{QBA} + \widehat{QMA} = \widehat{QMB} + \widehat{QMA} = 180°$$

3. La somme des angles de $ADQM$ vaut $360°$, et $\widehat{DAM} = 90°$ :

   $$\displaystyle \widehat{DQM} = 360° - 90° - \left(\widehat{QDA} + \widehat{QMA}\right) = 360° - 90° - 180° = 90°$$

4. $QD = QM$ et $\widehat{DQM} = 90°$ : la rotation de centre $Q$ et d'angle $90°$ (dans le bon sens) envoie $D$ sur $M$.

   Le triangle $DQM$ est rectangle isocèle en $Q$, donc $\widehat{QDM} = 45°$. $P$ est sur $[DM]$, donc $\widehat{PDQ} = 45°$.

5. $r(A) = C$ et $r(P) = P'$ : $CP' = AP$ et $\widehat{DCP'} = \widehat{DAP} = 45°$, donc $\widehat{QCP'} = 45° + 45° = 90°$.

   $\widehat{QDP'} = \widehat{PDP'} - \widehat{PDQ} = 90° - 45° = 45° = \widehat{PDQ}$, et $DP' = DP$ : les triangles $PDQ$ et $P'DQ$ sont isométriques (un angle égal compris entre deux côtés égaux), donc $P'Q = PQ$.

   Pythagore dans $QCP'$ rectangle en $C$ :

   $$\boxed{AP^2 + QC^2 = PQ^2}$$

:::intuition
Le point $Q$ est le centre du cercle qui passe par $D$, $M$ et $B$ ; deux rotations de $90°$ font tout le travail : une de centre $Q$ (qui envoie $D$ sur $M$), une de centre $D$ (qui envoie $A$ sur $C$).
:::

:::trap
Les angles $\widehat{QMA}$ et $\widehat{QMB}$ sont **supplémentaires** (leur somme fait $180°$), pas égaux.
:::

:::remark[Pour aller plus loin]
La version guidée avec un quart de tour : [exercice n°499](/lycee/1ere/toutes-sections/quart-de-tour#ex-0000499) ; la réciproque : [exercice n°501](/lycee/4eme/mathematiques/deplacements-antideplacements#ex-0000501).
:::

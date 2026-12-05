---
uid: "0000501"
school: "lycee"
level: "4eme"
section: "Mathématiques"
chapter: "Déplacements – Antidéplacements"
source: "Axiomaths"
title: "Carré et angle de 45° : la réciproque"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["deplacements", "antideplacements", "rotation", "symetrie-orthogonale", "carre"]
provenance: "adapted"
adapted_from: "carré coupé par sa diagonale, a² + b² = c² (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "carre-45-degres"
dressing: "réciproque par composition"
rung: 4
---

Le plan est orienté. Soit $ABCD$ un carré direct et $P$, $Q$ deux points de la diagonale $[AC]$, distincts de $A$ et $C$, avec $P$ entre $A$ et $Q$. On suppose que :

$$AP^2 + QC^2 = PQ^2$$

On veut montrer que $\widehat{PDQ} = 45°$. Soit $r$ la rotation de centre $D$ et d'angle $\dfrac{\pi}{2}$, et $P' = r(P)$.

![Figure](/exercises/images/501-lycee-4eme-maths-deplacements-antideplacements-0000501.png)

1. Montrer que $r(A) = C$.

2.
   a. Montrer que l'image par $r$ de la droite $(AC)$ est la droite perpendiculaire à $(AC)$ passant par $C$.

   b. En déduire que $CP' = AP$ et que le triangle $QCP'$ est rectangle en $C$.

   c. Montrer que $QP' = QP$.

3. On note $S$ la symétrie orthogonale d'axe $(DQ)$ et $f = S \circ r$.

   a. Justifier que $(DQ)$ est la médiatrice de $[PP']$. En déduire $S(P') = P$.

   b. Montrer que $f$ est un antidéplacement qui fixe $D$ et $P$. En déduire que $f$ est la symétrie orthogonale d'axe $(DP)$.

4.
   a. En déduire que $r = S_{(DQ)} \circ S_{(DP)}$.

   b. Conclure que $\left(\overrightarrow{DP}, \overrightarrow{DQ}\right) \equiv \dfrac{\pi}{4} \ [\pi]$, puis que $\widehat{PDQ} = 45°$.

5. Énoncer le résultat complet (avec le sens direct, [exercice n°499](/lycee/1ere/toutes-sections/quart-de-tour#ex-0000499)) sous la forme d'une équivalence.

---
## Solution

:::property[Composée de deux symétries d'axes sécants]
Si $\Delta$ et $\Delta'$ se coupent en $D$, alors $S_{\Delta'} \circ S_{\Delta}$ est la rotation de centre $D$ et d'angle $2\left(\vec{u}, \vec{u}'\right)$, où $\vec{u}$ et $\vec{u}'$ dirigent $\Delta$ et $\Delta'$.
:::

:::property[Antidéplacement]
Un antidéplacement qui fixe deux points distincts $D$ et $P$ est la symétrie orthogonale d'axe $(DP)$.
:::

1. $DA = DC$ et $\left(\overrightarrow{DA}, \overrightarrow{DC}\right) \equiv \dfrac{\pi}{2} \ [2\pi]$ car $ABCD$ est direct : $r(A) = C$.

2.
   a. L'image d'une droite par une rotation d'angle $\dfrac{\pi}{2}$ est une droite perpendiculaire. Elle passe par $r(A) = C$.

   b. $P \in (AC)$, donc $P'$ est sur la perpendiculaire à $(AC)$ en $C$ : $(CP') \perp (CQ)$, le triangle $QCP'$ est rectangle en $C$.

   $r$ conserve les distances : $CP' = AP$.

   c. Pythagore : $QP'^2 = QC^2 + CP'^2 = QC^2 + AP^2 = PQ^2$, donc $QP' = QP$.

3.
   a. $DP' = DP$ (rotation) et $QP' = QP$ : $D$ et $Q$ sont tous deux sur la médiatrice de $[PP']$ ($P \neq P'$ car $P \neq D$). Cette médiatrice est donc $(DQ)$, et $S(P') = P$.

   b. $r$ est un déplacement et $S$ un antidéplacement : $f = S \circ r$ est un antidéplacement.

   $f(D) = S(r(D)) = S(D) = D$ car $D \in (DQ)$, et $f(P) = S(P') = P$.

   D'après le rappel, $\boxed{f = S_{(DP)}}$.

4.
   a. $S_{(DQ)} \circ S_{(DQ)} = \mathrm{id}$, donc $S_{(DQ)} \circ f = r$, c'est-à-dire $r = S_{(DQ)} \circ S_{(DP)}$.

   b. D'après le rappel, $S_{(DQ)} \circ S_{(DP)}$ est la rotation de centre $D$ et d'angle $2\left(\overrightarrow{DP}, \overrightarrow{DQ}\right)$. Donc :

   $$\displaystyle 2\left(\overrightarrow{DP}, \overrightarrow{DQ}\right) \equiv \dfrac{\pi}{2} \ [2\pi] \quad\Longrightarrow\quad \left(\overrightarrow{DP}, \overrightarrow{DQ}\right) \equiv \dfrac{\pi}{4} \ [\pi]$$

   $P$ et $Q$ sont dans l'angle droit $\widehat{ADC}$, donc $\widehat{PDQ} \in [0°, 90°]$ : la seule valeur possible est $\widehat{PDQ} = 45°$.

5. Pour $P$, $Q$ sur $[AC]$ avec $P$ entre $A$ et $Q$ :

   $$\widehat{PDQ} = 45° \iff AP^2 + QC^2 = PQ^2$$

:::intuition
Un déplacement ($r$) et un antidéplacement ($S$) se composent en une symétrie : l'angle de la rotation se « coupe en deux » en passant par deux axes.
:::

:::trap
De $2\theta \equiv \dfrac{\pi}{2} \ [2\pi]$ on tire $\theta \equiv \dfrac{\pi}{4}$ modulo $\pi$, pas modulo $2\pi$ : il faut un argument géométrique pour écarter $\dfrac{5\pi}{4}$.
:::

:::remark[Pour aller plus loin]
Le sens direct en repère, au collège : [exercice n°498](/college/9eme/%D8%A7%D9%84%D8%AA%D8%B9%D9%8A%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%88%D9%8A#ex-0000498) ; avec une rotation en 2ème : [exercice n°500](/lycee/2eme/sciences/rotations#ex-0000500).
:::

---
uid: "0000497"
school: "lycee"
level: "3eme"
section: ["Mathématiques", "Sciences Expérimentales"]
chapter: "Produit Scalaire dans le Plan"
source: "Axiomaths"
title: "Cordes perpendiculaires et théorème de la médiane"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["produit-scalaire", "theoreme-de-la-mediane", "cercle", "cordes-perpendiculaires"]
provenance: "adapted"
adapted_from: "cordes perpendiculaires d'un cercle (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "cordes-perpendiculaires"
dressing: "théorème de la médiane"
rung: 3
---

Soit $\mathscr{C}$ un cercle de centre $O$ et de rayon $r$. Deux cordes $[AB]$ et $[CD]$ de $\mathscr{C}$ sont perpendiculaires et se coupent en un point $P$ intérieur au cercle. On note $I$ et $J$ les milieux respectifs de $[AB]$ et $[CD]$. On suppose $P$ distinct de $I$ et de $J$.

![Figure](/exercises/images/497-lycee-3eme-maths-produit-scalaire-dans-le-plan-0000497.png)

1. Justifier que $(OI) \perp (AB)$ et $(OJ) \perp (CD)$, puis que $OIPJ$ est un rectangle.

2. Montrer que $IA^2 = r^2 - OI^2$.

3. À l'aide du théorème de la médiane, montrer que $PA^2 + PB^2 = 2PI^2 + 2r^2 - 2OI^2$.

4. Écrire l'égalité analogue pour $PC^2 + PD^2$, puis montrer que :

   $$PA^2 + PB^2 + PC^2 + PD^2 = 4r^2$$

5.
   a. Montrer que $\overrightarrow{PA} \cdot \overrightarrow{PB} = PI^2 - IA^2$.

   b. En déduire que $PA \times PB = PC \times PD = r^2 - OP^2$.

6. Que devient le résultat de la question 4 lorsque $P = O$ ? Interpréter.

---
## Solution

:::property[Théorème de la médiane]
Si $I$ est le milieu de $[AB]$, pour tout point $M$ :

$$\boxed{MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}}$$
:::

1. $OA = OB = r$ : $O$ est sur la médiatrice de $[AB]$, qui passe aussi par $I$. Donc $(OI)$ est cette médiatrice et $(OI) \perp (AB)$. De même $(OJ) \perp (CD)$.

   Le quadrilatère $OIPJ$ a trois angles droits : en $I$, en $P$ (car $(AB) \perp (CD)$) et en $J$. C'est un rectangle, donc $PI = OJ$ et $PJ = OI$.

2. Le triangle $OIA$ est rectangle en $I$. D'après Pythagore : $OA^2 = OI^2 + IA^2$, soit $IA^2 = r^2 - OI^2$.

3. D'après le rappel avec $M = P$ et $\dfrac{AB^2}{2} = \dfrac{(2IA)^2}{2} = 2IA^2$ :

   $$\displaystyle PA^2 + PB^2 = 2PI^2 + 2IA^2 = 2PI^2 + 2r^2 - 2OI^2$$

4. De même : $PC^2 + PD^2 = 2PJ^2 + 2r^2 - 2OJ^2$. On additionne :

   $$\displaystyle PA^2 + PB^2 + PC^2 + PD^2 = 4r^2 + 2(PI^2 - OJ^2) + 2(PJ^2 - OI^2)$$

   Le rectangle donne $PI = OJ$ et $PJ = OI$ : les deux parenthèses sont nulles, et la somme vaut $\boxed{4r^2}$.

5.
   a. $\overrightarrow{PA} = \overrightarrow{PI} + \overrightarrow{IA}$ et $\overrightarrow{PB} = \overrightarrow{PI} + \overrightarrow{IB} = \overrightarrow{PI} - \overrightarrow{IA}$. Donc :

   $$\displaystyle \overrightarrow{PA} \cdot \overrightarrow{PB} = \left(\overrightarrow{PI} + \overrightarrow{IA}\right) \cdot \left(\overrightarrow{PI} - \overrightarrow{IA}\right) = PI^2 - IA^2$$

   b. Le triangle $OIP$ est rectangle en $I$ : $PI^2 = OP^2 - OI^2$. Avec la question 2 :

   $$\displaystyle \overrightarrow{PA} \cdot \overrightarrow{PB} = (OP^2 - OI^2) - (r^2 - OI^2) = OP^2 - r^2$$

   $P$ est entre $A$ et $B$, les vecteurs sont de sens contraires : $\overrightarrow{PA} \cdot \overrightarrow{PB} = -PA \times PB$. Donc $PA \times PB = r^2 - OP^2$.

   Le même calcul avec $J$ donne $PC \times PD = r^2 - OP^2$.

6. Si $P = O$, les deux cordes sont des diamètres et $PA = PB = PC = PD = r$ : on retrouve $4r^2$. Le résultat dit que cette somme ne change pas quand on déplace le point de croisement.

:::intuition
Le théorème de la médiane remplace chaque paire de longueurs par le milieu de la corde ; le rectangle $OIPJ$ fait le reste.
:::

:::trap
Oublier le signe : $\overrightarrow{PA} \cdot \overrightarrow{PB}$ est **négatif** quand $P$ est entre $A$ et $B$.
:::

:::remark[Pour aller plus loin]
La même égalité en coordonnées : [exercice n°496](/lycee/1ere/toutes-sections/activites-dans-un-repere#ex-0000496). La quantité $OP^2 - r^2$ s'appelle la **puissance** du point $P$ par rapport au cercle.
:::

---
uid: "0000507"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Axiomaths"
title: "Deux cercles tangents intérieurement : r = r₁ + r₂"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["homotheties", "cercle", "cercles-tangents", "parallelogramme"]
provenance: "adapted"
adapted_from: "cercles tangents intérieurement, r = r1 + r2 (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "cercles-tangents-r1-r2"
dressing: "homothéties de centres les points de contact"
rung: 3
---

Soit $\mathscr{C}$ un cercle de centre $O$ et de rayon $R$, et $A$, $B$ deux points distincts de $\mathscr{C}$.

On dit qu'un cercle $\mathscr{C}_1$ de centre $O_1$ et de rayon $r_1 < R$ est **tangent intérieurement** à $\mathscr{C}$ en $A$ si $O_1 \in [OA]$ et $O_1A = r_1$.

Soit $\mathscr{C}_1$ (centre $O_1$, rayon $r_1$) tangent intérieurement à $\mathscr{C}$ en $A$, et $\mathscr{C}_2$ (centre $O_2$, rayon $r_2$) tangent intérieurement à $\mathscr{C}$ en $B$. On suppose que $\mathscr{C}_1$ et $\mathscr{C}_2$ se coupent en un point $P$ du segment $[AB]$, distinct de $A$ et de $B$.

![Figure](/exercises/images/507-lycee-2eme-sciences-homotheties-0000507.png)

1. Soit $h_1$ l'homothétie de centre $A$ et de rapport $\dfrac{r_1}{R}$.

   a. Montrer que $h_1(O) = O_1$, puis que $h_1(\mathscr{C}) = \mathscr{C}_1$.

   b. Soit $B' = h_1(B)$. Montrer que $B'$ appartient à $\mathscr{C}_1$ et à la droite $(AB)$, et que $B' \neq A$.

   c. En déduire que $B' = P$, c'est-à-dire $\overrightarrow{AP} = \dfrac{r_1}{R}\,\overrightarrow{AB}$.

2. Montrer de même que $\overrightarrow{BP} = \dfrac{r_2}{R}\,\overrightarrow{BA}$.

3. En déduire que $\boxed{r_1 + r_2 = R}$.

4. Montrer que $\overrightarrow{O_1P} = \dfrac{r_1}{R}\,\overrightarrow{OB}$ et $\overrightarrow{OO_2} = \dfrac{r_1}{R}\,\overrightarrow{OB}$. En déduire que $OO_1PO_2$ est un parallélogramme.

5. Application : $R = 6$, $AB = 9$ et $AP = 6$. Calculer $r_1$ et $r_2$.

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $A$ et de rapport $k$ envoie $M$ sur $M'$ tel que $\boxed{\overrightarrow{AM'} = k\,\overrightarrow{AM}}$. L'image d'un cercle de centre $O$ et de rayon $R$ est le cercle de centre $h(O)$ et de rayon $|k|\,R$. Elle conserve l'alignement.
:::

1.
   a. $O_1 \in [AO]$ et $AO_1 = r_1$, $AO = R$ : les vecteurs $\overrightarrow{AO_1}$ et $\overrightarrow{AO}$ ont même sens, donc $\overrightarrow{AO_1} = \dfrac{r_1}{R}\,\overrightarrow{AO}$, soit $h_1(O) = O_1$.

   $h_1(\mathscr{C})$ est le cercle de centre $O_1$ et de rayon $\dfrac{r_1}{R} \times R = r_1$ : c'est $\mathscr{C}_1$.

   b. $B \in \mathscr{C}$, donc $B' = h_1(B) \in \mathscr{C}_1$. $\overrightarrow{AB'} = \dfrac{r_1}{R}\,\overrightarrow{AB}$ : $B'$ est sur $(AB)$, et $B' \neq A$ car $\overrightarrow{AB} \neq \vec{0}$.

   c. La droite $(AB)$ coupe le cercle $\mathscr{C}_1$ en au plus deux points. $A$ et $P$ sont deux tels points distincts. $B'$ en est un autre, distinct de $A$ : donc $B' = P$, et $\overrightarrow{AP} = \dfrac{r_1}{R}\,\overrightarrow{AB}$.

2. Le même raisonnement avec l'homothétie $h_2$ de centre $B$ et de rapport $\dfrac{r_2}{R}$ (qui envoie $O$ sur $O_2$ et $\mathscr{C}$ sur $\mathscr{C}_2$) donne $h_2(A) = P$ : $\overrightarrow{BP} = \dfrac{r_2}{R}\,\overrightarrow{BA}$.

3. $\overrightarrow{AB} = \overrightarrow{AP} + \overrightarrow{PB} = \dfrac{r_1}{R}\,\overrightarrow{AB} + \dfrac{r_2}{R}\,\overrightarrow{AB} = \dfrac{r_1 + r_2}{R}\,\overrightarrow{AB}$.

   $\overrightarrow{AB} \neq \vec{0}$, donc $\dfrac{r_1 + r_2}{R} = 1$ : $r_1 + r_2 = R$.

4. $h_1$ envoie $O$ sur $O_1$ et $B$ sur $P$ : $\overrightarrow{O_1P} = \dfrac{r_1}{R}\,\overrightarrow{OB}$.

   $O_2 \in [OB]$ avec $O_2B = r_2$ : $\overrightarrow{OO_2} = \dfrac{R - r_2}{R}\,\overrightarrow{OB} = \dfrac{r_1}{R}\,\overrightarrow{OB}$ (question 3).

   Donc $\overrightarrow{OO_2} = \overrightarrow{O_1P}$ : $OO_1PO_2$ est un parallélogramme.

5. $r_1 = R \times \dfrac{AP}{AB} = 6 \times \dfrac{6}{9} = 4$ et $r_2 = R - r_1 = 2$.

:::intuition
Chaque petit cercle est une « photo réduite » du grand, prise depuis le point de contact. Les deux réductions se rejoignent en $P$, donc les rapports s'additionnent à $1$.
:::

:::trap
Dire « $B'$ est sur $\mathscr{C}_1$ et sur $(AB)$, donc $B' = P$ » sans écarter $B' = A$ : la droite coupe le cercle en deux points.
:::

:::remark[Pour aller plus loin]
La même figure en chiffres, avec Thalès : [exercice n°506](/college/9eme/%D9%85%D8%A8%D8%B1%D9%87%D9%86%D8%A9-%D8%B7%D8%A7%D9%84%D8%B3-%D9%88%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA%D9%87%D8%A7#ex-0000506).
:::

---
uid: "0000496"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités dans un Repère"
source: "Axiomaths"
title: "Deux cordes perpendiculaires : le cas général"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["repere", "distance", "cercle", "cordes-perpendiculaires", "calcul-litteral"]
provenance: "adapted"
adapted_from: "cordes perpendiculaires d'un cercle (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "cordes-perpendiculaires"
dressing: "preuve générale en coordonnées"
rung: 2
---

Le plan est muni d'un repère orthonormé $(O, \vec{i}, \vec{j})$. Soit $\mathscr{C}$ le cercle de centre $O$ et de rayon $r > 0$, et $P(p\,;\,q)$ un point tel que $p^2 + q^2 < r^2$ ($P$ est à l'intérieur de $\mathscr{C}$).

La droite $\Delta$ d'équation $y = q$ coupe $\mathscr{C}$ en $A$ et $B$ ($A$ à gauche) ; la droite $\Delta'$ d'équation $x = p$ coupe $\mathscr{C}$ en $C$ et $D$ ($C$ en haut).

![Figure](/exercises/images/496-lycee-1ere-activites-dans-un-repere-0000496.png)

1. On pose $h = \sqrt{r^2 - q^2}$ et $v = \sqrt{r^2 - p^2}$. Montrer que $A(-h\,;\,q)$, $B(h\,;\,q)$, $C(p\,;\,v)$ et $D(p\,;\,-v)$.

2. Justifier que $-h < p < h$ et $-v < q < v$, puis exprimer $PA$, $PB$, $PC$ et $PD$ en fonction de $h$, $v$, $p$ et $q$.

3. Montrer que $PA^2 + PB^2 + PC^2 + PD^2 = 4r^2$.

4. Montrer que $PA \times PB = PC \times PD = r^2 - OP^2$.

5. Montrer que $AC^2 + BD^2 = 4r^2$.

6. Application : $r = 5$ et $P(3\,;\,3)$. Calculer $PA$, $PB$, $PC$, $PD$ et vérifier les résultats des questions 3 et 4.

---
## Solution

:::property[Point d'un cercle]
$M(x\,;\,y)$ appartient au cercle de centre $O$ et de rayon $r$ si et seulement si $\boxed{x^2 + y^2 = r^2}$.
:::

1. Un point de $\Delta$ s'écrit $M(x\,;\,q)$. Il est sur $\mathscr{C}$ si et seulement si $x^2 + q^2 = r^2$, c'est-à-dire $x^2 = r^2 - q^2 = h^2$.

   Donc $x = -h$ ou $x = h$ : $A(-h\,;\,q)$ et $B(h\,;\,q)$.

   De même, $M(p\,;\,y)$ est sur $\mathscr{C}$ si et seulement si $y^2 = r^2 - p^2 = v^2$ : $C(p\,;\,v)$ et $D(p\,;\,-v)$.

2. $p^2 + q^2 < r^2$ donne $p^2 < r^2 - q^2 = h^2$, donc $|p| < h$, soit $-h < p < h$. De même $q^2 < v^2$, donc $-v < q < v$.

   $A$, $P$, $B$ ont la même ordonnée $q$ :

   $$PA = |p - (-h)| = h + p \qquad PB = |h - p| = h - p$$

   $C$, $P$, $D$ ont la même abscisse $p$ :

   $$PC = |v - q| = v - q \qquad PD = |q - (-v)| = v + q$$

3. On développe avec les identités remarquables :

   $$\displaystyle PA^2 + PB^2 = (h + p)^2 + (h - p)^2 = 2h^2 + 2p^2$$

   $$\displaystyle PC^2 + PD^2 = (v - q)^2 + (v + q)^2 = 2v^2 + 2q^2$$

   La somme vaut $2(r^2 - q^2) + 2p^2 + 2(r^2 - p^2) + 2q^2 = \boxed{4r^2}$.

4. $PA \times PB = (h + p)(h - p) = h^2 - p^2 = r^2 - q^2 - p^2 = r^2 - OP^2$.

   $PC \times PD = (v - q)(v + q) = v^2 - q^2 = r^2 - p^2 - q^2 = r^2 - OP^2$.

5. Les droites $\Delta$ et $\Delta'$ sont perpendiculaires en $P$. Le triangle $APC$ est rectangle en $P$, et $BPD$ aussi. D'après Pythagore :

   $$\displaystyle AC^2 + BD^2 = (PA^2 + PC^2) + (PB^2 + PD^2) = 4r^2$$

6. $h = \sqrt{25 - 9} = 4$ et $v = 4$ : $PA = 7$, $PB = 1$, $PC = 1$, $PD = 7$.

   *Contrôle* : $49 + 1 + 1 + 49 = 100 = 4 \times 25$ et $7 \times 1 = 1 \times 7 = 25 - 18$.

:::intuition
La somme des quatre carrés ne dépend pas de la position de $P$ : déplacer $P$ allonge une corde d'un côté et la raccourcit de l'autre, et les deux effets se compensent.
:::

:::remark[Pour aller plus loin]
La même figure en chiffres, au collège : [exercice n°495](/college/9eme/%D8%A7%D9%84%D8%AA%D8%B9%D9%8A%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%88%D9%8A#ex-0000495). Une preuve sans coordonnées, par le théorème de la médiane : [exercice n°497](/lycee/3eme/mathematiques/produit-scalaire-dans-le-plan#ex-0000497).
:::

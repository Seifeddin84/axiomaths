---
uid: "0000493"
school: "lycee"
level: "3eme"
section: "Economie et Gestion"
chapter: "Dénombrement"
source: "Axiomaths"
title: "Paver un couloir avec des dominos"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["denombrement", "combinaisons", "recurrence", "fibonacci"]
provenance: "adapted"
adapted_from: "exercice de dénombrement (pavages 2 × n par des dominos) vu sur Instagram @xyzmath21 ; énoncé et solution Axiomaths"
idea: "denombrement-par-recurrence"
dressing: "pavage par dominos"
rung: 2
---

On veut paver un rectangle de $2$ cases de haut et $n$ cases de long avec des dominos de taille $2 \times 1$ (chaque domino couvre deux cases voisines, posé debout ou couché). On note $a_n$ le nombre de pavages possibles.

1. Dessiner tous les pavages pour $n = 1$, $n = 2$ et $n = 3$. En déduire $a_1$, $a_2$ et $a_3$.

2. Pour $n \geq 3$, on regarde la première colonne du rectangle.

   a. Si elle est couverte par un domino debout, combien reste-t-il de façons de paver le reste ?

   b. Sinon, montrer qu'elle est couverte par deux dominos couchés l'un sur l'autre, et compter les façons de paver le reste.

   c. En déduire que $a_n = a_{n-1} + a_{n-2}$.

3. Calculer $a_{10}$.

4. Dans un pavage du rectangle $2 \times 10$, les dominos couchés vont par paires superposées. On note $h$ le nombre de ces paires et $v$ le nombre de dominos debout.

   a. Montrer que $v + 2h = 10$.

   b. Combien de pavages comportent exactement $h = 2$ paires couchées ?

   c. Retrouver $a_{10}$ en additionnant, pour $h = 0, 1, \dots, 5$, les nombres de pavages correspondants.

---
## Solution

:::property[Combinaisons]
Le nombre de façons de choisir $p$ places parmi $n$ est $\boxed{\mathrm{C}_n^p = \dfrac{n!}{p!\,(n-p)!}}$.
:::

1. $n = 1$ : un seul domino debout, $a_1 = 1$. $n = 2$ : deux debout, ou deux couchés superposés, $a_2 = 2$. $n = 3$ : trois debout ; un debout puis deux couchés ; deux couchés puis un debout : $a_3 = 3$.

2.
   a. Il reste un rectangle $2 \times (n-1)$ : $a_{n-1}$ façons.

   b. Si la case du haut de la première colonne est couverte par un domino couché, celle du bas ne peut l'être que par un domino couché juste en dessous. Ces deux dominos couvrent les deux premières colonnes ; il reste un rectangle $2 \times (n-2)$ : $a_{n-2}$ façons.

   c. Les deux cas ne se recouvrent pas et épuisent toutes les possibilités : $\boxed{a_n = a_{n-1} + a_{n-2}}$.

3. $a_1, \dots, a_{10}$ : $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$. Donc $\boxed{a_{10} = 89}$.

4.
   a. Chaque domino debout occupe une colonne, chaque paire couchée en occupe deux : $v + 2h = 10$.

   b. $h = 2$ donne $v = 6$ : le pavage est une suite de $6 + 2 = 8$ blocs, dont on choisit les $2$ places des paires couchées : $\mathrm{C}_8^2 = 28$ pavages.

   c. De même, pour $h$ paires il y a $\mathrm{C}_{10-h}^{h}$ pavages :

   $$\displaystyle \mathrm{C}_{10}^0 + \mathrm{C}_9^1 + \mathrm{C}_8^2 + \mathrm{C}_7^3 + \mathrm{C}_6^4 + \mathrm{C}_5^5 = 1 + 9 + 28 + 35 + 15 + 1 = 89$$

   On retrouve $a_{10} = 89$.

:::intuition
Deux façons de compter le même ensemble donnent la même réponse : par la première colonne (relation de récurrence) ou par le nombre de paires couchées (combinaisons).
:::

:::remark[Les nombres de Fibonacci]
$1, 2, 3, 5, 8, 13, \dots$ : chaque terme est la somme des deux précédents. Ce sont les nombres de Fibonacci.
:::

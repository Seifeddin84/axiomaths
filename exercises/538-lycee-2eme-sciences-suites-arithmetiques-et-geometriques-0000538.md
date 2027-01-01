---
uid: "0000538"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Compléter une suite arithmétique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "termes-consecutifs", "raison"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "termes manquants à retrouver"
rung: 2
batch: "2027-01-01-suites-2sc-arithmetiques"
---

Dans chaque cas, les nombres écrits sont des termes consécutifs d'une suite arithmétique. Trouver la raison, puis remplacer chaque carré par le nombre qui convient.

1. $5 \;;\; 8 \;;\; 11 \;;\; \square \;;\; \square$

2. $20 \;;\; \square \;;\; 12 \;;\; \square$

3. $\square \;;\; 7 \;;\; \square \;;\; 15$

4. $1 \;;\; \square \;;\; \square \;;\; 10$

---

## Solution

:::property[Compter les pas]
Dans une suite arithmétique de raison $r$, on passe d'un terme au suivant en ajoutant $r$.

Si on fait $2$ pas, on ajoute $2r$. Si on fait $3$ pas, on ajoute $3r$.
:::

1. La raison est la différence de deux termes qui se suivent :

   $$\displaystyle r = 8 - 5 = 3$$

   Contrôle : $11 - 8 = 3$.

   Les termes suivants sont $11 + 3 = 14$ et $14 + 3 = 17$.

   $\boxed{5 \;;\; 8 \;;\; 11 \;;\; 14 \;;\; 17}$

2. De $20$ à $12$, on fait $2$ pas :

   $$\displaystyle 20 + 2r = 12$$

   $$\displaystyle 2r = 12 - 20 = -8$$

   $$\displaystyle r = \dfrac{-8}{2} = -4$$

   Les termes manquants sont $20 - 4 = 16$ et $12 - 4 = 8$.

   $\boxed{20 \;;\; 16 \;;\; 12 \;;\; 8}$

3. De $7$ à $15$, on fait $2$ pas :

   $$\displaystyle 7 + 2r = 15$$

   $$\displaystyle 2r = 15 - 7 = 8$$

   $$\displaystyle r = \dfrac{8}{2} = 4$$

   Le terme placé entre $7$ et $15$ est $7 + 4 = 11$.

   Le terme placé **avant** $7$ s'obtient en retirant la raison : $7 - 4 = 3$.

   $\boxed{3 \;;\; 7 \;;\; 11 \;;\; 15}$

4. De $1$ à $10$, on fait $3$ pas :

   $$\displaystyle 1 + 3r = 10$$

   $$\displaystyle 3r = 10 - 1 = 9$$

   $$\displaystyle r = \dfrac{9}{3} = 3$$

   Les termes manquants sont $1 + 3 = 4$ et $4 + 3 = 7$.

   $\boxed{1 \;;\; 4 \;;\; 7 \;;\; 10}$

:::intuition
Avancer, c'est ajouter $r$ ; reculer, c'est retirer $r$.
:::

:::trap
Il faut compter les **pas** et non les termes : $1 \;;\; \square \;;\; \square \;;\; 10$ contient $4$ termes mais seulement $3$ pas.
:::

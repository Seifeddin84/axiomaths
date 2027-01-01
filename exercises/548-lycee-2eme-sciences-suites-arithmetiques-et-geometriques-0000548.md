---
uid: "0000548"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Compléter une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "termes-consecutifs", "raison"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "termes manquants à retrouver"
rung: 2
batch: "2027-01-01-suites-2sc-geometriques"
---

Dans chaque cas, les nombres écrits sont des termes consécutifs d'une suite géométrique. Trouver la raison, puis remplacer chaque carré par le nombre qui convient.

1. $2 \;;\; 6 \;;\; 18 \;;\; \square \;;\; \square$

2. $80 \;;\; 40 \;;\; \square \;;\; \square \;;\; 5$

3. $1 \;;\; -4 \;;\; \square \;;\; \square$

4. $\square \;;\; 10 \;;\; \square \;;\; 250$, la raison étant positive.

---

## Solution

:::property[Trouver la raison avec deux termes consécutifs]
Dans une suite géométrique de termes non nuls, la raison est le quotient d'un terme par celui qui le **précède** :

$\boxed{q = \dfrac{U_{n+1}}{U_n}}$
:::

1. On divise le deuxième terme par le premier :

   $$\displaystyle q = \dfrac{6}{2} = 3$$

   Contrôle : $\dfrac{18}{6} = 3$.

   Les termes suivants sont $18 \times 3 = 54$ et $54 \times 3 = 162$.

   $\boxed{2 \;;\; 6 \;;\; 18 \;;\; 54 \;;\; 162}$

2. On divise le deuxième terme par le premier :

   $$\displaystyle q = \dfrac{40}{80} = \dfrac{1}{2}$$

   Les termes manquants sont $40 \times \dfrac{1}{2} = 20$ et $20 \times \dfrac{1}{2} = 10$.

   Contrôle : $10 \times \dfrac{1}{2} = 5$.

   $\boxed{80 \;;\; 40 \;;\; 20 \;;\; 10 \;;\; 5}$

3. On divise le deuxième terme par le premier :

   $$\displaystyle q = \dfrac{-4}{1} = -4$$

   Les termes manquants sont $-4 \times (-4) = 16$ et $16 \times (-4) = -64$.

   $\boxed{1 \;;\; -4 \;;\; 16 \;;\; -64}$

4. De $10$ à $250$, on fait $2$ pas : on multiplie deux fois par $q$.

   $$\displaystyle 10 \times q \times q = 250$$

   $$\displaystyle 10\,q^2 = 250$$

   $$\displaystyle q^2 = \dfrac{250}{10} = 25$$

   Donc $q = 5$ ou $q = -5$. La raison est positive : $q = 5$.

   Le terme placé entre $10$ et $250$ est $10 \times 5 = 50$.

   Le terme placé **avant** $10$ s'obtient en divisant par la raison : $\dfrac{10}{5} = 2$.

   $\boxed{2 \;;\; 10 \;;\; 50 \;;\; 250}$

:::intuition
Avancer, c'est multiplier par $q$ ; reculer, c'est diviser par $q$.
:::

:::trap
Entre $10$ et $250$, le terme du milieu n'est pas la moyenne $130$ : la moyenne sert pour les suites arithmétiques.
:::

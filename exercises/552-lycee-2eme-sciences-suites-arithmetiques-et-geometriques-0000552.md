---
uid: "0000552"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Avancer et reculer dans une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "raison"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "partir d'un terme quelconque"
rung: 2
batch: "2027-01-01-suites-2sc-geometriques"
---

$(U_n)$ est la suite géométrique définie sur $\mathbb{N}$, de raison $q = 3$ et telle que $U_2 = 45$.

1. Calculer $U_3$ et $U_4$.

2. Calculer $U_1$ et $U_0$.

3. Calculer $U_6$ directement à partir de $U_2$.

4. Exprimer $U_n$ en fonction de $n$, puis vérifier que la formule redonne $U_2 = 45$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p \times q^{\,n - p}}$

L'exposant $n - p$ est la différence des rangs.
:::

1. Pour avancer d'un rang, on multiplie par $3$ :

   $$\displaystyle U_3 = 3 \times U_2 = 3 \times 45 = 135$$

   $$\displaystyle U_4 = 3 \times U_3 = 3 \times 135 = 405$$

2. Pour reculer d'un rang, on divise par $3$ :

   $$\displaystyle U_1 = \dfrac{U_2}{3} = \dfrac{45}{3} = 15$$

   $$\displaystyle U_0 = \dfrac{U_1}{3} = \dfrac{15}{3} = 5$$

3. On applique le rappel avec $p = 2$ et $n = 6$ :

   $$\displaystyle U_6 = U_2 \times 3^{6 - 2} = 45 \times 3^4$$

   $$\displaystyle U_6 = 45 \times 81 = 3645$$

4. On connaît $U_0 = 5$ et $q = 3$ :

   $\boxed{U_n = 5 \times 3^n}$

   Vérification pour $n = 2$ : $5 \times 3^2 = 5 \times 9 = 45$.

:::intuition
N'importe quel terme connu peut servir de point de départ ; il suffit de compter les pas.
:::

:::trap
De $U_2$ à $U_6$, on multiplie $4$ fois par $3$, donc par $3^4 = 81$, et non par $3 \times 4 = 12$.
:::

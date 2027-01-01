---
uid: "0000575"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Remonter au premier terme d'une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "premier-terme", "terme-general", "puissances"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "un terme et la raison donnés, puis dépasser un seuil"
rung: 2
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

$(U_n)$ est la suite géométrique de raison $q = 2$ telle que $U_3 = 40$.

1. Calculer $U_0$.

2. Exprimer $U_n$ en fonction de $n$.

3. Calculer $U_6$ et $U_{10}$.

4. Déterminer le plus petit entier $n$ tel que $U_n > 1000$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p \times q^{\,n-p}}$
:::

1. On applique le rappel avec $n = 3$ et $p = 0$ :

   $$\displaystyle U_3 = U_0 \times 2^3$$

   $$\displaystyle 40 = 8\,U_0$$

   $$\displaystyle U_0 = \dfrac{40}{8}$$

   $\boxed{U_0 = 5}$

2. On connaît $U_0 = 5$ et $q = 2$ :

   $\boxed{U_n = 5 \times 2^n}$

3. On remplace $n$ par $6$, puis par $10$ :

   $$\displaystyle U_6 = 5 \times 64 = 320$$

   $$\displaystyle U_{10} = 5 \times 1024 = 5120$$

4. On calcule les termes qui suivent $U_6 = 320$ :

   $$\displaystyle U_7 = 2 \times 320 = 640$$

   $$\displaystyle U_8 = 2 \times 640 = 1280$$

   Les termes augmentent, $U_7 < 1000$ et $U_8 > 1000$.

   $\boxed{n = 8}$

:::intuition
Pour remonter de $3$ rangs, on divise par $q^3$.
:::

:::trap
Pour remonter de $3$ rangs, on ne divise pas par $3 \times 2 = 6$, mais par $2^3 = 8$.
:::

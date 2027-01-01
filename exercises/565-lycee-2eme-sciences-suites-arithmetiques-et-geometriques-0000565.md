---
uid: "0000565"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Remonter au premier terme"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "premier-terme", "terme-general", "signe"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "un terme et la raison donnés, puis le signe"
rung: 2
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

$(U_n)$ est la suite arithmétique de raison $r = 5$ telle que $U_3 = -2$.

1. Calculer $U_0$.

2. Exprimer $U_n$ en fonction de $n$.

3. Calculer $U_{10}$ et $U_{20}$.

4. Déterminer le plus petit entier $n$ tel que $U_n > 0$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p + (n - p)\,r}$
:::

1. On applique le rappel avec $n = 3$ et $p = 0$ :

   $$\displaystyle U_3 = U_0 + 3r$$

   $$\displaystyle -2 = U_0 + 15$$

   $$\displaystyle U_0 = -2 - 15$$

   $\boxed{U_0 = -17}$

2. On connaît $U_0 = -17$ et $r = 5$ :

   $\boxed{U_n = -17 + 5n}$

   Contrôle : $U_3 = -17 + 15 = -2$.

3. On remplace $n$ par $10$, puis par $20$ :

   $$\displaystyle U_{10} = -17 + 50 = 33$$

   $$\displaystyle U_{20} = -17 + 100 = 83$$

4. On résout l'inéquation $U_n > 0$ :

   $$\displaystyle -17 + 5n > 0$$

   $$\displaystyle 5n > 17$$

   $$\displaystyle n > \dfrac{17}{5}$$

   Or $\dfrac{17}{5} = 3{,}4$. Le plus petit entier strictement supérieur à $3{,}4$ est $4$.

   $\boxed{n = 4}$

   Contrôle : $U_3 = -2$ est négatif et $U_4 = 3$ est positif.

:::intuition
Dès que l'on connaît un terme et la raison, on peut remonter à $U_0$, puis tout calculer.
:::

:::trap
$n$ est un entier : on n'écrit pas $n = 3{,}4$, et on n'arrondit pas à $3$.
:::

---
uid: "0000542"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Partir d'un terme quelconque"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "raison"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "avancer et reculer à partir d'un terme connu"
rung: 2
batch: "2027-01-01-suites-2sc-arithmetiques"
---

$(U_n)$ est la suite arithmétique définie sur $\mathbb{N}$, de raison $r = 2$ et telle que $U_5 = 17$.

1. Calculer $U_6$ et $U_7$.

2. Calculer $U_4$ et $U_3$.

3. Calculer $U_{12}$ directement à partir de $U_5$.

4. Calculer $U_0$ directement à partir de $U_5$.

5. Exprimer $U_n$ en fonction de $n$, puis vérifier que la formule redonne $U_5 = 17$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p + (n - p)\,r}$

Le nombre $n - p$ est la différence des rangs.
:::

1. Pour avancer d'un rang, on ajoute $2$ :

   $$\displaystyle U_6 = U_5 + 2 = 17 + 2 = 19$$

   $$\displaystyle U_7 = U_6 + 2 = 19 + 2 = 21$$

2. Pour reculer d'un rang, on retire $2$ :

   $$\displaystyle U_4 = U_5 - 2 = 17 - 2 = 15$$

   $$\displaystyle U_3 = U_4 - 2 = 15 - 2 = 13$$

3. On applique le rappel avec $p = 5$ et $n = 12$ :

   $$\displaystyle U_{12} = U_5 + (12 - 5) \times 2$$

   $$\displaystyle U_{12} = 17 + 7 \times 2 = 17 + 14 = 31$$

4. On applique le rappel avec $p = 5$ et $n = 0$ :

   $$\displaystyle U_0 = U_5 + (0 - 5) \times 2$$

   $$\displaystyle U_0 = 17 - 10 = 7$$

5. On connaît maintenant $U_0 = 7$ et $r = 2$ :

   $$\displaystyle U_n = U_0 + n\,r$$

   $\boxed{U_n = 7 + 2n}$

   Vérification pour $n = 5$ : $7 + 2 \times 5 = 17$.

:::intuition
N'importe quel terme connu peut servir de point de départ, pas seulement $U_0$.
:::

:::trap
Pour calculer $U_0$ à partir de $U_5$, on recule : il faut **retirer** $5$ fois la raison.
:::

---
uid: "0000543"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Trouver la raison avec deux termes"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "raison", "terme-general"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "deux termes donnés"
rung: 2
batch: "2027-01-01-suites-2sc-arithmetiques"
---

1. $(U_n)$ est une suite arithmétique définie sur $\mathbb{N}$ telle que $U_0 = 2$ et $U_4 = 14$.

   a. Écrire $U_4$ en fonction de $U_0$ et de la raison $r$.

   b. En déduire $r$, puis exprimer $U_n$ en fonction de $n$.

2. $(V_n)$ est une suite arithmétique définie sur $\mathbb{N}$ telle que $V_3 = 11$ et $V_8 = 1$.

   a. Écrire $V_8$ en fonction de $V_3$ et de la raison $r'$.

   b. En déduire que $r' = -2$.

   c. Calculer $V_0$, puis exprimer $V_n$ en fonction de $n$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p + (n - p)\,r}$
:::

1.
   a. De $U_0$ à $U_4$, on ajoute $4$ fois la raison :

      $$\displaystyle U_4 = U_0 + 4r$$

   b. On remplace $U_4$ par $14$ et $U_0$ par $2$ :

      $$\displaystyle 14 = 2 + 4r$$

      $$\displaystyle 4r = 14 - 2 = 12$$

      $$\displaystyle r = \dfrac{12}{4} = 3$$

      Avec $U_0 = 2$ et $r = 3$ :

      $\boxed{U_n = 2 + 3n}$

      Contrôle : $U_4 = 2 + 3 \times 4 = 14$.

2.
   a. De $V_3$ à $V_8$, il y a $8 - 3 = 5$ pas :

      $$\displaystyle V_8 = V_3 + 5r'$$

   b. On remplace $V_8$ par $1$ et $V_3$ par $11$ :

      $$\displaystyle 1 = 11 + 5r'$$

      $$\displaystyle 5r' = 1 - 11 = -10$$

      $$\displaystyle r' = \dfrac{-10}{5} = -2$$

   c. De $V_3$ à $V_0$, on recule de $3$ pas :

      $$\displaystyle V_0 = V_3 - 3r' = 11 - 3 \times (-2) = 11 + 6 = 17$$

      Avec $V_0 = 17$ et $r' = -2$ :

      $\boxed{V_n = 17 - 2n}$

      Contrôle : $V_3 = 17 - 6 = 11$ et $V_8 = 17 - 16 = 1$.

:::intuition
Raison $=$ (différence des termes) divisée par (différence des rangs).
:::

:::trap
De $V_3$ à $V_8$, il y a $5$ pas et non $8$.
:::

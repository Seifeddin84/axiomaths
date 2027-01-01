---
uid: "0000553"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Trouver la raison d'une suite géométrique avec deux termes"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "raison", "terme-general"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "deux termes donnés, une ou deux raisons possibles"
rung: 2
batch: "2027-01-01-suites-2sc-geometriques"
---

1. $(U_n)$ est une suite géométrique définie sur $\mathbb{N}$ telle que $U_0 = 4$ et $U_3 = 108$.

   a. Montrer que $q^3 = 27$, où $q$ est la raison de la suite.

   b. En déduire $q$, puis exprimer $U_n$ en fonction de $n$.

2. $(V_n)$ est une suite géométrique définie sur $\mathbb{N}$ telle que $V_2 = 20$ et $V_4 = 5$.

   a. Montrer que $q'^2 = \dfrac{1}{4}$, où $q'$ est la raison de la suite.

   b. Quelles sont les deux valeurs possibles de $q'$ ?

   c. On suppose que tous les termes de la suite sont positifs. Calculer $V_3$ et $V_0$, puis exprimer $V_n$ en fonction de $n$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p \times q^{\,n - p}}$
:::

1.
   a. De $U_0$ à $U_3$, on multiplie $3$ fois par $q$ :

      $$\displaystyle U_3 = U_0 \times q^3$$

      On remplace $U_3$ par $108$ et $U_0$ par $4$ :

      $$\displaystyle 108 = 4 \times q^3$$

      $$\displaystyle q^3 = \dfrac{108}{4} = 27$$

   b. On sait que $27 = 3 \times 3 \times 3 = 3^3$.

      Donc $q = 3$, car $3$ est le seul réel dont le cube est $27$.

      Avec $U_0 = 4$ et $q = 3$ :

      $\boxed{U_n = 4 \times 3^n}$

      Contrôle : $U_3 = 4 \times 27 = 108$.

2.
   a. De $V_2$ à $V_4$, il y a $4 - 2 = 2$ pas :

      $$\displaystyle V_4 = V_2 \times q'^2$$

      On remplace $V_4$ par $5$ et $V_2$ par $20$ :

      $$\displaystyle 5 = 20 \times q'^2$$

      $$\displaystyle q'^2 = \dfrac{5}{20} = \dfrac{1}{4}$$

   b. Deux nombres ont pour carré $\dfrac{1}{4}$ :

      $\boxed{q' = \dfrac{1}{2} \quad \text{ou} \quad q' = -\dfrac{1}{2}}$

   c. Si $q'$ était égal à $-\dfrac{1}{2}$, on aurait $V_3 = 20 \times \left(-\dfrac{1}{2}\right) = -10$, un terme négatif.

      Comme tous les termes sont positifs, $q' = \dfrac{1}{2}$.

      $$\displaystyle V_3 = V_2 \times \dfrac{1}{2} = 20 \times \dfrac{1}{2} = 10$$

      Pour reculer, on divise par $\dfrac{1}{2}$, c'est-à-dire qu'on multiplie par $2$ :

      $$\displaystyle V_1 = 2 \times 20 = 40$$

      $$\displaystyle V_0 = 2 \times 40 = 80$$

      Avec $V_0 = 80$ et $q' = \dfrac{1}{2}$ :

      $\boxed{V_n = 80 \times \left(\dfrac{1}{2}\right)^n}$

      Contrôle : $V_4 = \dfrac{80}{16} = 5$.

:::intuition
On divise les deux termes connus : on obtient une puissance de la raison, dont l'exposant est la différence des rangs.
:::

:::trap
$q^2 = \dfrac{1}{4}$ a **deux** solutions opposées, alors que $q^3 = 27$ n'en a qu'une.
:::

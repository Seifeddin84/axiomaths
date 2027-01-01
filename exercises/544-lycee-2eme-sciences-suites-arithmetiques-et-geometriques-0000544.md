---
uid: "0000544"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Retrouver le rang d'un terme"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "rang", "equation"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "équation et inéquation d'inconnue n"
rung: 2
batch: "2027-01-01-suites-2sc-arithmetiques"
---

$(U_n)$ est la suite arithmétique de premier terme $U_0 = 5$ et de raison $r = 3$.

1. Exprimer $U_n$ en fonction de $n$.

2. Déterminer l'entier $n$ tel que $U_n = 65$.

3. Le nombre $100$ est-il un terme de la suite $(U_n)$ ?

4. Déterminer le plus petit entier $n$ tel que $U_n > 200$.

---

## Solution

:::property[Le rang est un entier naturel]
Un nombre $k$ est un terme de la suite $(U_n)$ lorsque l'équation $U_n = k$ a une solution $n$ qui est un **entier naturel**.
:::

1. On utilise $U_n = U_0 + n\,r$ :

   $\boxed{U_n = 5 + 3n}$

2. On résout l'équation $U_n = 65$ :

   $$\displaystyle 5 + 3n = 65$$

   $$\displaystyle 3n = 65 - 5 = 60$$

   $$\displaystyle n = \dfrac{60}{3} = 20$$

   $20$ est un entier naturel.

   $\boxed{U_{20} = 65}$

3. On résout l'équation $U_n = 100$ :

   $$\displaystyle 5 + 3n = 100$$

   $$\displaystyle 3n = 100 - 5 = 95$$

   $$\displaystyle n = \dfrac{95}{3}$$

   Or $3 \times 31 = 93$ et $3 \times 32 = 96$ : le nombre $\dfrac{95}{3}$ n'est pas un entier.

   Donc $100$ **n'est pas** un terme de la suite.

   Contrôle : $U_{31} = 98$ et $U_{32} = 101$. La suite saute par-dessus $100$.

4. On résout l'inéquation $U_n > 200$ :

   $$\displaystyle 5 + 3n > 200$$

   $$\displaystyle 3n > 195$$

   $$\displaystyle n > \dfrac{195}{3}$$

   $$\displaystyle n > 65$$

   Le plus petit entier strictement supérieur à $65$ est $66$.

   $\boxed{n = 66}$

   Contrôle : $U_{65} = 200$ et $U_{66} = 203$.

:::intuition
Chercher un rang, c'est résoudre une équation du premier degré, puis vérifier que la solution est un entier naturel.
:::

:::trap
À la question 4, $n = 65$ ne convient pas : $U_{65} = 200$ n'est pas strictement supérieur à $200$.
:::

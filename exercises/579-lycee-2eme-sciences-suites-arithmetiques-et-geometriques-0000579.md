---
uid: "0000579"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Mettre sous la forme d'une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "puissances", "raison"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "règles de calcul sur les puissances"
rung: 2
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

Les suites suivantes sont définies pour tout $n \in \mathbb{N}$. Écrire chaque terme général sous la forme $a \times q^n$, puis donner le premier terme et la raison.

1. $U_n = 3^{2n}$

2. $V_n = 2^{n+3}$

3. $W_n = \dfrac{6^n}{2^n}$

4. $S_n = 5 \times 2^{2n-1}$

5. $T_n = \dfrac{3^n}{4^{n+1}}$

---

## Solution

:::property[Règles sur les puissances]
Pour $a$ et $b$ non nuls et $m$, $n$ entiers :

$\boxed{a^{m+n} = a^m \times a^n}$

$\boxed{a^{mn} = (a^m)^n}$

$\boxed{\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n}$
:::

1. On utilise $a^{mn} = (a^m)^n$ :

   $$\displaystyle 3^{2n} = (3^2)^n$$

   $\boxed{U_n = 9^n}$

   Le premier terme est $U_0 = 1$ et la raison est $q = 9$.

2. On utilise $a^{m+n} = a^m \times a^n$ :

   $$\displaystyle 2^{n+3} = 2^n \times 2^3$$

   $\boxed{V_n = 8 \times 2^n}$

   Le premier terme est $V_0 = 8$ et la raison est $q = 2$.

3. On utilise la règle du quotient :

   $$\displaystyle \dfrac{6^n}{2^n} = \left(\dfrac{6}{2}\right)^n$$

   $\boxed{W_n = 3^n}$

   Le premier terme est $W_0 = 1$ et la raison est $q = 3$.

4. On sépare l'exposant :

   $$\displaystyle 2^{2n-1} = 2^{2n} \times 2^{-1} = 4^n \times \dfrac{1}{2}$$

   $\boxed{S_n = \dfrac{5}{2} \times 4^n}$

   Le premier terme est $S_0 = \dfrac{5}{2}$ et la raison est $q = 4$.

5. On écrit $4^{n+1} = 4 \times 4^n$ :

   $$\displaystyle \dfrac{3^n}{4^{n+1}} = \dfrac{1}{4} \times \dfrac{3^n}{4^n}$$

   $\boxed{T_n = \dfrac{1}{4} \times \left(\dfrac{3}{4}\right)^n}$

   Le premier terme est $T_0 = \dfrac{1}{4}$ et la raison est $q = \dfrac{3}{4}$.

:::intuition
La raison est le nombre élevé **exactement** à la puissance $n$.
:::

:::trap
$3^{2n}$ n'a pas pour raison $3$ : quand $n$ augmente de $1$, l'exposant augmente de $2$.
:::

---
uid: "0000581"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Une relation entre les termes d'une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-geometrique", "raison", "premier-terme", "equation", "second-degre"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "équation sur la raison, parfois du second degré"
rung: 3
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

Dans cet exercice, toutes les suites sont géométriques et leurs termes ne sont pas nuls.

1. $(U_n)$ a pour raison $3$ et vérifie $U_0 + U_1 = 24$. Calculer $U_0$, puis $U_3$.

2. $(V_n)$ vérifie $V_0 = 3$ et $V_5 = 8V_2$. Calculer sa raison, puis $V_5$.

3. $(W_n)$ a pour premier terme $W_0 = 4$ et vérifie $W_1 + W_2 = 24$.

   a. Montrer que la raison $q$ vérifie $q^2 + q - 6 = 0$.

   b. Résoudre cette équation, puis écrire les trois premiers termes dans chaque cas.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p \times q^{\,n-p}}$
:::

1. On écrit $U_1 = 3U_0$ :

   $$\displaystyle U_0 + 3U_0 = 24$$

   $$\displaystyle 4U_0 = 24$$

   $\boxed{U_0 = 6}$

   $$\displaystyle U_3 = 6 \times 3^3 = 6 \times 27 = 162$$

2. De $V_2$ à $V_5$, il y a $3$ pas :

   $$\displaystyle V_5 = V_2 \times q^3$$

   On remplace $V_5$ par $8V_2$ :

   $$\displaystyle 8V_2 = V_2 \times q^3$$

   $V_2$ n'est pas nul, on peut diviser par $V_2$ :

   $$\displaystyle q^3 = 8 = 2^3$$

   $\boxed{q = 2}$

   $$\displaystyle V_5 = 3 \times 2^5 = 3 \times 32 = 96$$

3.
   a. On écrit $W_1 = 4q$ et $W_2 = 4q^2$ :

      $$\displaystyle 4q + 4q^2 = 24$$

      On divise par $4$ :

      $$\displaystyle q + q^2 = 6$$

      $\boxed{q^2 + q - 6 = 0}$

   b. On calcule le discriminant :

      $$\displaystyle \Delta = 1^2 - 4 \times 1 \times (-6) = 1 + 24 = 25 = 5^2$$

      Les deux solutions sont :

      $$\displaystyle q_1 = \dfrac{-1 - 5}{2} = -3$$

      $$\displaystyle q_2 = \dfrac{-1 + 5}{2} = 2$$

      Si $q = 2$, les premiers termes sont $4 \;;\; 8 \;;\; 16$, et $8 + 16 = 24$.

      Si $q = -3$, les premiers termes sont $4 \;;\; -12 \;;\; 36$, et $-12 + 36 = 24$.

:::intuition
On exprime tous les termes avec $U_0$ et $q$ : la relation devient une équation.
:::

:::trap
Une équation du second degré peut donner **deux** suites différentes : il faut garder les deux, sauf si l'énoncé impose un signe.
:::

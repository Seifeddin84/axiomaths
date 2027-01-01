---
uid: "0000577"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Une raison fractionnaire"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "raison", "terme-general", "fractions"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "deux termes donnés, calcul fractionnaire"
rung: 2
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

$(U_n)$ est une suite géométrique à termes strictement positifs telle que $U_1 = 6$ et $U_3 = \dfrac{8}{3}$.

1. Montrer que $q^2 = \dfrac{4}{9}$, puis en déduire la raison $q$.

2. Calculer $U_0$ et $U_2$.

3. Exprimer $U_n$ en fonction de $n$, puis calculer $U_5$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p \times q^{\,n-p}}$
:::

1. De $U_1$ à $U_3$, il y a $2$ pas :

   $$\displaystyle U_3 = U_1 \times q^2$$

   $$\displaystyle \dfrac{8}{3} = 6 \times q^2$$

   On divise par $6$ :

   $$\displaystyle q^2 = \dfrac{8}{3} \times \dfrac{1}{6} = \dfrac{8}{18} = \dfrac{4}{9}$$

   Donc $q = \dfrac{2}{3}$ ou $q = -\dfrac{2}{3}$.

   Les termes sont tous positifs, donc la raison est positive :

   $\boxed{q = \dfrac{2}{3}}$

2. Pour reculer d'un rang, on divise par $\dfrac{2}{3}$, c'est-à-dire qu'on multiplie par $\dfrac{3}{2}$ :

   $$\displaystyle U_0 = 6 \times \dfrac{3}{2} = 9$$

   Pour avancer d'un rang, on multiplie par $\dfrac{2}{3}$ :

   $$\displaystyle U_2 = 6 \times \dfrac{2}{3} = 4$$

3. On connaît $U_0 = 9$ et $q = \dfrac{2}{3}$ :

   $\boxed{U_n = 9 \times \left(\dfrac{2}{3}\right)^n}$

   $$\displaystyle U_5 = 9 \times \dfrac{2^5}{3^5} = 9 \times \dfrac{32}{243} = \dfrac{32}{27}$$

:::intuition
$U_2 = 4$ est entre $U_1 = 6$ et $U_3 = \dfrac{8}{3}$, et $U_2^2 = 16 = U_1 \times U_3$ : c'est un bon contrôle.
:::

:::trap
Diviser par $\dfrac{2}{3}$ **augmente** le nombre : quand $0 < q < 1$, les termes précédents sont plus grands.
:::

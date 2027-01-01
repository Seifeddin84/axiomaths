---
uid: "0000576"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Deux termes et une raison négative"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "raison", "terme-general", "signe"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "deux termes de signes contraires"
rung: 2
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

$(U_n)$ est une suite géométrique telle que $U_2 = 18$ et $U_5 = -486$.

1. Montrer que $q^3 = -27$, puis en déduire la raison $q$.

2. Calculer $U_0$, puis exprimer $U_n$ en fonction de $n$.

3. Calculer $U_3$ et $U_4$. Retrouver ainsi $U_5$.

4. Sans calculer sa valeur, donner le signe de $U_{20}$, puis celui de $U_{21}$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p \times q^{\,n-p}}$
:::

1. De $U_2$ à $U_5$, il y a $3$ pas :

   $$\displaystyle U_5 = U_2 \times q^3$$

   $$\displaystyle -486 = 18 \times q^3$$

   $$\displaystyle q^3 = \dfrac{-486}{18} = -27$$

   Or $(-3)^3 = -27$, et $-3$ est le seul réel dont le cube est $-27$.

   $\boxed{q = -3}$

2. De $U_0$ à $U_2$, il y a $2$ pas :

   $$\displaystyle U_2 = U_0 \times (-3)^2 = 9\,U_0$$

   $$\displaystyle U_0 = \dfrac{18}{9} = 2$$

   $\boxed{U_n = 2 \times (-3)^n}$

3. On multiplie par $-3$ à chaque pas :

   $$\displaystyle U_3 = 18 \times (-3) = -54$$

   $$\displaystyle U_4 = -54 \times (-3) = 162$$

   $$\displaystyle U_5 = 162 \times (-3) = -486$$

   On retrouve bien la valeur donnée.

4. $20$ est pair, donc $(-3)^{20}$ est positif : $U_{20} > 0$.

   $21$ est impair, donc $(-3)^{21}$ est négatif : $U_{21} < 0$.

:::intuition
Un exposant impair garde le signe de la raison ; un exposant pair l'efface.
:::

:::trap
$(-3)^2 = 9$, alors que $-3^2 = -9$ : les parenthèses changent tout.
:::

---
uid: "0000574"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Trois rangs plus loin"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "calcul-de-termes", "puissances"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "calculer U3, U6, U9 et observer le facteur"
rung: 1
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

1. $(U_n)$ est la suite géométrique de premier terme $U_0 = 2$ et de raison $q = 3$.

   a. Exprimer $U_n$ en fonction de $n$.

   b. Calculer $U_3$ et $U_6$.

   c. Calculer $\dfrac{U_6}{U_3}$. Quel est le lien avec la raison ? En déduire $U_9$ à partir de $U_6$.

2. $(V_n)$ est la suite géométrique de premier terme $V_0 = 1000$ et de raison $q' = \dfrac{1}{10}$.

   a. Exprimer $V_n$ en fonction de $n$.

   b. Calculer $V_3$ et $V_6$, puis vérifier que $\dfrac{V_6}{V_3} = q'^3$.

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

1.
   a. On remplace $U_0$ par $2$ et $q$ par $3$ :

      $\boxed{U_n = 2 \times 3^n}$

   b. On remplace $n$ par $3$, puis par $6$ :

      $$\displaystyle U_3 = 2 \times 27 = 54$$

      $$\displaystyle U_6 = 2 \times 729 = 1458$$

   c. On calcule :

      $$\displaystyle \dfrac{U_6}{U_3} = \dfrac{1458}{54} = 27 = 3^3$$

      De $U_3$ à $U_6$, on multiplie $3$ fois par la raison, donc par $q^3 = 27$.

      De $U_6$ à $U_9$, on multiplie encore par $27$ :

      $\boxed{U_9 = 1458 \times 27 = 39366}$

2.
   a. On remplace $V_0$ par $1000$ et $q'$ par $\dfrac{1}{10}$ :

      $\boxed{V_n = 1000 \times \left(\dfrac{1}{10}\right)^n}$

   b. On remplace $n$ par $3$, puis par $6$ :

      $$\displaystyle V_3 = \dfrac{1000}{1000} = 1$$

      $$\displaystyle V_6 = \dfrac{1000}{1000000} = \dfrac{1}{1000} = 0{,}001$$

      On calcule le quotient :

      $$\displaystyle \dfrac{V_6}{V_3} = \dfrac{1}{1000}$$

      D'autre part :

      $$\displaystyle q'^3 = \left(\dfrac{1}{10}\right)^3 = \dfrac{1}{1000}$$

      Les deux résultats sont égaux.

:::intuition
Trois pas de facteur $q$ font un grand pas de facteur $q^3$.
:::

:::trap
$U_6$ n'est pas le double de $U_3$ : on multiplie par $q^3 = 27$, pas par $2$.
:::

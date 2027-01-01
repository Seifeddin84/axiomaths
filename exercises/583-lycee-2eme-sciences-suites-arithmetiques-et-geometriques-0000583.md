---
uid: "0000583"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Termes de rangs symétriques"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "raison", "symetrie"]
provenance: "own"
idea: "termes-symetriques"
dressing: "somme de termes équidistants"
rung: 3
batch: "2027-01-01-suites-2sc-variantes-difficiles"
---

$(U_n)$ est une suite arithmétique de raison $r$.

1. Soit $p$, $q$, $k$ et $m$ quatre entiers naturels tels que $p + q = k + m$. Montrer que $U_p + U_q = U_k + U_m$.

2. On suppose désormais que $U_3 + U_7 = 34$ et $U_2 + U_{10} = 38$.

   a. Montrer que $U_5 = 17$ et $U_6 = 19$.

   b. En déduire la raison $r$, puis $U_0$.

3. Calculer $U_1 + U_4 + U_{16} + U_{19}$ en n'utilisant qu'un seul terme de la suite.

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

1. On exprime chaque somme avec $U_0$ et $r$ :

   $$\displaystyle U_p + U_q = (U_0 + pr) + (U_0 + qr) = 2U_0 + (p + q)r$$

   $$\displaystyle U_k + U_m = (U_0 + kr) + (U_0 + mr) = 2U_0 + (k + m)r$$

   Or $p + q = k + m$. Donc les deux sommes sont égales :

   $\boxed{U_p + U_q = U_k + U_m}$

2.
   a. On a $3 + 7 = 10 = 5 + 5$. D'après la question 1 :

      $$\displaystyle U_3 + U_7 = U_5 + U_5 = 2U_5$$

      $$\displaystyle 2U_5 = 34$$

      $\boxed{U_5 = 17}$

      De même, $2 + 10 = 12 = 6 + 6$ :

      $$\displaystyle 2U_6 = U_2 + U_{10} = 38$$

      $\boxed{U_6 = 19}$

   b. $U_5$ et $U_6$ sont consécutifs :

      $$\displaystyle r = U_6 - U_5 = 19 - 17$$

      $\boxed{r = 2}$

      $$\displaystyle U_0 = U_5 - 5r = 17 - 10$$

      $\boxed{U_0 = 7}$

      Contrôle : $U_3 + U_7 = 13 + 21 = 34$.

3. On a $1 + 19 = 20$ et $4 + 16 = 20$. Or $20 = 10 + 10$. Donc :

   $$\displaystyle U_1 + U_{19} = 2U_{10}$$

   $$\displaystyle U_4 + U_{16} = 2U_{10}$$

   On additionne :

   $$\displaystyle U_1 + U_4 + U_{16} + U_{19} = 4U_{10}$$

   $$\displaystyle U_{10} = 7 + 10 \times 2 = 27$$

   $\boxed{U_1 + U_4 + U_{16} + U_{19} = 4 \times 27 = 108}$

:::intuition
Deux termes placés symétriquement autour d'un troisième ont pour moyenne ce troisième terme.
:::

:::trap
On ajoute les **rangs** pour comparer, jamais pour calculer : $U_3 + U_7$ n'est pas $U_{10}$.
:::

La même idée avec des produits : [exercice n°586](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000586).

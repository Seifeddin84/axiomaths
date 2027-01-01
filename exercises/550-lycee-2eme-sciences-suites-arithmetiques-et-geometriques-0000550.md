---
uid: "0000550"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Écrire le terme général d'une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "premier-terme", "puissances"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "application directe de la formule"
rung: 1
batch: "2027-01-01-suites-2sc-geometriques"
---

Dans chaque cas, la suite est géométrique, de terme de rang $0$ et de raison $q$ donnés. Exprimer le terme général en fonction de $n$, puis calculer les termes demandés.

1. $U_0 = 7$ et $q = 2$ ; calculer $U_5$.

2. $V_0 = 81$ et $q = \dfrac{1}{3}$ ; calculer $V_4$ et $V_6$.

3. $W_0 = 5$ et $q = -1$ ; calculer $W_{10}$ et $W_{11}$.

4. $T_0 = -4$ et $q = 10$ ; calculer $T_3$.

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de premier terme $U_0$ et de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

1. On remplace $U_0$ par $7$ et $q$ par $2$ :

   $\boxed{U_n = 7 \times 2^n}$

   Pour $n = 5$, on calcule d'abord la puissance : $2^5 = 32$.

   $$\displaystyle U_5 = 7 \times 32 = 224$$

2. On remplace $V_0$ par $81$ et $q$ par $\dfrac{1}{3}$ :

   $\boxed{V_n = 81 \times \left(\dfrac{1}{3}\right)^n}$

   Pour $n = 4$ :

   $$\displaystyle V_4 = 81 \times \dfrac{1}{3^4} = \dfrac{81}{81} = 1$$

   Pour $n = 6$ :

   $$\displaystyle V_6 = 81 \times \dfrac{1}{3^6} = \dfrac{81}{729} = \dfrac{1}{9}$$

3. On remplace $W_0$ par $5$ et $q$ par $-1$ :

   $\boxed{W_n = 5 \times (-1)^n}$

   $10$ est pair, donc $(-1)^{10} = 1$ :

   $$\displaystyle W_{10} = 5 \times 1 = 5$$

   $11$ est impair, donc $(-1)^{11} = -1$ :

   $$\displaystyle W_{11} = 5 \times (-1) = -5$$

4. On remplace $T_0$ par $-4$ et $q$ par $10$ :

   $\boxed{T_n = -4 \times 10^n}$

   Pour $n = 3$ :

   $$\displaystyle T_3 = -4 \times 10^3 = -4 \times 1000 = -4000$$

:::intuition
L'exposant compte le nombre de multiplications par la raison depuis $U_0$.
:::

:::trap
Quand la raison est négative, les parenthèses sont obligatoires : $(-1)^{10} = 1$, alors que $-1^{10} = -1$.
:::

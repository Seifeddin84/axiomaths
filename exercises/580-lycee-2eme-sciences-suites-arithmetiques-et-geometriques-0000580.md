---
uid: "0000580"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Combien de termes dans la liste géométrique ?"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "rang", "nombre-de-termes", "puissances"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "compter les termes d'une liste"
rung: 2
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

Chaque liste est formée de termes consécutifs d'une suite géométrique. On note $U_0$ le premier nombre de la liste. Dans chaque cas, donner la raison, exprimer $U_n$ en fonction de $n$, puis trouver combien la liste contient de nombres.

1. $3 \;;\; 6 \;;\; 12 \;;\; \dots \;;\; 768$

2. $243 \;;\; 81 \;;\; 27 \;;\; \dots \;;\; \dfrac{1}{9}$

3. $5 \;;\; -10 \;;\; 20 \;;\; \dots \;;\; -640$

---

## Solution

:::property[Compter des termes]
Si le premier terme est $U_0$ et le dernier $U_n$, la liste contient $\boxed{n + 1}$ termes, car les rangs vont de $0$ à $n$.
:::

1. La raison est $q = \dfrac{6}{3} = 2$.

   $\boxed{U_n = 3 \times 2^n}$

   On résout $U_n = 768$ :

   $$\displaystyle 2^n = \dfrac{768}{3} = 256$$

   Or $256 = 2^8$, donc $n = 8$.

   La liste contient $8 + 1 = 9$ nombres.

2. La raison est $q = \dfrac{81}{243} = \dfrac{1}{3}$.

   $\boxed{U_n = 243 \times \left(\dfrac{1}{3}\right)^n}$

   On écrit $243 = 3^5$ :

   $$\displaystyle U_n = \dfrac{3^5}{3^n}$$

   On résout $U_n = \dfrac{1}{9}$ :

   $$\displaystyle \dfrac{3^5}{3^n} = \dfrac{1}{3^2}$$

   On fait le produit en croix :

   $$\displaystyle 3^n = 3^5 \times 3^2 = 3^7$$

   Donc $n = 7$. La liste contient $7 + 1 = 8$ nombres.

   Contrôle : $243 \;;\; 81 \;;\; 27 \;;\; 9 \;;\; 3 \;;\; 1 \;;\; \dfrac{1}{3} \;;\; \dfrac{1}{9}$.

3. La raison est $q = \dfrac{-10}{5} = -2$.

   $\boxed{U_n = 5 \times (-2)^n}$

   On résout $U_n = -640$ :

   $$\displaystyle (-2)^n = \dfrac{-640}{5} = -128$$

   Or $2^7 = 128$ et $7$ est impair, donc $(-2)^7 = -128$ et $n = 7$.

   La liste contient $7 + 1 = 8$ nombres.

:::intuition
On ramène la question à une puissance à reconnaître, puis on ajoute $1$ au rang du dernier terme.
:::

:::trap
Dans la troisième liste, le dernier terme est négatif : le rang doit être impair.
:::

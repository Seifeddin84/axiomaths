---
uid: "0000554"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Retrouver le rang d'un terme dans une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "rang", "puissances"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "reconnaître une puissance"
rung: 2
batch: "2027-01-01-suites-2sc-geometriques"
---

On donne les puissances de $3$ suivantes :

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $3^n$ | $3$ | $9$ | $27$ | $81$ | $243$ | $729$ |

$(U_n)$ est la suite géométrique de premier terme $U_0 = 2$ et de raison $q = 3$.

1. Exprimer $U_n$ en fonction de $n$.

2. Déterminer l'entier $n$ tel que $U_n = 162$.

3. Déterminer l'entier $n$ tel que $U_n = 1458$.

4. Le nombre $500$ est-il un terme de la suite $(U_n)$ ?

5. $(V_n)$ est la suite géométrique de premier terme $V_0 = 64$ et de raison $\dfrac{1}{2}$. Déterminer l'entier $n$ tel que $V_n = 1$.

---

## Solution

:::property[Égalité de deux puissances]
Si $a$ est un réel strictement positif et différent de $1$, et si $n$ et $p$ sont deux entiers naturels :

$\boxed{a^n = a^p \quad \text{équivaut à} \quad n = p}$
:::

1. On utilise $U_n = U_0 \times q^n$ :

   $\boxed{U_n = 2 \times 3^n}$

2. On résout $U_n = 162$ :

   $$\displaystyle 2 \times 3^n = 162$$

   $$\displaystyle 3^n = \dfrac{162}{2} = 81$$

   Dans le tableau, $81 = 3^4$. Donc $3^n = 3^4$.

   $\boxed{n = 4}$

3. On résout $U_n = 1458$ :

   $$\displaystyle 2 \times 3^n = 1458$$

   $$\displaystyle 3^n = \dfrac{1458}{2} = 729$$

   Dans le tableau, $729 = 3^6$. Donc $3^n = 3^6$.

   $\boxed{n = 6}$

4. On résout $U_n = 500$ :

   $$\displaystyle 2 \times 3^n = 500$$

   $$\displaystyle 3^n = 250$$

   Or $3^5 = 243$ et $3^6 = 729$. Comme les puissances de $3$ augmentent avec $n$, aucune n'est égale à $250$.

   Donc $500$ **n'est pas** un terme de la suite.

5. Le terme général est $V_n = 64 \times \left(\dfrac{1}{2}\right)^n = \dfrac{64}{2^n}$.

   On résout $V_n = 1$ :

   $$\displaystyle \dfrac{64}{2^n} = 1$$

   $$\displaystyle 2^n = 64$$

   Or $64 = 2 \times 2 \times 2 \times 2 \times 2 \times 2 = 2^6$. Donc $2^n = 2^6$.

   $\boxed{n = 6}$

:::intuition
On isole la puissance, puis on écrit l'autre membre comme une puissance du **même** nombre.
:::

:::trap
On divise d'abord par $2$ : $162$ n'est pas une puissance de $3$, c'est $2 \times 3^4$.
:::

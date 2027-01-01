---
uid: "0000540"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Écrire le terme général à partir du premier terme et de la raison"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "premier-terme"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "application directe de la formule"
rung: 1
batch: "2027-01-01-suites-2sc-arithmetiques"
---

Dans chaque cas, la suite est arithmétique, de terme de rang $0$ et de raison $r$ donnés. Exprimer le terme général en fonction de $n$, puis calculer le terme de rang $10$.

1. $U_0 = 2$ et $r = 5$

2. $V_0 = 20$ et $r = -3$

3. $W_0 = -1$ et $r = \dfrac{1}{2}$

4. $T_0 = \sqrt{2}$ et $r = \sqrt{2}$

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de premier terme $U_0$ et de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

1. On remplace $U_0$ par $2$ et $r$ par $5$ :

   $$\displaystyle U_n = 2 + n \times 5$$

   $\boxed{U_n = 2 + 5n}$

   Pour $n = 10$ :

   $$\displaystyle U_{10} = 2 + 5 \times 10 = 2 + 50 = 52$$

2. On remplace $V_0$ par $20$ et $r$ par $-3$ :

   $$\displaystyle V_n = 20 + n \times (-3)$$

   $\boxed{V_n = 20 - 3n}$

   Pour $n = 10$ :

   $$\displaystyle V_{10} = 20 - 3 \times 10 = 20 - 30 = -10$$

3. On remplace $W_0$ par $-1$ et $r$ par $\dfrac{1}{2}$ :

   $$\displaystyle W_n = -1 + n \times \dfrac{1}{2}$$

   $\boxed{W_n = -1 + \dfrac{n}{2}}$

   Pour $n = 10$ :

   $$\displaystyle W_{10} = -1 + \dfrac{10}{2} = -1 + 5 = 4$$

4. On remplace $T_0$ et $r$ par $\sqrt{2}$ :

   $$\displaystyle T_n = \sqrt{2} + n\sqrt{2}$$

   On met $\sqrt{2}$ en facteur :

   $\boxed{T_n = (n + 1)\sqrt{2}}$

   Pour $n = 10$ :

   $$\displaystyle T_{10} = (10 + 1)\sqrt{2} = 11\sqrt{2}$$

:::intuition
Le terme général donne n'importe quel terme d'un seul coup, sans calculer les précédents.
:::

:::trap
$20 - 3n$ n'est pas égal à $17n$ : la multiplication $3 \times n$ passe avant la soustraction.
:::

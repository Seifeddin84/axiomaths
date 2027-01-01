---
uid: "0000547"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Calculer les termes en multipliant par la raison"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "termes-consecutifs", "raison"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "multiplier par la raison, pas à pas"
rung: 1
batch: "2027-01-01-suites-2sc-geometriques"
---

1. $(U_n)$ est la suite géométrique de premier terme $U_0 = 3$ et de raison $q = 2$. Calculer $U_1$, $U_2$, $U_3$ et $U_4$.

2. $(V_n)$ est définie par $V_0 = 48$ et $V_{n+1} = \dfrac{V_n}{2}$ pour tout $n \in \mathbb{N}$. Donner sa raison, puis calculer $V_1$, $V_2$, $V_3$ et $V_4$.

3. $(W_n)$ est définie par $W_0 = 2$ et $W_{n+1} = -3W_n$ pour tout $n \in \mathbb{N}$. Calculer $W_1$, $W_2$, $W_3$ et $W_4$. Que remarque-t-on sur les signes ?

4. On revient à la suite $(U_n)$. Combien de fois multiplie-t-on par la raison pour passer de $U_0$ à $U_4$ ? Et pour passer de $U_0$ à $U_{10}$ ? En déduire $U_{10}$, sachant que $2^{10} = 1024$.

---

## Solution

:::property[Suite géométrique]
Une suite $(U_n)$ est géométrique de raison $q$ lorsque, pour tout $n \in \mathbb{N}$ :

$\boxed{U_{n+1} = q \times U_n}$

Pour obtenir le terme suivant, on **multiplie** toujours par le même nombre $q$.
:::

1. On part de $U_0 = 3$ et on multiplie par $2$ à chaque étape.

   $$\displaystyle U_1 = 2 \times 3 = 6$$

   $$\displaystyle U_2 = 2 \times 6 = 12$$

   $$\displaystyle U_3 = 2 \times 12 = 24$$

   $$\displaystyle U_4 = 2 \times 24 = 48$$

2. Diviser par $2$, c'est multiplier par $\dfrac{1}{2}$ :

   $$\displaystyle V_{n+1} = \dfrac{1}{2} \times V_n$$

   La raison est donc $q = \dfrac{1}{2}$.

   $$\displaystyle V_1 = \dfrac{48}{2} = 24$$

   $$\displaystyle V_2 = \dfrac{24}{2} = 12$$

   $$\displaystyle V_3 = \dfrac{12}{2} = 6$$

   $$\displaystyle V_4 = \dfrac{6}{2} = 3$$

3. On multiplie par $-3$ à chaque étape.

   $$\displaystyle W_1 = -3 \times 2 = -6$$

   $$\displaystyle W_2 = -3 \times (-6) = 18$$

   $$\displaystyle W_3 = -3 \times 18 = -54$$

   $$\displaystyle W_4 = -3 \times (-54) = 162$$

   Les signes **alternent** : positif, négatif, positif, négatif, positif. C'est normal, car la raison $-3$ est négative.

4. De $U_0$ à $U_4$, on multiplie $4$ fois par $2$.

   De $U_0$ à $U_{10}$, on multiplie $10$ fois par $2$, c'est-à-dire par $2^{10}$.

   $$\displaystyle U_{10} = 3 \times 2^{10} = 3 \times 1024$$

   $\boxed{U_{10} = 3072}$

:::intuition
Multiplier $n$ fois par $q$, c'est multiplier par $q^n$ : c'est toute l'idée de la formule $U_n = U_0 \times q^n$.
:::

:::trap
Multiplier $10$ fois par $2$, ce n'est pas multiplier par $20$, mais par $2^{10} = 1024$.
:::

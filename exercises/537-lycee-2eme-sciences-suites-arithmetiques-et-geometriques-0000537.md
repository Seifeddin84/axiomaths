---
uid: "0000537"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Calculer les termes de proche en proche"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "termes-consecutifs", "raison"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "ajouter la raison, pas à pas"
rung: 1
batch: "2027-01-01-suites-2sc-arithmetiques"
---

1. $(U_n)$ est la suite arithmétique de premier terme $U_0 = 3$ et de raison $r = 4$. Calculer $U_1$, $U_2$, $U_3$ et $U_4$.

2. $(V_n)$ est définie par $V_0 = 10$ et $V_{n+1} = V_n - 3$ pour tout $n \in \mathbb{N}$. Donner sa raison, puis calculer $V_1$, $V_2$, $V_3$ et $V_4$.

3. $(W_n)$ est définie par $W_0 = 1$ et $W_{n+1} = W_n + \dfrac{1}{2}$ pour tout $n \in \mathbb{N}$. Calculer $W_1$, $W_2$, $W_3$ et $W_4$.

4. On revient à la suite $(U_n)$. Combien de fois ajoute-t-on la raison pour passer de $U_0$ à $U_4$ ? Et pour passer de $U_0$ à $U_{10}$ ? En déduire $U_{10}$ sans calculer les termes intermédiaires.

---

## Solution

:::property[Suite arithmétique]
Une suite $(U_n)$ est arithmétique de raison $r$ lorsque, pour tout $n \in \mathbb{N}$ :

$\boxed{U_{n+1} = U_n + r}$

Pour obtenir le terme suivant, on **ajoute** toujours le même nombre $r$.
:::

1. On part de $U_0 = 3$ et on ajoute $4$ à chaque étape.

   $$\displaystyle U_1 = U_0 + 4 = 3 + 4 = 7$$

   $$\displaystyle U_2 = U_1 + 4 = 7 + 4 = 11$$

   $$\displaystyle U_3 = U_2 + 4 = 11 + 4 = 15$$

   $$\displaystyle U_4 = U_3 + 4 = 15 + 4 = 19$$

2. L'égalité $V_{n+1} = V_n - 3$ s'écrit $V_{n+1} = V_n + (-3)$.

   La raison est donc $r = -3$.

   $$\displaystyle V_1 = 10 - 3 = 7$$

   $$\displaystyle V_2 = 7 - 3 = 4$$

   $$\displaystyle V_3 = 4 - 3 = 1$$

   $$\displaystyle V_4 = 1 - 3 = -2$$

3. On ajoute $\dfrac{1}{2}$ à chaque étape.

   $$\displaystyle W_1 = 1 + \dfrac{1}{2} = \dfrac{3}{2}$$

   $$\displaystyle W_2 = \dfrac{3}{2} + \dfrac{1}{2} = \dfrac{4}{2} = 2$$

   $$\displaystyle W_3 = 2 + \dfrac{1}{2} = \dfrac{5}{2}$$

   $$\displaystyle W_4 = \dfrac{5}{2} + \dfrac{1}{2} = \dfrac{6}{2} = 3$$

4. De $U_0$ à $U_4$, on ajoute la raison $4$ fois.

   De $U_0$ à $U_{10}$, on l'ajoute $10$ fois.

   $$\displaystyle U_{10} = U_0 + 10 \times 4 = 3 + 40$$

   $\boxed{U_{10} = 43}$

:::intuition
Pour aller de $U_0$ à $U_n$, on fait $n$ pas de longueur $r$ : c'est toute l'idée de la formule $U_n = U_0 + n\,r$.
:::

:::trap
$V_{n+1} = V_n - 3$ a pour raison $-3$, et non $3$.
:::

---
uid: "0000568"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Reconnaître une relation de récurrence déguisée"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "raison", "relation-de-recurrence", "terme-general"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "isoler le terme suivant pour lire la raison"
rung: 2
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

Les relations suivantes sont vraies pour tout $n \in \mathbb{N}$. Dans chaque cas, montrer que la suite est arithmétique, préciser sa raison, exprimer son terme général, puis calculer le terme de rang $10$.

1. $U_0 = 1$ et $2U_{n+1} = 2U_n + 3$

2. $V_0 = 30$ et $V_{n+1} + 4 = V_n$

3. $W_0 = -20$ et $W_n - W_{n+1} = -5$

4. $T_0 = -2\sqrt{3}$ et $T_{n+1} - \sqrt{3} = T_n$

---

## Solution

:::property[Lire la raison]
On transforme l'égalité pour écrire le terme suivant **seul** dans un membre :

$\boxed{U_{n+1} = U_n + r}$

La raison est le nombre ajouté à $U_n$. Ensuite, $U_n = U_0 + n\,r$.
:::

1. On divise les deux membres par $2$ :

   $$\displaystyle U_{n+1} = U_n + \dfrac{3}{2}$$

   La raison est $r = \dfrac{3}{2}$.

   $\boxed{U_n = 1 + \dfrac{3n}{2}}$

   $$\displaystyle U_{10} = 1 + \dfrac{30}{2} = 1 + 15 = 16$$

2. On retire $4$ aux deux membres :

   $$\displaystyle V_{n+1} = V_n - 4$$

   La raison est $r = -4$.

   $\boxed{V_n = 30 - 4n}$

   $$\displaystyle V_{10} = 30 - 40 = -10$$

3. On isole $W_{n+1}$ :

   $$\displaystyle -W_{n+1} = -W_n - 5$$

   On multiplie les deux membres par $-1$ :

   $$\displaystyle W_{n+1} = W_n + 5$$

   La raison est $r = 5$.

   $\boxed{W_n = -20 + 5n}$

   $$\displaystyle W_{10} = -20 + 50 = 30$$

4. On ajoute $\sqrt{3}$ aux deux membres :

   $$\displaystyle T_{n+1} = T_n + \sqrt{3}$$

   La raison est $r = \sqrt{3}$.

   $$\displaystyle T_n = -2\sqrt{3} + n\sqrt{3}$$

   $\boxed{T_n = (n - 2)\sqrt{3}}$

   $$\displaystyle T_{10} = (10 - 2)\sqrt{3} = 8\sqrt{3}$$

:::intuition
La raison ne se lit que lorsque $U_{n+1}$ est seul, avec le coefficient $1$.
:::

:::trap
Dans $V_{n+1} + 4 = V_n$, la raison n'est pas $4$ mais $-4$.
:::

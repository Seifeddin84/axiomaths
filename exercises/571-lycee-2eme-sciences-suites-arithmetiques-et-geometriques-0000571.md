---
uid: "0000571"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Une relation entre deux termes"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-arithmetique", "raison", "premier-terme", "equation"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "équation entre deux termes de la suite"
rung: 3
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

1. $(U_n)$ est une suite arithmétique de premier terme $U_0 = 5$ telle que $U_7 = 2U_3$.

   a. Exprimer $U_3$ et $U_7$ en fonction de la raison $r$.

   b. Montrer que $r = 5$, puis calculer $U_3$, $U_7$ et $U_{20}$.

2. $(V_n)$ est une suite arithmétique de raison $3$ telle que $V_{10} = 4V_1$.

   a. Exprimer $V_1$ et $V_{10}$ en fonction de $V_0$.

   b. Calculer $V_0$, puis exprimer $V_n$ en fonction de $n$.

3. $(W_n)$ est une suite arithmétique telle que $W_2 + W_4 = 22$ et $W_6 = 20$. Calculer sa raison et $W_0$.

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

1.
   a. On remplace $U_0$ par $5$ :

      $$\displaystyle U_3 = 5 + 3r$$

      $$\displaystyle U_7 = 5 + 7r$$

   b. On écrit l'égalité $U_7 = 2U_3$ :

      $$\displaystyle 5 + 7r = 2(5 + 3r)$$

      $$\displaystyle 5 + 7r = 10 + 6r$$

      $$\displaystyle 7r - 6r = 10 - 5$$

      $\boxed{r = 5}$

      $$\displaystyle U_3 = 5 + 15 = 20$$

      $$\displaystyle U_7 = 5 + 35 = 40$$

      Contrôle : $40$ est bien le double de $20$.

      $$\displaystyle U_{20} = 5 + 100 = 105$$

2.
   a. On remplace $r$ par $3$ :

      $$\displaystyle V_1 = V_0 + 3$$

      $$\displaystyle V_{10} = V_0 + 30$$

   b. On écrit l'égalité $V_{10} = 4V_1$ :

      $$\displaystyle V_0 + 30 = 4(V_0 + 3)$$

      $$\displaystyle V_0 + 30 = 4V_0 + 12$$

      $$\displaystyle 30 - 12 = 4V_0 - V_0$$

      $$\displaystyle 18 = 3V_0$$

      $\boxed{V_0 = 6}$

      $\boxed{V_n = 6 + 3n}$

      Contrôle : $V_1 = 9$ et $V_{10} = 36 = 4 \times 9$.

3. On écrit les deux égalités avec $W_0$ et $r$ :

   $$\displaystyle W_2 + W_4 = (W_0 + 2r) + (W_0 + 4r) = 2W_0 + 6r$$

   On obtient un système :

   $$\begin{cases} 2W_0 + 6r = 22 \\ W_0 + 6r = 20 \end{cases}$$

   On soustrait la deuxième équation de la première :

   $$\displaystyle 2W_0 - W_0 = 22 - 20$$

   $\boxed{W_0 = 2}$

   On remplace dans la deuxième équation :

   $$\displaystyle 2 + 6r = 20$$

   $$\displaystyle 6r = 18$$

   $\boxed{r = 3}$

   Contrôle : $W_2 + W_4 = 8 + 14 = 22$ et $W_6 = 20$.

:::intuition
On traduit chaque renseignement avec $U_0$ et $r$ : il ne reste plus qu'à résoudre une équation ou un système.
:::

:::trap
$2U_3 = 2(5 + 3r) = 10 + 6r$ : le $2$ multiplie aussi le $5$.
:::

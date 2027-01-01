---
uid: "0000570"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Combien de termes dans la liste ?"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "rang", "nombre-de-termes", "multiples"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "compter les termes d'une liste régulière"
rung: 2
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

Chaque liste est formée de termes consécutifs d'une suite arithmétique. On note $U_0$ le premier nombre de la liste.

1. $3 \;;\; 7 \;;\; 11 \;;\; \dots \;;\; 99$

   a. Donner $U_0$ et la raison, puis exprimer $U_n$ en fonction de $n$.

   b. Quel est le rang du dernier nombre ? Combien la liste contient-elle de nombres ?

2. Même question pour la liste $12 \;;\; 10{,}5 \;;\; 9 \;;\; \dots \;;\; -18$.

3. On écrit dans l'ordre croissant tous les multiples de $7$ compris entre $100$ et $500$. Combien y en a-t-il ?

---

## Solution

:::property[Compter des termes]
Si le premier terme est $U_0$ et le dernier $U_n$, la liste contient $\boxed{n + 1}$ termes, car les rangs vont de $0$ à $n$.
:::

1.
   a. On lit $U_0 = 3$ et $r = 7 - 3 = 4$.

      $\boxed{U_n = 3 + 4n}$

   b. On résout $U_n = 99$ :

      $$\displaystyle 3 + 4n = 99$$

      $$\displaystyle 4n = 96$$

      $$\displaystyle n = 24$$

      Le dernier nombre est $U_{24}$. La liste contient $24 + 1 = 25$ nombres.

2. On lit $U_0 = 12$ et $r = 10{,}5 - 12 = -1{,}5$.

   $\boxed{U_n = 12 - 1{,}5\,n}$

   On résout $U_n = -18$ :

   $$\displaystyle 12 - 1{,}5\,n = -18$$

   $$\displaystyle 1{,}5\,n = 30$$

   $$\displaystyle n = \dfrac{30}{1{,}5} = 20$$

   La liste contient $20 + 1 = 21$ nombres.

3. On cherche le premier multiple de $7$ supérieur à $100$ :

   $$\displaystyle 7 \times 14 = 98 \quad \text{et} \quad 7 \times 15 = 105$$

   Donc $U_0 = 105$. Les multiples de $7$ se suivent de $7$ en $7$ : $r = 7$.

   $\boxed{U_n = 105 + 7n}$

   On cherche le dernier multiple de $7$ inférieur à $500$ :

   $$\displaystyle 7 \times 71 = 497 \quad \text{et} \quad 7 \times 72 = 504$$

   On résout $U_n = 497$ :

   $$\displaystyle 105 + 7n = 497$$

   $$\displaystyle 7n = 392$$

   $$\displaystyle n = 56$$

   Il y a $56 + 1 = 57$ multiples de $7$ entre $100$ et $500$.

   Contrôle : ce sont $7 \times 15, 7 \times 16, \dots, 7 \times 71$, et $71 - 15 + 1 = 57$.

:::intuition
Compter les termes d'une liste régulière, c'est trouver le rang du dernier, puis ajouter $1$.
:::

:::trap
Oublier le $+1$ : pour les termes $U_0, U_1, U_2$, le dernier rang est $2$ mais il y a $3$ termes.
:::

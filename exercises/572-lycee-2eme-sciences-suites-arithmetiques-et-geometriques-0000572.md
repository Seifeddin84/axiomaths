---
uid: "0000572"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Deux suites qui se croisent"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "equation", "rang"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "comparer deux suites arithmétiques"
rung: 3
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

$(U_n)$ est la suite arithmétique de premier terme $U_0 = 2$ et de raison $3$. $(V_n)$ est la suite arithmétique de premier terme $V_0 = 37$ et de raison $-2$.

1. Exprimer $U_n$ et $V_n$ en fonction de $n$.

2. Calculer $U_{10}$ et $V_{10}$. Lequel est le plus grand ?

3. Déterminer l'entier $n$ tel que $U_n = V_n$. Quelle est la valeur commune ?

4. Pour tout $n \in \mathbb{N}$, on pose $W_n = U_n + V_n$. Montrer que $(W_n)$ est arithmétique, puis calculer $W_{20}$.

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

1. On applique la formule à chaque suite :

   $\boxed{U_n = 2 + 3n}$

   $\boxed{V_n = 37 - 2n}$

2. On remplace $n$ par $10$ :

   $$\displaystyle U_{10} = 2 + 30 = 32$$

   $$\displaystyle V_{10} = 37 - 20 = 17$$

   Donc $U_{10} > V_{10}$, alors qu'au départ $U_0 < V_0$ : les deux suites se sont croisées.

3. On résout l'équation $U_n = V_n$ :

   $$\displaystyle 2 + 3n = 37 - 2n$$

   $$\displaystyle 3n + 2n = 37 - 2$$

   $$\displaystyle 5n = 35$$

   $\boxed{n = 7}$

   La valeur commune est :

   $$\displaystyle U_7 = 2 + 21 = 23$$

   Contrôle : $V_7 = 37 - 14 = 23$.

4. On additionne les deux formules :

   $$\displaystyle W_n = (2 + 3n) + (37 - 2n) = 39 + n$$

   On calcule la différence de deux termes consécutifs :

   $$\displaystyle W_{n+1} - W_n = 39 + (n + 1) - (39 + n) = 1$$

   Le résultat est constant : $(W_n)$ est arithmétique de raison $1$ et de premier terme $39$.

   $$\displaystyle W_{20} = 39 + 20 = 59$$

:::intuition
La raison de la somme est la somme des raisons : $3 + (-2) = 1$.
:::

:::trap
Il faut comparer les deux suites au **même** rang $n$.
:::

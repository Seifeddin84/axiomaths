---
uid: "0000567"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Quand la raison est une fraction"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "raison", "terme-general", "fractions"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "deux termes donnés, calcul fractionnaire"
rung: 2
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

$(U_n)$ est une suite arithmétique telle que $U_2 = \dfrac{5}{2}$ et $U_8 = 7$.

1. Montrer que la raison est $r = \dfrac{3}{4}$.

2. Calculer $U_0$.

3. Exprimer $U_n$ en fonction de $n$, puis calculer $U_{20}$.

4. Le nombre $10$ est-il un terme de la suite ? Et le nombre $12$ ?

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p + (n - p)\,r}$
:::

1. De $U_2$ à $U_8$, il y a $8 - 2 = 6$ pas :

   $$\displaystyle U_8 = U_2 + 6r$$

   $$\displaystyle 7 = \dfrac{5}{2} + 6r$$

   $$\displaystyle 6r = 7 - \dfrac{5}{2} = \dfrac{14}{2} - \dfrac{5}{2} = \dfrac{9}{2}$$

   On divise par $6$ :

   $$\displaystyle r = \dfrac{9}{2} \times \dfrac{1}{6} = \dfrac{9}{12}$$

   $\boxed{r = \dfrac{3}{4}}$

2. De $U_0$ à $U_2$, il y a $2$ pas :

   $$\displaystyle U_2 = U_0 + 2 \times \dfrac{3}{4} = U_0 + \dfrac{3}{2}$$

   $$\displaystyle U_0 = \dfrac{5}{2} - \dfrac{3}{2} = \dfrac{2}{2}$$

   $\boxed{U_0 = 1}$

3. On connaît $U_0$ et $r$ :

   $\boxed{U_n = 1 + \dfrac{3n}{4}}$

   $$\displaystyle U_{20} = 1 + \dfrac{3 \times 20}{4} = 1 + 15 = 16$$

4. On résout $U_n = 10$ :

   $$\displaystyle 1 + \dfrac{3n}{4} = 10$$

   $$\displaystyle \dfrac{3n}{4} = 9$$

   $$\displaystyle 3n = 36$$

   $$\displaystyle n = 12$$

   $12$ est un entier naturel : $10$ **est** un terme de la suite, c'est $U_{12}$.

   On résout $U_n = 12$ :

   $$\displaystyle \dfrac{3n}{4} = 11$$

   $$\displaystyle 3n = 44$$

   $$\displaystyle n = \dfrac{44}{3}$$

   $44$ n'est pas un multiple de $3$, donc $n$ n'est pas entier : $12$ **n'est pas** un terme de la suite.

:::intuition
La méthode est la même qu'avec des entiers, seuls les calculs changent.
:::

:::trap
Un nombre entier n'est pas forcément un terme de la suite : c'est le **rang** qui doit être entier.
:::

---
uid: "0000566"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Deux termes, et toute la suite"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "raison", "terme-general", "rang"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "U10 et U20 donnés, terme du milieu"
rung: 2
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

$(U_n)$ est une suite arithmétique telle que $U_{10} = 31$ et $U_{20} = 61$.

1. Calculer la raison $r$.

2. Calculer $U_0$, puis exprimer $U_n$ en fonction de $n$.

3. Calculer $U_{15}$ de deux façons : avec la formule, puis avec $U_{10}$ et $U_{20}$.

4. Déterminer l'entier $n$ tel que $U_n = 100$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p + (n - p)\,r}$
:::

1. De $U_{10}$ à $U_{20}$, il y a $20 - 10 = 10$ pas :

   $$\displaystyle U_{20} = U_{10} + 10r$$

   $$\displaystyle 61 = 31 + 10r$$

   $$\displaystyle 10r = 30$$

   $\boxed{r = 3}$

2. De $U_0$ à $U_{10}$, il y a $10$ pas :

   $$\displaystyle U_{10} = U_0 + 10 \times 3$$

   $$\displaystyle U_0 = 31 - 30 = 1$$

   $\boxed{U_n = 1 + 3n}$

   Contrôle : $U_{20} = 1 + 60 = 61$.

3. Avec la formule :

   $$\displaystyle U_{15} = 1 + 3 \times 15 = 46$$

   Autre façon : $15$ est au milieu de $10$ et $20$. De $U_{10}$ à $U_{15}$, il y a $5$ pas, et de $U_{15}$ à $U_{20}$ aussi.

   Donc $U_{15}$ est la moyenne de $U_{10}$ et $U_{20}$ :

   $$\displaystyle U_{15} = \dfrac{31 + 61}{2} = \dfrac{92}{2} = 46$$

4. On résout l'équation $U_n = 100$ :

   $$\displaystyle 1 + 3n = 100$$

   $$\displaystyle 3n = 99$$

   $\boxed{n = 33}$

:::intuition
Le terme placé au milieu de deux autres est leur moyenne, même s'ils ne sont pas consécutifs.
:::

:::trap
La raison n'est pas $61 - 31 = 30$ : cette différence correspond à $10$ pas.
:::

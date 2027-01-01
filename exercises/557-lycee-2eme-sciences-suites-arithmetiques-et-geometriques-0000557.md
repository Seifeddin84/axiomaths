---
uid: "0000557"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Trois termes consécutifs : le test A + C = 2B"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "trois-termes-consecutifs", "raison"]
provenance: "own"
idea: "trois-termes-consecutifs"
dressing: "appliquer le test, puis trouver un terme inconnu"
rung: 1
batch: "2027-01-01-suites-2sc-trois-termes"
---

1. Dans chaque cas, dire si les trois nombres, pris dans cet ordre, sont des termes consécutifs d'une suite arithmétique. Si oui, préciser la raison.

   a. $4 \;;\; 9 \;;\; 14$

   b. $-3 \;;\; 1 \;;\; 6$

   c. $\dfrac{1}{2} \;;\; \dfrac{5}{4} \;;\; 2$

   d. $\sqrt{2} - 1 \;;\; \sqrt{2} \;;\; \sqrt{2} + 1$

2. Dans chaque cas, déterminer le réel $x$ pour que les trois nombres, pris dans cet ordre, soient des termes consécutifs d'une suite arithmétique.

   a. $5 \;;\; x \;;\; 17$

   b. $x - 2 \;;\; x + 1 \;;\; 10$

---

## Solution

:::property[Trois termes consécutifs d'une suite arithmétique]
Trois réels $A$, $B$, $C$, pris dans cet ordre, sont des termes consécutifs d'une suite arithmétique si et seulement si :

$\boxed{A + C = 2B}$

En effet, cette égalité revient à dire que $B - A = C - B$ : on ajoute le même nombre à chaque pas.
:::

1. On compare $A + C$ et $2B$.

   a. Ici $A = 4$, $B = 9$ et $C = 14$.

      $$\displaystyle A + C = 4 + 14 = 18$$

      $$\displaystyle 2B = 2 \times 9 = 18$$

      Les deux résultats sont égaux : **oui**.

      La raison est $r = B - A = 9 - 4 = 5$.

   b. Ici $A = -3$, $B = 1$ et $C = 6$.

      $$\displaystyle A + C = -3 + 6 = 3$$

      $$\displaystyle 2B = 2 \times 1 = 2$$

      Comme $3 \neq 2$ : **non**.

   c. Ici $A = \dfrac{1}{2}$, $B = \dfrac{5}{4}$ et $C = 2$.

      $$\displaystyle A + C = \dfrac{1}{2} + 2 = \dfrac{5}{2}$$

      $$\displaystyle 2B = 2 \times \dfrac{5}{4} = \dfrac{5}{2}$$

      Les deux résultats sont égaux : **oui**.

      La raison est $r = \dfrac{5}{4} - \dfrac{1}{2} = \dfrac{5}{4} - \dfrac{2}{4} = \dfrac{3}{4}$.

   d. Ici $A = \sqrt{2} - 1$, $B = \sqrt{2}$ et $C = \sqrt{2} + 1$.

      $$\displaystyle A + C = \sqrt{2} - 1 + \sqrt{2} + 1 = 2\sqrt{2}$$

      $$\displaystyle 2B = 2\sqrt{2}$$

      Les deux résultats sont égaux : **oui**.

      La raison est $r = \sqrt{2} - (\sqrt{2} - 1) = 1$.

2. On écrit l'égalité $A + C = 2B$, puis on résout l'équation.

   a. Ici $A = 5$, $B = x$ et $C = 17$.

      $$\displaystyle 5 + 17 = 2x$$

      $$\displaystyle 2x = 22$$

      $\boxed{x = 11}$

      Contrôle : $5 \;;\; 11 \;;\; 17$ est bien une suite de raison $6$.

   b. Ici $A = x - 2$, $B = x + 1$ et $C = 10$.

      $$\displaystyle (x - 2) + 10 = 2(x + 1)$$

      $$\displaystyle x + 8 = 2x + 2$$

      $$\displaystyle 8 - 2 = 2x - x$$

      $\boxed{x = 6}$

      Contrôle : on obtient $4 \;;\; 7 \;;\; 10$, de raison $3$.

:::intuition
$A + C = 2B$ signifie que le terme du milieu est la moyenne des deux autres : $B = \dfrac{A + C}{2}$.
:::

:::trap
C'est le terme du **milieu** que l'on multiplie par $2$. L'ordre des trois nombres compte.
:::

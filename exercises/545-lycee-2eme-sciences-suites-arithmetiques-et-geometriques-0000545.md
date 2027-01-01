---
uid: "0000545"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Lire une suite arithmétique sur un graphique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "representation-graphique", "terme-general"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "lecture graphique, points alignés"
rung: 3
batch: "2027-01-01-suites-2sc-arithmetiques"
---

Sur la figure, on a placé les points $A_n(n\,;U_n)$ pour $n = 0, 1, 2, 3, 4$. Tous les points $A_n$, pour $n \in \mathbb{N}$, sont sur la droite $(D)$.

![Les points A0(0;7), A1(1;5), A2(2;3), A3(3;1) et A4(4;-1) alignés sur une droite (D) qui descend.](/exercises/images/545-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000545.png)

1. Lire $U_0$, $U_1$, $U_2$, $U_3$ et $U_4$.

2. De combien varie l'ordonnée quand on passe d'un point au suivant ? En déduire la raison de la suite arithmétique $(U_n)$.

3. Exprimer $U_n$ en fonction de $n$.

4. Le point $B(10\,;-13)$ est-il l'un des points $A_n$ ? Et le point $C(15\,;-20)$ ?

---

## Solution

:::property[Représentation graphique]
Si $(U_n)$ est arithmétique de raison $r$, les points $A_n(n\,;U_n)$ sont **alignés**.

L'ordonnée de $A_0$ est $U_0$. Quand $n$ augmente de $1$, l'ordonnée varie de $r$.
:::

1. $U_n$ est l'ordonnée du point d'abscisse $n$. On lit :

   $$\displaystyle U_0 = 7 \;;\quad U_1 = 5 \;;\quad U_2 = 3 \;;\quad U_3 = 1 \;;\quad U_4 = -1$$

2. On calcule les différences :

   $$\displaystyle 5 - 7 = -2$$

   $$\displaystyle 3 - 5 = -2$$

   $$\displaystyle 1 - 3 = -2$$

   $$\displaystyle -1 - 1 = -2$$

   L'ordonnée diminue de $2$ à chaque pas. Donc :

   $\boxed{r = -2}$

3. On utilise $U_n = U_0 + n\,r$ avec $U_0 = 7$ et $r = -2$ :

   $\boxed{U_n = 7 - 2n}$

4. Le point $A_{10}$ a pour abscisse $10$ et pour ordonnée :

   $$\displaystyle U_{10} = 7 - 2 \times 10 = 7 - 20 = -13$$

   C'est l'ordonnée de $B$. Donc $B$ est le point $A_{10}$.

   Le point $A_{15}$ a pour abscisse $15$ et pour ordonnée :

   $$\displaystyle U_{15} = 7 - 2 \times 15 = 7 - 30 = -23$$

   Or l'ordonnée de $C$ est $-20$, et $-20 \neq -23$. Donc $C$ **n'est pas** un point $A_n$.

:::intuition
Une droite qui monte correspond à une raison positive, une droite qui descend à une raison négative.
:::

:::trap
La raison se lit entre deux points **consécutifs** ($n$ augmente de $1$).
:::

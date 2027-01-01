---
uid: "0000587"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Une suite géométrique cachée dans une suite arithmétique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-arithmetique", "suite-geometrique", "equation", "terme-general", "somme"]
provenance: "own"
dressing: "extraire une suite géométrique"
rung: 4
batch: "2027-01-01-suites-2sc-variantes-difficiles"
---

$(U_n)$ est une suite arithmétique de premier terme $U_0 = 3$ et de raison $r$ non nulle. On suppose que $U_0$, $U_1$ et $U_4$ sont, dans cet ordre, trois termes consécutifs d'une suite géométrique $(V_n)$, avec $V_0 = U_0$.

1. Montrer que $r^2 = 6r$, puis en déduire $r$.

2. Calculer $U_0$, $U_1$ et $U_4$. Donner la raison de $(V_n)$.

3. Exprimer $U_n$ et $V_n$ en fonction de $n$.

4. Calculer $V_3$ et montrer que c'est un terme de la suite $(U_n)$. Préciser son rang.

5. On veut montrer que **tous** les termes de $(V_n)$ sont des termes de $(U_n)$.

   a. Soit $n \geq 1$. Calculer la somme $S = 1 + 3 + 3^2 + \dots + 3^{n-1}$.

   b. Montrer que $V_n = U_S$, puis conclure.

---

## Solution

:::property[Trois termes consécutifs d'une suite géométrique]
Si $A$, $B$ et $C$ sont trois termes consécutifs d'une suite géométrique, alors $\boxed{A \times C = B^2}$
:::

:::property[Somme de termes consécutifs d'une suite géométrique]
Si la raison $q$ est différente de $1$ :

$\boxed{S = (\text{premier terme}) \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}}$
:::

1. On exprime les termes avec $r$ : $U_1 = 3 + r$ et $U_4 = 3 + 4r$.

   On écrit $U_0 \times U_4 = U_1^2$ :

   $$\displaystyle 3(3 + 4r) = (3 + r)^2$$

   $$\displaystyle 9 + 12r = 9 + 6r + r^2$$

   $\boxed{r^2 = 6r}$

   Comme $r \neq 0$, on divise par $r$ :

   $\boxed{r = 6}$

2. On remplace $r$ par $6$ :

   $$\displaystyle U_0 = 3$$

   $$\displaystyle U_1 = 3 + 6 = 9$$

   $$\displaystyle U_4 = 3 + 24 = 27$$

   On multiplie par $3$ à chaque fois : la raison de $(V_n)$ est $3$.

3. On connaît les premiers termes et les raisons :

   $\boxed{U_n = 3 + 6n}$

   $\boxed{V_n = 3 \times 3^n}$

4. On calcule :

   $$\displaystyle V_3 = 3 \times 27 = 81$$

   On résout $U_n = 81$ :

   $$\displaystyle 3 + 6n = 81$$

   $$\displaystyle 6n = 78$$

   $$\displaystyle n = 13$$

   $13$ est un entier naturel : $V_3 = U_{13}$.

5.
   a. C'est la somme de $n$ termes consécutifs d'une suite géométrique de premier terme $1$ et de raison $3$ :

      $$\displaystyle S = 1 \times \dfrac{1 - 3^n}{1 - 3} = \dfrac{1 - 3^n}{-2}$$

      $\boxed{S = \dfrac{3^n - 1}{2}}$

   b. $S$ est une somme d'entiers, donc $S$ est un entier naturel : c'est un rang possible.

      $$\displaystyle U_S = 3 + 6S = 3 + 6 \times \dfrac{3^n - 1}{2}$$

      $$\displaystyle U_S = 3 + 3(3^n - 1) = 3 + 3 \times 3^n - 3$$

      $\boxed{U_S = 3 \times 3^n = V_n}$

      Pour $n \geq 1$, chaque terme $V_n$ est donc un terme de $(U_n)$. Pour $n = 0$, $V_0 = U_0$.

      Tous les termes de $(V_n)$ sont des termes de $(U_n)$.

      Contrôle : pour $n = 3$, $S = 1 + 3 + 9 = 13$. On retrouve $V_3 = U_{13}$.

:::intuition
La somme $1 + 3 + \dots + 3^{n-1}$ donne le rang **et** prouve qu'il est entier, sans aucun calcul de divisibilité.
:::

:::trap
On divise par $r$ seulement parce que l'énoncé dit $r \neq 0$ ; avec $r = 0$, les deux suites seraient constantes.
:::

D'autres sommes qui donnent un rang : [exercice n°590](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000590).

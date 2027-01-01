---
uid: "0000590"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Nombres impairs, carrés et cubes"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-arithmetique", "somme", "nombres-impairs", "cubes", "figure"]
provenance: "own"
idea: "sommes-et-cubes"
dressing: "bandes en équerre dans un carré de points"
rung: 5
batch: "2027-01-01-suites-2sc-figures"
---

On partage un carré de points en bandes en forme d'équerre, comme sur la figure. On note $G_n$ le nombre de points de la bande numéro $n$ ($n \geq 1$).

![Un carré de 5 points de côté partagé en cinq bandes en équerre qui contiennent 1, 3, 5, 7 et 9 points.](/exercises/images/590-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000590.png)

1. Expliquer pourquoi $G_{n+1} = G_n + 2$. En déduire que $G_n = 2n - 1$.

2. Montrer de deux façons que $G_1 + G_2 + \dots + G_n = n^2$ : avec la figure, puis avec une formule du cours.

3. En déduire la valeur de $101 + 103 + 105 + \dots + 199$.

4. On groupe maintenant les nombres impairs : $1$ nombre, puis $2$ nombres, puis $3$ nombres, etc.

   $$\displaystyle (1) \;;\; (3 \;;\; 5) \;;\; (7 \;;\; 9 \;;\; 11) \;;\; (13 \;;\; 15 \;;\; 17 \;;\; 19) \;;\; \dots$$

   a. Calculer la somme des nombres de chacun des quatre premiers groupes. Que remarque-t-on ?

   b. Combien y a-t-il de nombres impairs avant le groupe numéro $n$ ? En déduire que ce groupe commence par $n^2 - n + 1$.

   c. Montrer que la somme des nombres du groupe numéro $n$ est égale à $n^3$.

---

## Solution

:::property[Somme de termes consécutifs d'une suite arithmétique]
Pour $N$ termes, de premier terme $a$ et de dernier terme $b$ :

$\boxed{S = N \times \dfrac{a + b}{2}}$

En particulier : $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
:::

1. Pour passer d'une bande à la suivante, chacune des deux branches de l'équerre gagne un point.

   $\boxed{G_{n+1} = G_n + 2}$

   $(G_n)$ est arithmétique de raison $2$ et de premier terme $G_1 = 1$ :

   $$\displaystyle G_n = 1 + (n - 1) \times 2$$

   $\boxed{G_n = 2n - 1}$

2. **Avec la figure.** Les $n$ premières bandes, mises ensemble, remplissent un carré de $n$ points de côté. Leur total est donc $n^2$.

   **Avec le cours.** C'est une somme de $n$ termes consécutifs d'une suite arithmétique :

   $$\displaystyle G_1 + \dots + G_n = n \times \dfrac{1 + (2n - 1)}{2} = n \times \dfrac{2n}{2}$$

   $\boxed{G_1 + G_2 + \dots + G_n = n^2}$

3. On résout $2n - 1 = 199$ : $n = 100$. Donc $1 + 3 + \dots + 199 = 100^2 = 10000$.

   On résout $2n - 1 = 99$ : $n = 50$. Donc $1 + 3 + \dots + 99 = 50^2 = 2500$.

   On soustrait :

   $101 + 103 + \dots + 199 = 10000 - 2500 = \boxed{7500}$

4.
   a. On calcule :

      $$\displaystyle 1 = 1^3$$

      $$\displaystyle 3 + 5 = 8 = 2^3$$

      $$\displaystyle 7 + 9 + 11 = 27 = 3^3$$

      $$\displaystyle 13 + 15 + 17 + 19 = 64 = 4^3$$

      On remarque que l'on obtient les **cubes** des entiers.

   b. Pour $n \geq 2$, les groupes précédents contiennent $1, 2, \dots, n - 1$ nombres. Leur total est :

      $$\displaystyle 1 + 2 + \dots + (n - 1) = \dfrac{(n-1)n}{2}$$

      Le groupe numéro $n$ commence donc par le nombre impair de rang $k = \dfrac{(n-1)n}{2} + 1$ :

      $$\displaystyle G_k = 2k - 1 = (n - 1)n + 2 - 1$$

      $\boxed{G_k = n^2 - n + 1}$

      Pour $n = 1$, la formule donne $1$ : elle est encore vraie.

   c. Le groupe numéro $n$ contient $n$ nombres impairs consécutifs.

      Le premier est $n^2 - n + 1$. Le dernier s'obtient en ajoutant $(n - 1)$ fois $2$ :

      $$\displaystyle n^2 - n + 1 + 2(n - 1) = n^2 + n - 1$$

      On applique la formule de la somme :

      $$\displaystyle S = n \times \dfrac{(n^2 - n + 1) + (n^2 + n - 1)}{2} = n \times \dfrac{2n^2}{2}$$

      $\boxed{S = n^3}$

:::intuition
La moyenne des nombres du groupe $n$ est exactement $n^2$ ; il y en a $n$, donc leur somme est $n \times n^2$.
:::

:::trap
Vérifier quatre groupes ne prouve rien pour les suivants : seule la question 4. c. démontre le résultat.
:::

Une autre somme qui donne un rang : [exercice n°587](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000587).

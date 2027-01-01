---
uid: "0000591"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Hexagones de points et cubes"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "nombres-hexagonaux", "somme", "cubes", "figure", "suite-auxiliaire"]
provenance: "own"
idea: "sommes-et-cubes"
dressing: "suite dont les différences sont arithmétiques"
rung: 5
batch: "2027-01-01-suites-2sc-figures"
---

On construit des hexagones de points : on part d'un point central, puis on l'entoure d'anneaux hexagonaux successifs. On note $H_n$ le nombre de points de la figure numéro $n$ ($n \geq 1$). Ainsi $H_1 = 1$ et $H_2 = 7$.

![Quatre figures hexagonales formées de 1, 7, 19 et 37 points, avec des anneaux alternativement noirs et blancs.](/exercises/images/591-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000591-1.png)

1. Lire $H_3$ et $H_4$ sur la figure. La suite $(H_n)$ est-elle arithmétique ? géométrique ?

2. Pour tout $n \geq 1$, on note $D_n = H_{n+1} - H_n$ le nombre de points du nouvel anneau. On admet que $D_n = 6n$ (un hexagone a six côtés).

   a. Montrer que $(D_n)$ est une suite arithmétique.

   b. Montrer que, pour tout $n \geq 2$, $H_n = 1 + D_1 + D_2 + \dots + D_{n-1}$.

   c. En déduire que $H_n = 3n^2 - 3n + 1$.

3. Montrer que $H_n = n^3 - (n-1)^3$.

4. En déduire que $H_1 + H_2 + \dots + H_n = n^3$, puis calculer $H_1 + H_2 + \dots + H_{10}$.

5. La figure ci-dessous montre un grand cube formé de $4^3$ petits cubes. Combien de petits cubes sont visibles ? Quel est le lien avec $H_4$ ?

   ![Un cube de 4 petits cubes d'arête vu en perspective : trois faces sont visibles et le contour est un hexagone.](/exercises/images/591-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000591-2.png)

---

## Solution

:::property[Somme de termes consécutifs d'une suite arithmétique]
Pour $N$ termes, de premier terme $a$ et de dernier terme $b$ :

$\boxed{S = N \times \dfrac{a + b}{2}}$

En particulier : $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
:::

1. On compte :

   $$\displaystyle H_3 = 19 \quad \text{et} \quad H_4 = 37$$

   On compare trois termes consécutifs :

   $$\displaystyle H_1 + H_3 = 20 \quad \text{et} \quad 2H_2 = 14$$

   Comme $20 \neq 14$, la suite n'est pas arithmétique.

   $$\displaystyle H_1 \times H_3 = 19 \quad \text{et} \quad H_2^2 = 49$$

   Comme $19 \neq 49$, la suite n'est pas géométrique.

2.
   a. On calcule la différence de deux termes consécutifs :

      $$\displaystyle D_{n+1} - D_n = 6(n + 1) - 6n = 6$$

      $(D_n)$ est arithmétique de raison $6$ et de premier terme $D_1 = 6$.

   b. On part du point central, puis on ajoute les anneaux un par un :

      $$\displaystyle H_2 = H_1 + D_1$$

      $$\displaystyle H_3 = H_2 + D_2$$

      $$\displaystyle \dots$$

      $$\displaystyle H_n = H_{n-1} + D_{n-1}$$

      On additionne ces égalités membre à membre. Les termes $H_2, \dots, H_{n-1}$ se simplifient, et $H_1 = 1$ :

      $\boxed{H_n = 1 + D_1 + D_2 + \dots + D_{n-1}}$

   c. On met $6$ en facteur :

      $$\displaystyle H_n = 1 + 6\,(1 + 2 + \dots + (n - 1)) = 1 + 6 \times \dfrac{(n-1)n}{2}$$

      $$\displaystyle H_n = 1 + 3n(n - 1)$$

      $\boxed{H_n = 3n^2 - 3n + 1}$

      Pour $n = 1$, la formule donne $1$ : elle est encore vraie.

      Contrôle : pour $n = 4$, $48 - 12 + 1 = 37$.

3. On développe $(n-1)^3$ :

   $$\displaystyle (n-1)^3 = n^3 - 3n^2 + 3n - 1$$

   $$\displaystyle n^3 - (n-1)^3 = n^3 - n^3 + 3n^2 - 3n + 1$$

   $\boxed{n^3 - (n-1)^3 = 3n^2 - 3n + 1 = H_n}$

4. On écrit l'égalité précédente pour $1, 2, \dots, n$ :

   $$\displaystyle H_1 = 1^3 - 0^3$$

   $$\displaystyle H_2 = 2^3 - 1^3$$

   $$\displaystyle H_3 = 3^3 - 2^3$$

   $$\displaystyle \dots$$

   $$\displaystyle H_n = n^3 - (n-1)^3$$

   On additionne : chaque cube apparaît une fois avec $+$ et une fois avec $-$, sauf $n^3$ et $0^3$.

   $\boxed{H_1 + H_2 + \dots + H_n = n^3}$

   Pour $n = 10$ :

   $$\displaystyle H_1 + H_2 + \dots + H_{10} = 10^3 = 1000$$

5. Les petits cubes cachés forment un cube de $3$ petits cubes d'arête. Il y en a $3^3 = 27$.

   $$\displaystyle 4^3 - 3^3 = 64 - 27 = 37$$

   On voit $37$ petits cubes : c'est exactement $H_4$.

   Le cube de côté $n$ est donc formé de $n$ couches emboîtées, qui contiennent $H_1, H_2, \dots, H_n$ petits cubes : la somme vaut $n^3$.

:::intuition
L'hexagone de points est le dessin d'une couche du cube vue de face : une égalité de l'espace se lit dans le plan.
:::

:::trap
Sur le cube, on ne compte pas $3 \times 16 = 48$ petits cubes : ceux des arêtes seraient comptés plusieurs fois.
:::

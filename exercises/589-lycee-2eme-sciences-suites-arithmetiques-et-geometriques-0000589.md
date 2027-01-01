---
uid: "0000589"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Nombres triangulaires : compter avec une figure"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "nombres-triangulaires", "somme", "second-degre", "figure"]
provenance: "own"
idea: "nombres-triangulaires"
dressing: "preuve par un rectangle et un carré de points"
rung: 3
batch: "2027-01-01-suites-2sc-figures"
---

On dispose des points en triangle : $1$ point sur la première ligne, $2$ sur la deuxième, $3$ sur la troisième, et ainsi de suite. On note $T_n$ le nombre de points noirs d'un triangle de $n$ lignes ($n \geq 1$).

![À gauche, un triangle de points noirs complété par des points blancs en un rectangle de 4 lignes et 5 colonnes. À droite, un carré de 5 points de côté partagé en deux triangles.](/exercises/images/589-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000589.png)

1. Calculer $T_1$, $T_2$, $T_3$ et $T_4$. La suite $(T_n)$ est-elle arithmétique ?

2. Sur la figure 1, on a complété les $4$ lignes de points noirs par des points blancs pour former un rectangle.

   a. Combien de points contient le rectangle obtenu de la même façon avec $n$ lignes ?

   b. En déduire que $T_n = \dfrac{n(n+1)}{2}$.

3. Sur la figure 2, un carré de $5$ points de côté est partagé en points noirs et points blancs.

   a. Expliquer pourquoi la figure montre que $T_5 + T_4 = 5^2$.

   b. Démontrer par le calcul que $T_n + T_{n-1} = n^2$ pour tout $n \geq 2$.

4. Déterminer l'entier $n$ tel que $T_n = 210$.

5. Montrer que $8T_n + 1 = (2n + 1)^2$. Le nombre $1000$ est-il triangulaire ?

---

## Solution

:::property[Trois termes consécutifs]
Si trois termes consécutifs $A$, $B$, $C$ vérifient $A + C \neq 2B$, la suite n'est pas arithmétique.
:::

1. On compte les points ligne par ligne :

   $$\displaystyle T_1 = 1$$

   $$\displaystyle T_2 = 1 + 2 = 3$$

   $$\displaystyle T_3 = 1 + 2 + 3 = 6$$

   $$\displaystyle T_4 = 1 + 2 + 3 + 4 = 10$$

   On compare : $T_1 + T_3 = 7$ et $2T_2 = 6$. Comme $7 \neq 6$, la suite n'est pas arithmétique.

2.
   a. Avec $n$ lignes, la ligne numéro $k$ contient $k$ points noirs. On la complète pour obtenir $n + 1$ points par ligne.

      Le rectangle a $n$ lignes de $n + 1$ points :

      $\boxed{n(n+1) \text{ points}}$

   b. Ligne par ligne, les points blancs sont au nombre de $n, n-1, \dots, 2, 1$. Il y a donc autant de points blancs que de points noirs.

      $$\displaystyle 2T_n = n(n+1)$$

      $\boxed{T_n = \dfrac{n(n+1)}{2}}$

      Contrôle : $T_4 = \dfrac{4 \times 5}{2} = 10$.

3.
   a. Les points noirs forment un triangle de $5$ lignes : il y en a $T_5$.

      Les points blancs forment un triangle de $4$ lignes : il y en a $T_4$.

      Ensemble, ils remplissent le carré de $5 \times 5$ points. Donc $T_5 + T_4 = 5^2$.

   b. On utilise la formule au rang $n$ et au rang $n - 1$ :

      $$\displaystyle T_n + T_{n-1} = \dfrac{n(n+1)}{2} + \dfrac{(n-1)n}{2}$$

      On met $\dfrac{n}{2}$ en facteur :

      $$\displaystyle T_n + T_{n-1} = \dfrac{n}{2}\,(n + 1 + n - 1) = \dfrac{n}{2} \times 2n$$

      $\boxed{T_n + T_{n-1} = n^2}$

4. On résout l'équation $T_n = 210$ :

   $$\displaystyle \dfrac{n(n+1)}{2} = 210$$

   $$\displaystyle n^2 + n - 420 = 0$$

   $$\displaystyle \Delta = 1 + 4 \times 420 = 1681 = 41^2$$

   $$\displaystyle n = \dfrac{-1 + 41}{2} = 20 \quad \text{ou} \quad n = \dfrac{-1 - 41}{2} = -21$$

   $n$ est un entier naturel :

   $\boxed{n = 20}$

5. On calcule :

   $$\displaystyle 8T_n + 1 = 8 \times \dfrac{n(n+1)}{2} + 1 = 4n(n+1) + 1$$

   $$\displaystyle 8T_n + 1 = 4n^2 + 4n + 1$$

   $\boxed{8T_n + 1 = (2n + 1)^2}$

   Si $1000$ était triangulaire, $8 \times 1000 + 1 = 8001$ serait le carré d'un entier.

   Or $89^2 = 7921$ et $90^2 = 8100$. Il n'y a aucun carré d'entier entre les deux.

   Donc $1000$ **n'est pas** un nombre triangulaire.

:::intuition
Pour compter des objets en triangle, on ajoute une copie retournée : deux triangles font un rectangle.
:::

:::trap
La suite des lignes $1, 2, 3, \dots$ est arithmétique, mais la suite des **totaux** $(T_n)$ ne l'est pas.
:::

Les mêmes nombres, avec la somme des cubes : [exercice n°492](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000492) ; avec des allumettes : [exercice n°592](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000592).

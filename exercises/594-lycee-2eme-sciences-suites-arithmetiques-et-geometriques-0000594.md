---
uid: "0000594"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Le flocon de Koch"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-geometrique", "somme", "aire", "perimetre", "fractale"]
provenance: "own"
idea: "fractales"
dressing: "périmètre et aire d'une figure fractale"
rung: 5
batch: "2027-01-01-suites-2sc-figures"
---

On part d'un triangle équilatéral de côté $1$ et d'aire $a$ (étape $0$). À chaque étape, on partage chaque côté en trois segments égaux, puis on remplace le segment du milieu par les deux autres côtés d'un triangle équilatéral construit vers l'extérieur.

![Quatre étapes du flocon de Koch, du triangle équilatéral au flocon à 192 côtés.](/exercises/images/594-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000594.png)

1. On note $C_n$ le nombre de côtés à l'étape $n$, $\ell_n$ la longueur d'un côté et $P_n$ le périmètre.

   a. Calculer $C_0$, $C_1$ et $C_2$. Exprimer $C_n$ en fonction de $n$.

   b. Exprimer $\ell_n$ en fonction de $n$, puis montrer que $P_n = 3 \times \left(\dfrac{4}{3}\right)^n$.

   c. À l'aide de la calculatrice, déterminer la première étape où le périmètre dépasse $30$.

2. On note $\mathcal{A}_n$ l'aire de la figure à l'étape $n$, et $B_n = \mathcal{A}_{n+1} - \mathcal{A}_n$ l'aire ajoutée pour passer de l'étape $n$ à l'étape $n+1$.

   a. Combien de triangles ajoute-t-on ? Montrer que chacun a pour aire $\dfrac{a}{9^{n+1}}$.

   b. En déduire que $B_n = \dfrac{a}{3} \times \left(\dfrac{4}{9}\right)^n$.

3. Soit $n \geq 1$.

   a. Montrer que $\mathcal{A}_n = a + B_0 + B_1 + \dots + B_{n-1}$.

   b. En déduire que $\mathcal{A}_n = \dfrac{a}{5}\left(8 - 3\left(\dfrac{4}{9}\right)^n\right)$.

   c. Montrer que $\mathcal{A}_n < \dfrac{8a}{5}$ pour tout $n$. Qu'y a-t-il d'étonnant ?

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

:::property[Somme de termes consécutifs d'une suite géométrique]
Si la raison $q$ est différente de $1$ :

$\boxed{S = (\text{premier terme}) \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}}$
:::

:::property[Réduction]
Si les longueurs d'une figure sont multipliées par $k$, son aire est multipliée par $\boxed{k^2}$
:::

1.
   a. Chaque côté est remplacé par $4$ côtés :

      $$\displaystyle C_0 = 3 \;;\quad C_1 = 12 \;;\quad C_2 = 48$$

      $$\displaystyle C_{n+1} = 4C_n$$

      $(C_n)$ est géométrique de raison $4$ et de premier terme $3$ :

      $\boxed{C_n = 3 \times 4^n}$

   b. Chaque nouveau côté est trois fois plus petit : $\ell_{n+1} = \dfrac{1}{3}\,\ell_n$ et $\ell_0 = 1$.

      $\boxed{\ell_n = \left(\dfrac{1}{3}\right)^n}$

      Le périmètre est le nombre de côtés multiplié par leur longueur :

      $$\displaystyle P_n = C_n \times \ell_n = 3 \times 4^n \times \left(\dfrac{1}{3}\right)^n$$

      $\boxed{P_n = 3 \times \left(\dfrac{4}{3}\right)^n}$

   c. On calcule à la calculatrice :

      $$\displaystyle P_8 \approx 29{,}97$$

      $$\displaystyle P_9 \approx 39{,}95$$

      Les termes augmentent : le périmètre dépasse $30$ pour la première fois à l'étape $9$.

2.
   a. On ajoute un triangle sur chaque côté de l'étape $n$ : il y en a $C_n = 3 \times 4^n$.

      Le côté d'un nouveau triangle est $\ell_{n+1} = \left(\dfrac{1}{3}\right)^{n+1}$.

      C'est une réduction du triangle de départ, de rapport $\left(\dfrac{1}{3}\right)^{n+1}$. Son aire est donc :

      $$\displaystyle a \times \left(\dfrac{1}{3}\right)^{2(n+1)} = a \times \left(\dfrac{1}{9}\right)^{n+1}$$

      $\boxed{\text{aire d'un nouveau triangle} = \dfrac{a}{9^{n+1}}}$

   b. On multiplie le nombre de triangles par l'aire de chacun :

      $$\displaystyle B_n = 3 \times 4^n \times \dfrac{a}{9^{n+1}} = 3 \times 4^n \times \dfrac{a}{9 \times 9^n}$$

      $$\displaystyle B_n = \dfrac{3a}{9} \times \dfrac{4^n}{9^n}$$

      $\boxed{B_n = \dfrac{a}{3} \times \left(\dfrac{4}{9}\right)^n}$

3.
   a. On écrit les aires étape par étape :

      $$\displaystyle \mathcal{A}_1 = \mathcal{A}_0 + B_0$$

      $$\displaystyle \mathcal{A}_2 = \mathcal{A}_1 + B_1$$

      $$\displaystyle \dots$$

      $$\displaystyle \mathcal{A}_n = \mathcal{A}_{n-1} + B_{n-1}$$

      On additionne, les termes intermédiaires se simplifient, et $\mathcal{A}_0 = a$ :

      $\boxed{\mathcal{A}_n = a + B_0 + B_1 + \dots + B_{n-1}}$

   b. $(B_n)$ est géométrique de premier terme $\dfrac{a}{3}$ et de raison $\dfrac{4}{9}$. La somme contient $n$ termes :

      $$\displaystyle B_0 + \dots + B_{n-1} = \dfrac{a}{3} \times \dfrac{1 - \left(\dfrac{4}{9}\right)^n}{1 - \dfrac{4}{9}}$$

      Or $1 - \dfrac{4}{9} = \dfrac{5}{9}$, et diviser par $\dfrac{5}{9}$, c'est multiplier par $\dfrac{9}{5}$ :

      $$\displaystyle B_0 + \dots + B_{n-1} = \dfrac{a}{3} \times \dfrac{9}{5} \times \left(1 - \left(\dfrac{4}{9}\right)^n\right) = \dfrac{3a}{5}\left(1 - \left(\dfrac{4}{9}\right)^n\right)$$

      On ajoute $a = \dfrac{5a}{5}$ :

      $$\displaystyle \mathcal{A}_n = \dfrac{5a}{5} + \dfrac{3a}{5} - \dfrac{3a}{5}\left(\dfrac{4}{9}\right)^n$$

      $\boxed{\mathcal{A}_n = \dfrac{a}{5}\left(8 - 3\left(\dfrac{4}{9}\right)^n\right)}$

      Contrôle : pour $n = 1$, $\dfrac{a}{5}\left(8 - \dfrac{4}{3}\right) = \dfrac{4a}{3}$, et $a + B_0 = a + \dfrac{a}{3} = \dfrac{4a}{3}$.

   c. $3\left(\dfrac{4}{9}\right)^n$ est strictement positif, donc $8 - 3\left(\dfrac{4}{9}\right)^n < 8$.

      $\boxed{\mathcal{A}_n < \dfrac{8a}{5}}$

      L'aire ne dépasse jamais $1{,}6$ fois celle du triangle de départ, alors que le périmètre, multiplié par $\dfrac{4}{3}$ à chaque étape, dépasse n'importe quel nombre.

:::intuition
Longueur et aire suivent deux suites géométriques différentes : l'une a une raison plus grande que $1$, l'autre une raison plus petite que $1$.
:::

:::trap
À l'étape $n$, on ajoute un triangle **par côté**, donc $3 \times 4^n$ triangles, et non $3$ triangles à chaque fois.
:::

Une autre figure fractale, plus simple : [exercice n°593](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000593).

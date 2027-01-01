---
uid: "0000595"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Cercles tangents dans un angle de 60°"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-geometrique", "cercles-tangents", "trigonometrie", "aire", "figure"]
provenance: "own"
idea: "cercles-tangents"
dressing: "raison trouvée par un raisonnement de géométrie"
rung: 5
batch: "2027-01-01-suites-2sc-figures"
---

Un angle de sommet $S$ mesure $60°$. Le cercle $(C_0)$, de rayon $R_0 = 9$ cm, est tangent aux deux côtés de l'angle. On construit ensuite une suite de cercles $(C_1)$, $(C_2)$, … de plus en plus petits : chacun est tangent aux deux côtés de l'angle et tangent extérieurement au précédent. On note $O_n$ le centre et $R_n$ le rayon de $(C_n)$. Les centres sont tous sur la bissectrice de l'angle.

![Des cercles de plus en plus petits, tangents entre eux et aux deux côtés d'un angle de 60 degrés de sommet S.](/exercises/images/595-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000595.png)

1. Soit $H_n$ le point de contact de $(C_n)$ avec un côté de l'angle.

   a. Quelle est la nature du triangle $SH_nO_n$ ?

   b. En déduire que $SO_n = 2R_n$.

2. Montrer que $SO_n - SO_{n+1} = R_n + R_{n+1}$.

3. En déduire que $R_{n+1} = \dfrac{1}{3}\,R_n$.

4. Exprimer $R_n$ en fonction de $n$. Quel est le premier cercle de rayon inférieur à $1$ mm ?

5. On note $\mathcal{S}_n$ la somme des aires des disques limités par $(C_1)$, $(C_2)$, …, $(C_n)$, avec $n \geq 1$.

   a. Montrer que les aires des disques forment une suite géométrique de raison $\dfrac{1}{9}$.

   b. Montrer que $\mathcal{S}_n = \dfrac{81\pi}{8}\left(1 - \left(\dfrac{1}{9}\right)^n\right)$.

   c. En déduire que tous ces petits disques réunis ont une aire inférieure au huitième de celle du premier disque.

---

## Solution

:::property[Tangente et cercles tangents]
La tangente à un cercle est perpendiculaire au rayon au point de contact.

Si deux cercles sont tangents extérieurement, la distance des centres est la **somme** des rayons.
:::

:::property[Somme de termes consécutifs d'une suite géométrique]
Si la raison $q$ est différente de $1$ :

$\boxed{S = (\text{premier terme}) \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}}$
:::

1.
   a. $(SH_n)$ est tangente à $(C_n)$ en $H_n$, donc $(O_nH_n) \perp (SH_n)$.

      Le triangle $SH_nO_n$ est rectangle en $H_n$.

   b. La bissectrice partage l'angle de $60°$ en deux angles de $30°$.

      Dans le triangle rectangle $SH_nO_n$ :

      $$\displaystyle \sin 30° = \dfrac{O_nH_n}{SO_n} = \dfrac{R_n}{SO_n}$$

      Or $\sin 30° = \dfrac{1}{2}$ :

      $$\displaystyle \dfrac{R_n}{SO_n} = \dfrac{1}{2}$$

      $\boxed{SO_n = 2R_n}$

2. Les points $S$, $O_{n+1}$ et $O_n$ sont alignés dans cet ordre, sur la bissectrice. Donc :

   $$\displaystyle SO_n - SO_{n+1} = O_{n+1}O_n$$

   Les deux cercles sont tangents extérieurement :

   $\boxed{SO_n - SO_{n+1} = R_n + R_{n+1}}$

3. On remplace $SO_n$ par $2R_n$ et $SO_{n+1}$ par $2R_{n+1}$ :

   $$\displaystyle 2R_n - 2R_{n+1} = R_n + R_{n+1}$$

   $$\displaystyle 2R_n - R_n = R_{n+1} + 2R_{n+1}$$

   $$\displaystyle R_n = 3R_{n+1}$$

   $\boxed{R_{n+1} = \dfrac{1}{3}\,R_n}$

4. $(R_n)$ est géométrique de raison $\dfrac{1}{3}$ et de premier terme $9$ :

   $\boxed{R_n = 9 \times \left(\dfrac{1}{3}\right)^n}$

   Les rayons sont, en cm :

   $$\displaystyle 9 \;;\; 3 \;;\; 1 \;;\; \dfrac{1}{3} \;;\; \dfrac{1}{9} \;;\; \dfrac{1}{27} \;;\; \dots$$

   On a $1$ mm $= 0{,}1$ cm. Or $\dfrac{1}{9} \approx 0{,}11 > 0{,}1$ et $\dfrac{1}{27} \approx 0{,}04 < 0{,}1$.

   Le premier cercle de rayon inférieur à $1$ mm est $(C_5)$.

5.
   a. L'aire du disque de rayon $R_n$ est $\pi R_n^2$. Donc :

      $$\displaystyle \pi R_{n+1}^2 = \pi \left(\dfrac{1}{3}\,R_n\right)^2 = \dfrac{1}{9} \times \pi R_n^2$$

      Les aires forment une suite géométrique de raison $\dfrac{1}{9}$.

   b. Le premier disque de la somme est celui de $(C_1)$, d'aire $\pi \times 3^2 = 9\pi$. La somme contient $n$ termes :

      $$\displaystyle \mathcal{S}_n = 9\pi \times \dfrac{1 - \left(\dfrac{1}{9}\right)^n}{1 - \dfrac{1}{9}}$$

      Or $1 - \dfrac{1}{9} = \dfrac{8}{9}$, et diviser par $\dfrac{8}{9}$, c'est multiplier par $\dfrac{9}{8}$ :

      $\boxed{\mathcal{S}_n = \dfrac{81\pi}{8}\left(1 - \left(\dfrac{1}{9}\right)^n\right)}$

   c. $\left(\dfrac{1}{9}\right)^n$ est strictement positif, donc $1 - \left(\dfrac{1}{9}\right)^n < 1$ :

      $$\displaystyle \mathcal{S}_n < \dfrac{81\pi}{8}$$

      L'aire du premier disque est $\pi \times 9^2 = 81\pi$.

      $\boxed{\mathcal{S}_n < \dfrac{1}{8} \times 81\pi}$

      Les petits disques, même très nombreux, n'atteignent jamais le huitième de l'aire du premier.

:::intuition
On passe d'un cercle au suivant par l'homothétie de centre $S$ et de rapport $\dfrac{1}{3}$ : les rayons sont multipliés par $\dfrac{1}{3}$ et les aires par $\dfrac{1}{9}$.
:::

:::trap
La distance $O_{n+1}O_n$ est la **somme** des rayons, pas leur différence : les cercles sont tangents extérieurement.
:::

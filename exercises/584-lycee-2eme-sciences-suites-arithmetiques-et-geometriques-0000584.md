---
uid: "0000584"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Quand le rang et la valeur s'échangent"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-arithmetique", "raison", "terme-general", "somme"]
provenance: "own"
dressing: "cas numérique, puis cas général avec p et q"
rung: 4
batch: "2027-01-01-suites-2sc-variantes-difficiles"
---

1. $(U_n)$ est une suite arithmétique telle que $U_3 = 8$ et $U_8 = 3$.

   a. Calculer la raison et $U_0$.

   b. Calculer $U_{11}$.

2. On généralise. Soit $p$ et $q$ deux entiers naturels distincts, et $(V_n)$ une suite arithmétique telle que $V_p = q$ et $V_q = p$.

   a. Montrer que la raison de $(V_n)$ est $-1$.

   b. En déduire que $V_n = p + q - n$ pour tout $n \in \mathbb{N}$.

   c. Calculer $V_{p+q}$.

3. Montrer que $V_0 + V_1 + \dots + V_{p+q} = \dfrac{(p+q)(p+q+1)}{2}$.

---

## Solution

:::property[Passer d'un terme à un autre]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tous entiers naturels $n$ et $p$ :

$\boxed{U_n = U_p + (n - p)\,r}$
:::

:::property[Somme de termes consécutifs d'une suite arithmétique]
Pour $N$ termes, de premier terme $a$ et de dernier terme $b$ :

$\boxed{S = N \times \dfrac{a + b}{2}}$

En particulier : $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
:::

1.
   a. De $U_3$ à $U_8$, il y a $5$ pas :

      $$\displaystyle 3 = 8 + 5r$$

      $$\displaystyle 5r = -5$$

      $\boxed{r = -1}$

      $$\displaystyle U_0 = U_3 - 3r = 8 + 3$$

      $\boxed{U_0 = 11}$

   b. On applique $U_n = U_0 + n\,r$ :

      $\boxed{U_{11} = 11 - 11 = 0}$

2.
   a. On applique le rappel entre les rangs $p$ et $q$ :

      $$\displaystyle V_q = V_p + (q - p)\,r$$

      On remplace $V_q$ par $p$ et $V_p$ par $q$ :

      $$\displaystyle p = q + (q - p)\,r$$

      $$\displaystyle (q - p)\,r = p - q = -(q - p)$$

      Comme $p \neq q$, le nombre $q - p$ n'est pas nul. On divise :

      $\boxed{r = -1}$

   b. On part du terme $V_p = q$ :

      $$\displaystyle V_n = V_p + (n - p) \times (-1)$$

      $$\displaystyle V_n = q - n + p$$

      $\boxed{V_n = p + q - n}$

      Contrôle : avec $p = 3$ et $q = 8$, on retrouve $U_0 = 11$.

   c. On remplace $n$ par $p + q$ :

      $\boxed{V_{p+q} = p + q - (p + q) = 0}$

3. La somme contient $p + q + 1$ termes, de $V_0 = p + q$ à $V_{p+q} = 0$ :

   $$\displaystyle S = (p + q + 1) \times \dfrac{(p + q) + 0}{2}$$

   $\boxed{S = \dfrac{(p+q)(p+q+1)}{2}}$

:::intuition
Si l'on échange le rang et la valeur, les points $(p\,;q)$ et $(q\,;p)$ sont symétriques par rapport à la droite d'équation $y = x$ : la pente est forcément $-1$.
:::

:::trap
On ne peut diviser par $q - p$ que parce que l'énoncé précise $p \neq q$.
:::

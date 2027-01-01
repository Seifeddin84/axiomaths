---
uid: "0000569"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Termes positifs, termes négatifs"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "inequation", "rang", "signe"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "signe d'une suite décroissante et nombre de termes"
rung: 2
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

$(U_n)$ est la suite arithmétique de premier terme $U_0 = 45$ et de raison $r = -4$.

1. Exprimer $U_n$ en fonction de $n$, puis calculer $U_{10}$ et $U_{20}$.

2. Résoudre l'inéquation $U_n > 0$.

3. Quel est le dernier terme positif ? Quel est le premier terme négatif ?

4. Combien la suite a-t-elle de termes positifs ?

5. Existe-t-il un entier $n$ tel que $U_n = 0$ ?

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

1. On remplace $U_0$ par $45$ et $r$ par $-4$ :

   $\boxed{U_n = 45 - 4n}$

   $$\displaystyle U_{10} = 45 - 40 = 5$$

   $$\displaystyle U_{20} = 45 - 80 = -35$$

2. On résout :

   $$\displaystyle 45 - 4n > 0$$

   $$\displaystyle 45 > 4n$$

   $$\displaystyle n < \dfrac{45}{4}$$

   Or $\dfrac{45}{4} = 11{,}25$. Les entiers naturels qui conviennent sont $0, 1, 2, \dots, 11$.

3. Le dernier terme positif a pour rang $11$ :

   $\boxed{U_{11} = 45 - 44 = 1}$

   Le premier terme négatif a pour rang $12$ :

   $\boxed{U_{12} = 45 - 48 = -3}$

4. Les rangs vont de $0$ à $11$ :

   $$\displaystyle 11 - 0 + 1 = 12$$

   Il y a $12$ termes positifs.

5. On résout $45 - 4n = 0$ :

   $$\displaystyle n = \dfrac{45}{4}$$

   Ce n'est pas un entier : aucun terme n'est nul. La suite passe directement de $1$ à $-3$.

:::intuition
La raison est négative, donc la suite descend : elle finit toujours par devenir négative.
:::

:::trap
De $0$ à $11$, il y a $12$ entiers et non $11$ : il faut compter le rang $0$.
:::

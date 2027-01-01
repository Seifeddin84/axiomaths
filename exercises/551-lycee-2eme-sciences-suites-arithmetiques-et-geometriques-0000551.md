---
uid: "0000551"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Quatre formules, une seule est juste"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "recherche-d-erreur"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "tester une formule sur les premiers termes"
rung: 4
batch: "2027-01-01-suites-2sc-geometriques"
---

$(U_n)$ est la suite géométrique définie sur $\mathbb{N}$, de premier terme $U_0 = 3$ et de raison $q = 2$. Quatre élèves proposent chacun une formule pour $U_n$ :

- Amine : $3 + 2n$

- Ines : $6^n$

- Youssef : $3 \times 2^n$

- Sarra : $3 \times 2^{n-1}$

1. Calculer $U_1$ et $U_2$.

2. Pour chaque formule, calculer la valeur obtenue pour $n = 0$. Quelles formules peut-on éliminer ?

3. Tester les formules restantes pour $n = 1$. Qui a raison ?

4. Calculer $U_6$.

5. Montrer que, pour tout $n \geq 1$, on a aussi $U_n = U_1 \times 2^{n-1}$.

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de premier terme $U_0$ et de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

1. On multiplie par $2$ à chaque étape :

   $$\displaystyle U_1 = 2 \times 3 = 6$$

   $$\displaystyle U_2 = 2 \times 6 = 12$$

2. On doit trouver $U_0 = 3$.

   Amine : $3 + 2 \times 0 = 3$. La valeur est bonne.

   Ines : $6^0 = 1$. C'est faux, car $1 \neq 3$.

   Youssef : $3 \times 2^0 = 3 \times 1 = 3$. La valeur est bonne.

   Sarra : $3 \times 2^{-1} = \dfrac{3}{2}$. C'est faux, car $\dfrac{3}{2} \neq 3$.

   On élimine les formules d'Ines et de Sarra.

3. On doit trouver $U_1 = 6$.

   Amine : $3 + 2 \times 1 = 5$. C'est faux, car $5 \neq 6$.

   Youssef : $3 \times 2^1 = 6$. La valeur est bonne.

   Il reste la formule de Youssef, et c'est bien celle du rappel avec $U_0 = 3$ et $q = 2$ :

   $\boxed{U_n = 3 \times 2^n}$

4. Pour $n = 6$ :

   $$\displaystyle U_6 = 3 \times 2^6 = 3 \times 64 = 192$$

5. On sait que $U_1 = 6 = 3 \times 2$. Pour $n \geq 1$ :

   $$\displaystyle U_1 \times 2^{n-1} = 3 \times 2 \times 2^{n-1}$$

   Or $2 \times 2^{n-1} = 2^{1 + n - 1} = 2^n$. Donc :

   $$\displaystyle U_1 \times 2^{n-1} = 3 \times 2^n = U_n$$

   Quand on part de $U_1$, l'exposant est $n - 1$ : il y a un pas de moins.

:::intuition
Un test sur les premiers termes peut prouver qu'une formule est fausse, jamais qu'elle est juste ; c'est le cours qui le prouve.
:::

:::trap
$3 \times 2^n$ n'est pas égal à $6^n$ : l'exposant ne porte que sur le $2$.
:::

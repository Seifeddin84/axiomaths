---
uid: "0000593"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Le triangle de Sierpiński"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-geometrique", "aire", "perimetre", "figure", "fractale"]
provenance: "own"
idea: "fractales"
dressing: "nombre, aire et périmètre : trois raisons différentes"
rung: 3
batch: "2027-01-01-suites-2sc-figures"
---

On part d'un triangle équilatéral plein (étape $0$), de côté $8$ cm. À chaque étape, on partage chaque triangle plein en quatre triangles équilatéraux identiques, à l'aide des milieux des côtés, et on enlève celui du centre.

![Quatre étapes du triangle de Sierpinski : à chaque étape, chaque triangle plein est remplacé par trois triangles plus petits.](/exercises/images/593-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000593.png)

On note, à l'étape $n$ : $N_n$ le nombre de triangles pleins, $c_n$ le côté d'un triangle plein en cm, et $P_n$ la somme des périmètres de tous les triangles pleins.

1. Calculer $N_0$, $N_1$, $N_2$ et $c_0$, $c_1$, $c_2$.

2. Montrer que $(N_n)$ et $(c_n)$ sont des suites géométriques, puis les exprimer en fonction de $n$. Combien y a-t-il de triangles pleins à l'étape $5$ ?

3. On note $\mathcal{A}_n$ l'aire totale de la partie pleine à l'étape $n$, et $\mathcal{A}_0 = a$.

   a. Montrer que $\mathcal{A}_{n+1} = \dfrac{3}{4}\,\mathcal{A}_n$, puis exprimer $\mathcal{A}_n$ en fonction de $a$ et de $n$.

   b. Quelle est la première étape où il reste moins de la moitié de l'aire de départ ?

4. Montrer que $P_n = 24 \times \left(\dfrac{3}{2}\right)^n$. Calculer $P_3$.

5. Quand $n$ augmente, comment varient l'aire totale et la somme des périmètres ?

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

1. Chaque triangle plein est remplacé par $3$ triangles pleins de côté deux fois plus petit :

   $$\displaystyle N_0 = 1 \;;\quad N_1 = 3 \;;\quad N_2 = 9$$

   $$\displaystyle c_0 = 8 \;;\quad c_1 = 4 \;;\quad c_2 = 2$$

2. À chaque étape :

   $$\displaystyle N_{n+1} = 3N_n \quad \text{et} \quad c_{n+1} = \dfrac{1}{2}\,c_n$$

   $(N_n)$ est géométrique de raison $3$ et de premier terme $1$ :

   $\boxed{N_n = 3^n}$

   $(c_n)$ est géométrique de raison $\dfrac{1}{2}$ et de premier terme $8$ :

   $\boxed{c_n = 8 \times \left(\dfrac{1}{2}\right)^n}$

   À l'étape $5$ : $N_5 = 3^5 = 243$ triangles pleins.

3.
   a. Chaque triangle plein est partagé en $4$ parties de même aire, et on en garde $3$ :

      $\boxed{\mathcal{A}_{n+1} = \dfrac{3}{4}\,\mathcal{A}_n}$

      Donc $(\mathcal{A}_n)$ est géométrique de raison $\dfrac{3}{4}$ et de premier terme $a$ :

      $\boxed{\mathcal{A}_n = a \times \left(\dfrac{3}{4}\right)^n}$

   b. On calcule les puissances de $\dfrac{3}{4}$ :

      $$\displaystyle \left(\dfrac{3}{4}\right)^2 = \dfrac{9}{16} > \dfrac{1}{2}$$

      $$\displaystyle \left(\dfrac{3}{4}\right)^3 = \dfrac{27}{64} < \dfrac{1}{2}$$

      C'est à partir de l'étape $3$.

4. Un triangle plein de l'étape $n$ a pour périmètre $3c_n$, et il y en a $N_n$ :

   $$\displaystyle P_n = N_n \times 3c_n = 3^n \times 3 \times 8 \times \left(\dfrac{1}{2}\right)^n$$

   $$\displaystyle P_n = 24 \times 3^n \times \left(\dfrac{1}{2}\right)^n$$

   On réunit les deux puissances de même exposant :

   $\boxed{P_n = 24 \times \left(\dfrac{3}{2}\right)^n}$

   $$\displaystyle P_3 = 24 \times \dfrac{27}{8} = 81$$

   La somme des périmètres est $81$ cm à l'étape $3$.

5. L'aire est multipliée par $\dfrac{3}{4} < 1$ à chaque étape : elle **diminue**, en se rapprochant de $0$.

   La somme des périmètres est multipliée par $\dfrac{3}{2} > 1$ : elle **augmente**, et dépasse n'importe quel nombre.

:::intuition
Une aire totale de plus en plus petite, bordée par une longueur de plus en plus grande : tout se lit sur les raisons $\dfrac{3}{4}$ et $\dfrac{3}{2}$.
:::

:::trap
Quand le côté est divisé par $2$, l'aire d'un triangle est divisée par $4$, pas par $2$.
:::

Une autre figure fractale : [exercice n°594](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000594).

---
uid: "0000555"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Partager un carré en deux, encore et encore"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "aire", "modelisation"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "situation géométrique, premier terme de rang 1"
rung: 3
batch: "2027-01-01-suites-2sc-geometriques"
---

Un carré a pour aire $64$ cm$^2$. À l'étape $1$, on le partage en deux parties de même aire et on hachure l'une des deux. À chaque étape suivante, on partage de même la partie **non hachurée** en deux parties de même aire et on hachure l'une des deux. On note $U_n$ l'aire, en cm$^2$, de la partie hachurée à l'étape $n$ ($n \geq 1$).

![Un carré partagé en deux plusieurs fois : les parties hachurées U1, U2, U3 et U4 sont de plus en plus petites.](/exercises/images/555-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000555.png)

1. Calculer $U_1$, $U_2$, $U_3$ et $U_4$.

2. Exprimer $U_{n+1}$ en fonction de $U_n$. En déduire la nature de la suite $(U_n)$, sa raison et son premier terme.

3. Exprimer $U_n$ en fonction de $n$.

4. À quelle étape hachure-t-on une partie d'aire $0{,}5$ cm$^2$ ?

---

## Solution

1. À l'étape $1$, on hachure la moitié du carré :

   $$\displaystyle U_1 = \dfrac{64}{2} = 32$$

   Il reste une partie non hachurée d'aire $32$. À l'étape $2$, on en hachure la moitié :

   $$\displaystyle U_2 = \dfrac{32}{2} = 16$$

   On continue de la même façon :

   $$\displaystyle U_3 = \dfrac{16}{2} = 8$$

   $$\displaystyle U_4 = \dfrac{8}{2} = 4$$

2. À l'étape $n$, les deux parties obtenues ont la même aire : la partie non hachurée a donc aussi pour aire $U_n$.

   À l'étape $n+1$, on hachure la moitié de cette partie :

   $$\displaystyle U_{n+1} = \dfrac{1}{2} \times U_n$$

   Donc $(U_n)$ est une suite géométrique de raison $q = \dfrac{1}{2}$ et de premier terme $U_1 = 32$.

3.
   :::property[Terme général à partir de $U_1$]
   Si $(U_n)$ est géométrique de premier terme $U_1$ et de raison $q$ non nulle, alors pour tout $n \geq 1$ :

   $\boxed{U_n = U_1 \times q^{\,n-1}}$
   :::

   On remplace $U_1$ par $32$ et $q$ par $\dfrac{1}{2}$ :

   $\boxed{U_n = 32 \times \left(\dfrac{1}{2}\right)^{n-1}}$

   Contrôle pour $n = 4$ : $32 \times \left(\dfrac{1}{2}\right)^3 = \dfrac{32}{8} = 4$.

4. On résout $U_n = 0{,}5$, c'est-à-dire $U_n = \dfrac{1}{2}$ :

   $$\displaystyle \dfrac{32}{2^{n-1}} = \dfrac{1}{2}$$

   On fait le produit en croix :

   $$\displaystyle 2^{n-1} = 32 \times 2 = 64$$

   Or $64 = 2^6$, donc $n - 1 = 6$.

   $\boxed{n = 7}$

   On hachure une partie d'aire $0{,}5$ cm$^2$ à l'étape $7$.

   Contrôle : $32 \;;\; 16 \;;\; 8 \;;\; 4 \;;\; 2 \;;\; 1 \;;\; 0{,}5$. C'est bien le septième terme.

:::intuition
Prendre la moitié à chaque étape, c'est multiplier par $\dfrac{1}{2}$ : on reconnaît une suite géométrique.
:::

:::trap
Le premier terme est $U_1$, donc l'exposant est $n - 1$ et non $n$.
:::

---
uid: "0000586"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Produits symétriques dans une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "raison", "symetrie", "puissances"]
provenance: "own"
idea: "termes-symetriques"
dressing: "produit de termes équidistants"
rung: 4
batch: "2027-01-01-suites-2sc-variantes-difficiles"
---

$(U_n)$ est une suite géométrique à termes strictement positifs, de raison $q$.

1. Soit $p$, $s$, $k$ et $m$ quatre entiers naturels tels que $p + s = k + m$. Montrer que $U_p \times U_s = U_k \times U_m$.

2. On suppose désormais que $U_3 \times U_7 = 144$ et $U_2 \times U_{10} = 576$.

   a. Calculer $U_5$ et $U_6$.

   b. En déduire la raison $q$, puis $U_0$.

3. On pose $P = U_0 \times U_1 \times U_2 \times \dots \times U_{10}$. Montrer que $P = 12^{11}$.

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

1. On exprime chaque produit avec $U_0$ et $q$ :

   $$\displaystyle U_p \times U_s = U_0\,q^p \times U_0\,q^s = U_0^2 \times q^{p+s}$$

   $$\displaystyle U_k \times U_m = U_0\,q^k \times U_0\,q^m = U_0^2 \times q^{k+m}$$

   Or $p + s = k + m$. Donc :

   $\boxed{U_p \times U_s = U_k \times U_m}$

2.
   a. On a $3 + 7 = 5 + 5$. D'après la question 1 :

      $$\displaystyle U_5^2 = U_3 \times U_7 = 144$$

      Les termes sont positifs :

      $\boxed{U_5 = 12}$

      De même, $2 + 10 = 6 + 6$ :

      $$\displaystyle U_6^2 = U_2 \times U_{10} = 576$$

      $\boxed{U_6 = 24}$

   b. $U_5$ et $U_6$ sont consécutifs :

      $$\displaystyle q = \dfrac{U_6}{U_5} = \dfrac{24}{12}$$

      $\boxed{q = 2}$

      $$\displaystyle U_0 = \dfrac{U_5}{q^5} = \dfrac{12}{32}$$

      $\boxed{U_0 = \dfrac{3}{8}}$

3. Le produit contient $11$ facteurs, de $U_0$ à $U_{10}$.

   On les groupe par deux, en prenant des rangs dont la somme vaut $10$ :

   $$\displaystyle U_0 \times U_{10} = U_1 \times U_9 = U_2 \times U_8 = U_3 \times U_7 = U_4 \times U_6 = U_5^2$$

   Il y a $5$ groupes, et le terme du milieu $U_5$ reste seul :

   $$\displaystyle P = (U_5^2)^5 \times U_5 = U_5^{10} \times U_5 = U_5^{11}$$

   $\boxed{P = 12^{11}}$

:::intuition
C'est l'astuce de Gauss, avec des produits à la place des sommes : on associe le premier et le dernier.
:::

:::trap
De $0$ à $10$, il y a $11$ rangs : le terme du milieu n'a pas de partenaire.
:::

La même idée avec des sommes : [exercice n°583](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000583).

---
uid: "0000578"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Récurrences géométriques déguisées"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "raison", "relation-de-recurrence", "terme-general"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "isoler le terme suivant pour lire la raison"
rung: 2
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

Les relations suivantes sont vraies pour tout $n \in \mathbb{N}$. Dans chaque cas, montrer que la suite est géométrique, préciser sa raison, exprimer son terme général, puis calculer le terme demandé.

1. $U_0 = 25$ et $5U_{n+1} = 2U_n$ ; calculer $U_3$.

2. $V_0 = 9$ et $V_{n+1} - V_n = V_n$ ; calculer $V_5$.

3. $W_0 = 4$ et $W_{n+1} + W_n = 0$ ; calculer $W_{25}$.

4. $T_0 = 100$ et $T_{n+1} = T_n + 0{,}1\,T_n$ ; calculer $T_2$.

---

## Solution

:::property[Lire la raison]
On transforme l'égalité pour écrire le terme suivant **seul** dans un membre :

$\boxed{U_{n+1} = q \times U_n}$

La raison est le nombre qui multiplie $U_n$. Ensuite, $U_n = U_0 \times q^n$.
:::

1. On divise les deux membres par $5$ :

   $$\displaystyle U_{n+1} = \dfrac{2}{5}\,U_n$$

   La raison est $q = \dfrac{2}{5}$.

   $\boxed{U_n = 25 \times \left(\dfrac{2}{5}\right)^n}$

   $$\displaystyle U_3 = 25 \times \dfrac{8}{125} = \dfrac{8}{5}$$

2. On ajoute $V_n$ aux deux membres :

   $$\displaystyle V_{n+1} = V_n + V_n = 2V_n$$

   La raison est $q = 2$.

   $\boxed{V_n = 9 \times 2^n}$

   $$\displaystyle V_5 = 9 \times 32 = 288$$

3. On retire $W_n$ aux deux membres :

   $$\displaystyle W_{n+1} = -W_n = (-1) \times W_n$$

   La raison est $q = -1$.

   $\boxed{W_n = 4 \times (-1)^n}$

   $25$ est impair, donc $(-1)^{25} = -1$ :

   $$\displaystyle W_{25} = -4$$

4. On met $T_n$ en facteur :

   $$\displaystyle T_{n+1} = (1 + 0{,}1)\,T_n = 1{,}1\,T_n$$

   La raison est $q = 1{,}1$.

   $\boxed{T_n = 100 \times (1{,}1)^n}$

   $$\displaystyle T_2 = 100 \times 1{,}21 = 121$$

:::intuition
Une suite est géométrique dès que $U_{n+1}$ est un multiple fixe de $U_n$, même si l'égalité de départ contient une addition.
:::

:::trap
Dans $T_{n+1} = T_n + 0{,}1\,T_n$, on n'ajoute pas un nombre fixe : ce n'est pas une suite arithmétique, et la raison n'est pas $0{,}1$.
:::

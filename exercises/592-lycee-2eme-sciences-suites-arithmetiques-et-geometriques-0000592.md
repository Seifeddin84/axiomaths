---
uid: "0000592"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Allumettes : carrés et triangles"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-arithmetique", "somme", "nombres-triangulaires", "figure", "modelisation"]
provenance: "own"
idea: "nombres-triangulaires"
dressing: "deux constructions, une seule est arithmétique"
rung: 3
batch: "2027-01-01-suites-2sc-figures"
---

On construit des figures avec des allumettes.

![À gauche, quatre carrés d'allumettes accolés en ligne. À droite, un grand triangle formé de trois étages de petits triangles.](/exercises/images/592-lycee-2eme-sciences-suites-arithmetiques-et-geometriques-0000592.png)

1. Sur la figure 1, on aligne des carrés accolés. On note $A_n$ le nombre d'allumettes nécessaires pour $n$ carrés ($n \geq 1$).

   a. Calculer $A_1$, $A_2$ et $A_3$.

   b. Montrer que $(A_n)$ est arithmétique, puis que $A_n = 3n + 1$.

   c. Combien de carrés peut-on aligner avec $100$ allumettes ?

2. Sur la figure 2, on empile des triangles en étages. L'étage numéro $k$, en partant du haut, contient $k$ triangles posés sur leur base. On note $B_n$ le nombre total d'allumettes pour $n$ étages.

   a. Combien d'allumettes faut-il ajouter pour construire l'étage numéro $k$ ? Calculer $B_1$, $B_2$ et $B_3$.

   b. La suite $(B_n)$ est-elle arithmétique ?

   c. Montrer que $B_n = \dfrac{3n(n+1)}{2}$.

   d. Combien d'étages peut-on construire avec $200$ allumettes ? Combien en reste-t-il ?

---

## Solution

:::property[Somme de termes consécutifs d'une suite arithmétique]
Pour $N$ termes, de premier terme $a$ et de dernier terme $b$ :

$\boxed{S = N \times \dfrac{a + b}{2}}$

En particulier : $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
:::

1.
   a. Le premier carré demande $4$ allumettes. Chaque nouveau carré partage un côté avec le précédent : il en demande $3$.

      $$\displaystyle A_1 = 4$$

      $$\displaystyle A_2 = 4 + 3 = 7$$

      $$\displaystyle A_3 = 7 + 3 = 10$$

   b. On ajoute toujours $3$ allumettes :

      $$\displaystyle A_{n+1} = A_n + 3$$

      $(A_n)$ est arithmétique de raison $3$ et de premier terme $A_1 = 4$ :

      $$\displaystyle A_n = 4 + (n - 1) \times 3 = 4 + 3n - 3$$

      $\boxed{A_n = 3n + 1}$

   c. On résout $3n + 1 \leq 100$ :

      $$\displaystyle 3n \leq 99$$

      $$\displaystyle n \leq 33$$

      On peut aligner $33$ carrés, et on utilise exactement $100$ allumettes.

2.
   a. L'étage numéro $k$ contient $k$ triangles posés sur leur base. Ils n'ont aucun côté commun : il faut $3k$ allumettes. Les triangles retournés se forment tout seuls.

      $$\displaystyle B_1 = 3$$

      $$\displaystyle B_2 = 3 + 6 = 9$$

      $$\displaystyle B_3 = 9 + 9 = 18$$

   b. On compare : $B_1 + B_3 = 21$ et $2B_2 = 18$.

      Comme $21 \neq 18$, la suite $(B_n)$ **n'est pas** arithmétique.

   c. On additionne les allumettes de tous les étages :

      $$\displaystyle B_n = 3 + 6 + 9 + \dots + 3n$$

      On met $3$ en facteur :

      $$\displaystyle B_n = 3\,(1 + 2 + 3 + \dots + n) = 3 \times \dfrac{n(n+1)}{2}$$

      $\boxed{B_n = \dfrac{3n(n+1)}{2}}$

   d. On cherche le plus grand entier $n$ tel que $B_n \leq 200$. On essaie :

      $$\displaystyle B_{11} = \dfrac{3 \times 11 \times 12}{2} = 198$$

      $$\displaystyle B_{12} = \dfrac{3 \times 12 \times 13}{2} = 234$$

      On peut construire $11$ étages, et il reste $200 - 198 = 2$ allumettes.

:::intuition
Si l'ajout est constant, la suite est arithmétique ; si l'ajout augmente lui-même régulièrement, c'est le total d'une suite arithmétique.
:::

:::trap
Pour les carrés accolés, $n$ carrés ne demandent pas $4n$ allumettes : les côtés communs ne comptent qu'une fois.
:::

Le même calcul avec des points : [exercice n°589](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000589).

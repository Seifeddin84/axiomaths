---
uid: "0000558"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Prouver qu'une suite n'est pas arithmétique avec trois termes"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "montrer-non-arithmetique", "trois-termes-consecutifs"]
provenance: "own"
idea: "trois-termes-consecutifs"
dressing: "le test utilisé comme contre-exemple, et sa limite"
rung: 4
batch: "2027-01-01-suites-2sc-trois-termes"
---

1. Soit $(U_n)$ une suite arithmétique de raison $r$. Exprimer $U_0$ et $U_2$ en fonction de $U_1$ et de $r$, puis montrer que $U_0 + U_2 = 2U_1$.

2. Pour chacune des suites suivantes, calculer les termes de rang $0$, $1$ et $2$, puis montrer que la suite n'est pas arithmétique.

   a. $A_n = n^2 + 1$

   b. $B_n = 2^n$

   c. $C_n = \dfrac{12}{n + 1}$

3. Soit $(T_n)$ la suite définie sur $\mathbb{N}$ par $T_n = n(n-1)(n-2) + 2n$.

   a. Calculer $T_0$, $T_1$, $T_2$ et $T_3$.

   b. Comparer $T_0 + T_2$ et $2T_1$. Peut-on en déduire que la suite $(T_n)$ est arithmétique ?

   c. Comparer $T_1 + T_3$ et $2T_2$. Conclure.

---

## Solution

1. Pour avancer d'un rang, on ajoute $r$. Pour reculer d'un rang, on retire $r$.

   $$\displaystyle U_2 = U_1 + r$$

   $$\displaystyle U_0 = U_1 - r$$

   On additionne :

   $$\displaystyle U_0 + U_2 = (U_1 - r) + (U_1 + r)$$

   Les termes $-r$ et $+r$ se simplifient :

   $\boxed{U_0 + U_2 = 2U_1}$

2.
   :::property[Montrer qu'une suite n'est pas arithmétique]
   Dans une suite arithmétique, trois termes consécutifs $A$, $B$, $C$ vérifient **toujours** $A + C = 2B$.

   Donc, si trois termes consécutifs vérifient

   $\boxed{A + C \neq 2B}$

   alors la suite **n'est pas** arithmétique.
   :::

   a. Les trois premiers termes sont :

      $$\displaystyle A_0 = 0^2 + 1 = 1$$

      $$\displaystyle A_1 = 1^2 + 1 = 2$$

      $$\displaystyle A_2 = 2^2 + 1 = 5$$

      On compare :

      $$\displaystyle A_0 + A_2 = 1 + 5 = 6$$

      $$\displaystyle 2A_1 = 2 \times 2 = 4$$

      Comme $6 \neq 4$, la suite $(A_n)$ n'est pas arithmétique.

   b. Les trois premiers termes sont :

      $$\displaystyle B_0 = 2^0 = 1$$

      $$\displaystyle B_1 = 2^1 = 2$$

      $$\displaystyle B_2 = 2^2 = 4$$

      On compare :

      $$\displaystyle B_0 + B_2 = 1 + 4 = 5$$

      $$\displaystyle 2B_1 = 2 \times 2 = 4$$

      Comme $5 \neq 4$, la suite $(B_n)$ n'est pas arithmétique.

   c. Les trois premiers termes sont :

      $$\displaystyle C_0 = \dfrac{12}{0 + 1} = 12$$

      $$\displaystyle C_1 = \dfrac{12}{1 + 1} = 6$$

      $$\displaystyle C_2 = \dfrac{12}{2 + 1} = 4$$

      On compare :

      $$\displaystyle C_0 + C_2 = 12 + 4 = 16$$

      $$\displaystyle 2C_1 = 2 \times 6 = 12$$

      Comme $16 \neq 12$, la suite $(C_n)$ n'est pas arithmétique.

3.
   a. On remplace $n$ par $0$, $1$, $2$ et $3$ :

      $$\displaystyle T_0 = 0 \times (-1) \times (-2) + 2 \times 0 = 0$$

      $$\displaystyle T_1 = 1 \times 0 \times (-1) + 2 \times 1 = 2$$

      $$\displaystyle T_2 = 2 \times 1 \times 0 + 2 \times 2 = 4$$

      $$\displaystyle T_3 = 3 \times 2 \times 1 + 2 \times 3 = 6 + 6 = 12$$

   b. On compare :

      $$\displaystyle T_0 + T_2 = 0 + 4 = 4$$

      $$\displaystyle 2T_1 = 2 \times 2 = 4$$

      Les deux résultats sont égaux.

      Mais on **ne peut pas** en déduire que la suite est arithmétique : on n'a testé que trois termes, et il y en a une infinité.

   c. On compare :

      $$\displaystyle T_1 + T_3 = 2 + 12 = 14$$

      $$\displaystyle 2T_2 = 2 \times 4 = 8$$

      Comme $14 \neq 8$, la suite $(T_n)$ **n'est pas** arithmétique.

:::intuition
$A + C \neq 2B$ pour trois termes consécutifs suffit pour dire NON ; une égalité sur trois termes ne suffit jamais pour dire OUI.
:::

:::trap
Pour prouver qu'une suite est arithmétique, il faut montrer que $U_{n+1} - U_n$ est constant **pour tout** $n$.
:::

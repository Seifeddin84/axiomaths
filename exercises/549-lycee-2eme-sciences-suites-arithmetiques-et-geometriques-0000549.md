---
uid: "0000549"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Reconnaître une suite géométrique à son terme général"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "raison", "puissances"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "faire apparaître le facteur constant"
rung: 1
batch: "2027-01-01-suites-2sc-geometriques"
---

Les suites suivantes sont définies pour tout $n \in \mathbb{N}$. Pour chacune, écrire le terme suivant sous la forme (un nombre) $\times$ (le terme de rang $n$), puis en déduire que la suite est géométrique. Préciser la raison et le terme de rang $0$.

1. $U_n = 5 \times 2^n$

2. $V_n = \left(\dfrac{1}{3}\right)^n$

3. $W_n = \dfrac{4^n}{7}$

4. $T_n = 2 \times 3^{n+1}$

---

## Solution

:::property[Montrer qu'une suite est géométrique]
On écrit $U_{n+1}$ et on fait apparaître $U_n$.

Si $U_{n+1} = q \times U_n$ avec un nombre $q$ qui **ne dépend pas de** $n$, alors $(U_n)$ est géométrique de raison $q$.
:::

:::property[Puissances]
Pour tout réel $a$ non nul et tout $n \in \mathbb{N}$ :

$\boxed{a^{n+1} = a^n \times a}$

En particulier, $a^0 = 1$.
:::

1. On remplace $n$ par $n+1$ :

   $$\displaystyle U_{n+1} = 5 \times 2^{n+1} = 5 \times 2^n \times 2$$

   On reconnaît $U_n = 5 \times 2^n$ :

   $$\displaystyle U_{n+1} = 2 \times U_n$$

   $(U_n)$ est géométrique de raison $q = 2$.

   $$\displaystyle U_0 = 5 \times 2^0 = 5 \times 1 = 5$$

2. On remplace $n$ par $n+1$ :

   $$\displaystyle V_{n+1} = \left(\dfrac{1}{3}\right)^{n+1} = \left(\dfrac{1}{3}\right)^n \times \dfrac{1}{3}$$

   On reconnaît $V_n$ :

   $$\displaystyle V_{n+1} = \dfrac{1}{3} \times V_n$$

   $(V_n)$ est géométrique de raison $q = \dfrac{1}{3}$.

   $$\displaystyle V_0 = \left(\dfrac{1}{3}\right)^0 = 1$$

3. On remplace $n$ par $n+1$ :

   $$\displaystyle W_{n+1} = \dfrac{4^{n+1}}{7} = \dfrac{4^n \times 4}{7} = 4 \times \dfrac{4^n}{7}$$

   On reconnaît $W_n$ :

   $$\displaystyle W_{n+1} = 4 \times W_n$$

   $(W_n)$ est géométrique de raison $q = 4$.

   $$\displaystyle W_0 = \dfrac{4^0}{7} = \dfrac{1}{7}$$

4. On remplace $n$ par $n+1$ :

   $$\displaystyle T_{n+1} = 2 \times 3^{(n+1)+1} = 2 \times 3^{n+2} = 2 \times 3^{n+1} \times 3$$

   On reconnaît $T_n = 2 \times 3^{n+1}$ :

   $$\displaystyle T_{n+1} = 3 \times T_n$$

   $(T_n)$ est géométrique de raison $q = 3$.

   $$\displaystyle T_0 = 2 \times 3^{0+1} = 2 \times 3 = 6$$

:::intuition
Quand $U_n = a \times q^n$, la suite est géométrique : la raison est $q$ (le nombre qui porte l'exposant $n$) et $U_0 = a$.
:::

:::trap
Dans $T_n = 2 \times 3^{n+1}$, le nombre $2$ n'est pas $T_0$ : l'exposant est $n+1$, et $T_0 = 6$.
:::

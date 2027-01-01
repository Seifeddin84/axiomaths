---
uid: "0000539"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Reconnaître une suite arithmétique à son terme général"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "raison"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "calculer la différence de deux termes consécutifs"
rung: 1
batch: "2027-01-01-suites-2sc-arithmetiques"
---

Les suites suivantes sont définies pour tout $n \in \mathbb{N}$. Pour chacune, exprimer le terme suivant en fonction de $n$, calculer la différence entre le terme suivant et le terme de rang $n$, puis en déduire que la suite est arithmétique. Préciser la raison et le terme de rang $0$.

1. $U_n = 3n + 5$

2. $V_n = 7 - 2n$

3. $W_n = \dfrac{n + 4}{2}$

4. $T_n = 4(n - 1) + 3$

---

## Solution

:::property[Montrer qu'une suite est arithmétique]
On calcule $U_{n+1} - U_n$.

Si le résultat est un nombre $r$ qui **ne dépend pas de** $n$, alors $(U_n)$ est arithmétique de raison $r$.
:::

:::property[Terme de rang n+1]
Pour écrire $U_{n+1}$, on remplace $n$ par $(n+1)$ partout dans la formule, **avec des parenthèses**.
:::

1. On remplace $n$ par $(n+1)$ :

   $$\displaystyle U_{n+1} = 3(n+1) + 5 = 3n + 3 + 5 = 3n + 8$$

   On calcule la différence :

   $$\displaystyle U_{n+1} - U_n = (3n + 8) - (3n + 5) = 3$$

   Le résultat ne dépend pas de $n$ : $(U_n)$ est arithmétique de raison $r = 3$.

   $$\displaystyle U_0 = 3 \times 0 + 5 = 5$$

2. On remplace $n$ par $(n+1)$ :

   $$\displaystyle V_{n+1} = 7 - 2(n+1) = 7 - 2n - 2 = 5 - 2n$$

   On calcule la différence :

   $$\displaystyle V_{n+1} - V_n = (5 - 2n) - (7 - 2n) = 5 - 2n - 7 + 2n = -2$$

   $(V_n)$ est arithmétique de raison $r = -2$.

   $$\displaystyle V_0 = 7 - 2 \times 0 = 7$$

3. On remplace $n$ par $(n+1)$ :

   $$\displaystyle W_{n+1} = \dfrac{(n+1) + 4}{2} = \dfrac{n + 5}{2}$$

   On calcule la différence :

   $$\displaystyle W_{n+1} - W_n = \dfrac{n + 5}{2} - \dfrac{n + 4}{2} = \dfrac{n + 5 - n - 4}{2} = \dfrac{1}{2}$$

   $(W_n)$ est arithmétique de raison $r = \dfrac{1}{2}$.

   $$\displaystyle W_0 = \dfrac{0 + 4}{2} = 2$$

4. On développe d'abord :

   $$\displaystyle T_n = 4(n-1) + 3 = 4n - 4 + 3 = 4n - 1$$

   On remplace $n$ par $(n+1)$ :

   $$\displaystyle T_{n+1} = 4(n+1) - 1 = 4n + 4 - 1 = 4n + 3$$

   On calcule la différence :

   $$\displaystyle T_{n+1} - T_n = (4n + 3) - (4n - 1) = 4n + 3 - 4n + 1 = 4$$

   $(T_n)$ est arithmétique de raison $r = 4$.

   $$\displaystyle T_0 = 4 \times 0 - 1 = -1$$

:::intuition
Quand $U_n = a\,n + b$, la suite est arithmétique : la raison est $a$ (le nombre qui multiplie $n$) et $U_0 = b$.
:::

:::trap
Dans $T_n = 4(n-1) + 3$, le nombre $3$ n'est pas $T_0$ : c'est $T_1$. Il faut développer, ou remplacer $n$ par $0$.
:::

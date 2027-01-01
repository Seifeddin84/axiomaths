---
uid: "0000546"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Synthèse : une suite non arithmétique, puis une suite arithmétique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "montrer-non-arithmetique", "terme-general", "synthese"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "contre-exemple, puis preuve pour tout n"
rung: 5
batch: "2027-01-01-suites-2sc-arithmetiques"
---

On considère la suite $(U_n)$ définie sur $\mathbb{N}$ par $U_n = n^2 + 2n$.

1. Calculer $U_0$, $U_1$, $U_2$ et $U_3$.

2. Calculer $U_1 - U_0$ et $U_2 - U_1$. En déduire que la suite $(U_n)$ n'est pas arithmétique.

3. Pour tout $n \in \mathbb{N}$, on pose $V_n = U_{n+1} - U_n$.

   a. Calculer $V_0$, $V_1$ et $V_2$.

   b. Montrer que $V_n = 2n + 3$ pour tout $n \in \mathbb{N}$.

   c. Montrer que la suite $(V_n)$ est arithmétique. Préciser sa raison et son premier terme.

4. Calculer $V_{10}$, puis vérifier le résultat en calculant $U_{11} - U_{10}$.

---

## Solution

:::property[Montrer qu'une suite n'est pas arithmétique]
Il suffit de trouver deux différences de termes consécutifs qui sont **différentes**, par exemple :

$\boxed{U_1 - U_0 \neq U_2 - U_1}$
:::

:::property[Montrer qu'une suite est arithmétique]
Il faut montrer que $V_{n+1} - V_n$ est un nombre qui ne dépend pas de $n$, et cela **pour tout** $n \in \mathbb{N}$. Ce nombre est la raison.
:::

1. On remplace $n$ par $0$, $1$, $2$ et $3$ :

   $$\displaystyle U_0 = 0^2 + 2 \times 0 = 0$$

   $$\displaystyle U_1 = 1^2 + 2 \times 1 = 3$$

   $$\displaystyle U_2 = 2^2 + 2 \times 2 = 8$$

   $$\displaystyle U_3 = 3^2 + 2 \times 3 = 15$$

2. On calcule les deux différences :

   $$\displaystyle U_1 - U_0 = 3 - 0 = 3$$

   $$\displaystyle U_2 - U_1 = 8 - 3 = 5$$

   Comme $3 \neq 5$, on n'ajoute pas toujours le même nombre.

   Donc $(U_n)$ **n'est pas** arithmétique.

3.
   a. On utilise les valeurs de la question 1 :

      $$\displaystyle V_0 = U_1 - U_0 = 3 - 0 = 3$$

      $$\displaystyle V_1 = U_2 - U_1 = 8 - 3 = 5$$

      $$\displaystyle V_2 = U_3 - U_2 = 15 - 8 = 7$$

   b. On remplace $n$ par $(n+1)$ dans $U_n = n^2 + 2n$ :

      $$\displaystyle U_{n+1} = (n+1)^2 + 2(n+1)$$

      $$\displaystyle U_{n+1} = n^2 + 2n + 1 + 2n + 2$$

      $$\displaystyle U_{n+1} = n^2 + 4n + 3$$

      On calcule la différence :

      $$\displaystyle V_n = U_{n+1} - U_n = (n^2 + 4n + 3) - (n^2 + 2n)$$

      $$\displaystyle V_n = n^2 + 4n + 3 - n^2 - 2n$$

      $\boxed{V_n = 2n + 3}$

      Contrôle : pour $n = 0, 1, 2$, on retrouve $3$, $5$ et $7$.

   c. On remplace $n$ par $(n+1)$ dans $V_n = 2n + 3$ :

      $$\displaystyle V_{n+1} = 2(n+1) + 3 = 2n + 5$$

      On calcule la différence :

      $$\displaystyle V_{n+1} - V_n = (2n + 5) - (2n + 3) = 2$$

      Le résultat ne dépend pas de $n$.

      Donc $(V_n)$ est arithmétique de raison $r = 2$ et de premier terme $V_0 = 3$.

4. Avec la formule $V_n = 2n + 3$ :

   $$\displaystyle V_{10} = 2 \times 10 + 3 = 23$$

   Avec la suite $(U_n)$ :

   $$\displaystyle U_{10} = 10^2 + 2 \times 10 = 120$$

   $$\displaystyle U_{11} = 11^2 + 2 \times 11 = 121 + 22 = 143$$

   $$\displaystyle U_{11} - U_{10} = 143 - 120 = 23$$

   On retrouve bien la même valeur.

:::intuition
Pour dire NON, un seul contre-exemple suffit ; pour dire OUI, il faut une preuve valable pour tout $n$.
:::

:::trap
Constater que $3$, $5$, $7$ augmentent de $2$ ne prouve pas que $(V_n)$ est arithmétique : trois termes ne suffisent pas, il faut calculer $V_{n+1} - V_n$.
:::

---
uid: "0000556"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Synthèse : une suite non géométrique, puis une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "montrer-non-geometrique", "suite-auxiliaire", "synthese"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "contre-exemple, puis preuve avec une suite auxiliaire donnée"
rung: 5
batch: "2027-01-01-suites-2sc-geometriques"
---

On considère la suite $(U_n)$ définie par $U_0 = 2$ et $U_{n+1} = 3U_n - 2$ pour tout $n \in \mathbb{N}$.

1. Calculer $U_1$, $U_2$ et $U_3$.

2.
   a. Calculer $\dfrac{U_1}{U_0}$ et $\dfrac{U_2}{U_1}$. En déduire que la suite $(U_n)$ n'est pas géométrique.

   b. Montrer que la suite $(U_n)$ n'est pas arithmétique non plus.

3. Pour tout $n \in \mathbb{N}$, on pose $V_n = U_n - 1$.

   a. Calculer $V_0$, $V_1$ et $V_2$.

   b. Montrer que $V_{n+1} = 3V_n$ pour tout $n \in \mathbb{N}$. Que peut-on en déduire ?

   c. Exprimer $V_n$ en fonction de $n$.

4. En déduire que $U_n = 3^n + 1$ pour tout $n \in \mathbb{N}$, puis vérifier cette formule pour $n = 3$.

---

## Solution

:::property[Montrer qu'une suite n'est pas géométrique]
Pour une suite de termes non nuls, il suffit de trouver deux quotients de termes consécutifs qui sont **différents**, par exemple :

$\boxed{\dfrac{U_1}{U_0} \neq \dfrac{U_2}{U_1}}$
:::

:::property[Montrer qu'une suite est géométrique]
Il faut montrer que $V_{n+1} = q \times V_n$ **pour tout** $n \in \mathbb{N}$, avec un nombre $q$ qui ne dépend pas de $n$.
:::

1. On utilise $U_{n+1} = 3U_n - 2$ :

   $$\displaystyle U_1 = 3U_0 - 2 = 3 \times 2 - 2 = 4$$

   $$\displaystyle U_2 = 3U_1 - 2 = 3 \times 4 - 2 = 10$$

   $$\displaystyle U_3 = 3U_2 - 2 = 3 \times 10 - 2 = 28$$

2.
   a. On calcule les deux quotients :

      $$\displaystyle \dfrac{U_1}{U_0} = \dfrac{4}{2} = 2$$

      $$\displaystyle \dfrac{U_2}{U_1} = \dfrac{10}{4} = \dfrac{5}{2}$$

      Comme $2 \neq \dfrac{5}{2}$, on ne multiplie pas toujours par le même nombre.

      Donc $(U_n)$ **n'est pas** géométrique.

   b. On calcule deux différences de termes consécutifs :

      $$\displaystyle U_1 - U_0 = 4 - 2 = 2$$

      $$\displaystyle U_2 - U_1 = 10 - 4 = 6$$

      Comme $2 \neq 6$, on n'ajoute pas toujours le même nombre.

      Donc $(U_n)$ **n'est pas** arithmétique.

3.
   a. On retire $1$ à chaque terme de $(U_n)$ :

      $$\displaystyle V_0 = U_0 - 1 = 2 - 1 = 1$$

      $$\displaystyle V_1 = U_1 - 1 = 4 - 1 = 3$$

      $$\displaystyle V_2 = U_2 - 1 = 10 - 1 = 9$$

   b. On part de la définition de $V_n$, au rang $n+1$ :

      $$\displaystyle V_{n+1} = U_{n+1} - 1$$

      On remplace $U_{n+1}$ par $3U_n - 2$ :

      $$\displaystyle V_{n+1} = 3U_n - 2 - 1 = 3U_n - 3$$

      On met $3$ en facteur :

      $$\displaystyle V_{n+1} = 3(U_n - 1)$$

      Or $U_n - 1 = V_n$. Donc :

      $\boxed{V_{n+1} = 3V_n}$

      La suite $(V_n)$ est géométrique de raison $q = 3$ et de premier terme $V_0 = 1$.

   c. On utilise $V_n = V_0 \times q^n$ :

      $$\displaystyle V_n = 1 \times 3^n$$

      $\boxed{V_n = 3^n}$

4. De $V_n = U_n - 1$, on tire $U_n = V_n + 1$. Donc :

   $\boxed{U_n = 3^n + 1}$

   Vérification pour $n = 3$ : $3^3 + 1 = 27 + 1 = 28$. C'est bien la valeur de $U_3$ trouvée à la question 1.

:::intuition
$(U_n)$ n'est ni arithmétique ni géométrique, mais en retirant $1$ à chaque terme on obtient une suite géométrique, que l'on sait étudier.
:::

:::trap
Constater que $1$, $3$, $9$ sont multipliés par $3$ ne prouve pas que $(V_n)$ est géométrique : il faut montrer $V_{n+1} = 3V_n$ pour tout $n$.
:::

---
uid: "0000559"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Synthèse : retirer n² pour trouver une suite arithmétique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-arithmetique", "suite-auxiliaire", "terme-general", "synthese"]
provenance: "own"
idea: "suite-auxiliaire"
dressing: "suite auxiliaire arithmétique obtenue par soustraction"
rung: 3
batch: "2027-01-01-suites-2sc-trois-termes"
---

On considère la suite $(U_n)$ définie par $U_0 = 1$ et $U_{n+1} = U_n + 2n + 4$ pour tout $n \in \mathbb{N}$.

1. Calculer $U_1$ et $U_2$.

2.
   a. Comparer $U_0 + U_2$ et $2U_1$. Que peut-on en déduire ?

   b. Comparer $U_0 \times U_2$ et $U_1^2$. Que peut-on en déduire ?

3. Pour tout $n \in \mathbb{N}$, on pose $V_n = U_n - n^2$.

   a. Montrer que $(V_n)$ est une suite arithmétique de raison $3$. Préciser $V_0$.

   b. Exprimer $V_n$ en fonction de $n$.

4. En déduire que $U_n = n^2 + 3n + 1$ pour tout $n \in \mathbb{N}$, puis calculer $U_{10}$.

---

## Solution

:::property[Ni arithmétique, ni géométrique]
Soit $A$, $B$, $C$ trois termes consécutifs d'une suite.

Si $A + C \neq 2B$, la suite n'est pas arithmétique.

Si $A \times C \neq B^2$, la suite n'est pas géométrique. En effet, dans une suite géométrique, $B = qA$ et $C = qB$, donc $A \times C = A \times qB = qA \times B = B^2$.
:::

:::property[Suite arithmétique]
Si $V_{n+1} - V_n = r$ pour tout $n \in \mathbb{N}$, avec $r$ constant, alors $(V_n)$ est arithmétique de raison $r$ et :

$\boxed{V_n = V_0 + n\,r}$
:::

1. On remplace $n$ par $0$, puis par $1$, dans $U_{n+1} = U_n + 2n + 4$ :

   $$\displaystyle U_1 = U_0 + 2 \times 0 + 4 = 1 + 0 + 4 = 5$$

   $$\displaystyle U_2 = U_1 + 2 \times 1 + 4 = 5 + 2 + 4 = 11$$

2.
   a. On calcule :

      $$\displaystyle U_0 + U_2 = 1 + 11 = 12$$

      $$\displaystyle 2U_1 = 2 \times 5 = 10$$

      Comme $12 \neq 10$, la suite $(U_n)$ **n'est pas** arithmétique.

   b. On calcule :

      $$\displaystyle U_0 \times U_2 = 1 \times 11 = 11$$

      $$\displaystyle U_1^2 = 5^2 = 25$$

      Comme $11 \neq 25$, la suite $(U_n)$ **n'est pas** géométrique.

3.
   a. On écrit $V_{n+1}$ en remplaçant $n$ par $(n+1)$ partout :

      $$\displaystyle V_{n+1} = U_{n+1} - (n+1)^2$$

      On remplace $U_{n+1}$ par $U_n + 2n + 4$ et on développe $(n+1)^2$ :

      $$\displaystyle V_{n+1} = U_n + 2n + 4 - (n^2 + 2n + 1)$$

      $$\displaystyle V_{n+1} = U_n + 2n + 4 - n^2 - 2n - 1$$

      $$\displaystyle V_{n+1} = U_n - n^2 + 3$$

      Or $U_n - n^2 = V_n$. Donc :

      $\boxed{V_{n+1} = V_n + 3}$

      $(V_n)$ est arithmétique de raison $r = 3$.

      $$\displaystyle V_0 = U_0 - 0^2 = 1$$

   b. On utilise $V_n = V_0 + n\,r$ :

      $\boxed{V_n = 1 + 3n}$

4. De $V_n = U_n - n^2$, on tire $U_n = V_n + n^2$. Donc :

   $\boxed{U_n = n^2 + 3n + 1}$

   Contrôle : pour $n = 2$, $4 + 6 + 1 = 11$. C'est bien $U_2$.

   Pour $n = 10$ :

   $$\displaystyle U_{10} = 10^2 + 3 \times 10 + 1 = 100 + 30 + 1 = 131$$

:::intuition
On trouve d'abord le terme général de la suite simple $(V_n)$, puis on revient à $(U_n)$ avec l'égalité $U_n = V_n + n^2$.
:::

:::trap
$V_{n+1} = U_{n+1} - (n+1)^2$, et non $U_{n+1} - n^2$ : il faut remplacer $n$ par $n+1$ **partout**.
:::

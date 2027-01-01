---
uid: "0000588"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Trouver soi-même la suite auxiliaire"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "suite-auxiliaire", "suite-geometrique", "point-fixe", "terme-general"]
provenance: "own"
idea: "suite-auxiliaire"
dressing: "la constante à retirer n'est pas donnée"
rung: 4
batch: "2027-01-01-suites-2sc-variantes-difficiles"
---

1. On considère la suite $(U_n)$ définie par $U_0 = 10$ et $U_{n+1} = \dfrac{1}{2}\,U_n + 3$ pour tout $n \in \mathbb{N}$. On cherche un réel $c$ tel que la suite de terme général $V_n = U_n - c$ soit géométrique.

   a. Montrer que $V_{n+1} = \dfrac{1}{2}\,V_n + 3 - \dfrac{c}{2}$.

   b. Pour quelle valeur de $c$ a-t-on $V_{n+1} = \dfrac{1}{2}\,V_n$ pour tout $n \in \mathbb{N}$ ?

   c. Vérifier que cette valeur est la solution de l'équation $x = \dfrac{1}{2}\,x + 3$.

   d. En déduire $U_n$ en fonction de $n$.

2. Utiliser la même méthode pour exprimer $W_n$ en fonction de $n$, sachant que $W_0 = 1$ et $W_{n+1} = 3W_n - 4$.

3. Un élève essaie cette méthode avec $X_0 = 2$ et $X_{n+1} = X_n + 5$. Quelle équation obtient-il ? Que se passe-t-il, et pourquoi ?

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

1.
   a. On écrit $V_{n+1}$ :

      $$\displaystyle V_{n+1} = U_{n+1} - c = \dfrac{1}{2}\,U_n + 3 - c$$

      Or $U_n = V_n + c$. On remplace :

      $$\displaystyle V_{n+1} = \dfrac{1}{2}\,(V_n + c) + 3 - c$$

      $$\displaystyle V_{n+1} = \dfrac{1}{2}\,V_n + \dfrac{c}{2} + 3 - c$$

      $\boxed{V_{n+1} = \dfrac{1}{2}\,V_n + 3 - \dfrac{c}{2}}$

   b. Il faut que le nombre en trop soit nul :

      $$\displaystyle 3 - \dfrac{c}{2} = 0$$

      $$\displaystyle \dfrac{c}{2} = 3$$

      $\boxed{c = 6}$

   c. On résout l'équation :

      $$\displaystyle x = \dfrac{1}{2}\,x + 3$$

      $$\displaystyle x - \dfrac{1}{2}\,x = 3$$

      $$\displaystyle \dfrac{1}{2}\,x = 3$$

      $$\displaystyle x = 6$$

      C'est bien la valeur de $c$.

   d. $(V_n)$ est géométrique de raison $\dfrac{1}{2}$ et de premier terme $V_0 = 10 - 6 = 4$ :

      $$\displaystyle V_n = 4 \times \left(\dfrac{1}{2}\right)^n$$

      Comme $U_n = V_n + 6$ :

      $\boxed{U_n = 6 + 4 \times \left(\dfrac{1}{2}\right)^n}$

2. On résout l'équation $x = 3x - 4$ :

   $$\displaystyle 2x = 4$$

   $$\displaystyle x = 2$$

   On pose $V'_n = W_n - 2$ :

   $$\displaystyle V'_{n+1} = W_{n+1} - 2 = 3W_n - 4 - 2 = 3W_n - 6$$

   $$\displaystyle V'_{n+1} = 3(W_n - 2) = 3V'_n$$

   $(V'_n)$ est géométrique de raison $3$ et de premier terme $V'_0 = 1 - 2 = -1$ :

   $$\displaystyle V'_n = -3^n$$

   Comme $W_n = V'_n + 2$ :

   $\boxed{W_n = 2 - 3^n}$

   Contrôle : $W_1 = 3 \times 1 - 4 = -1$ et $2 - 3^1 = -1$.

3. L'équation est :

   $$\displaystyle x = x + 5$$

   $$\displaystyle 0 = 5$$

   Elle n'a **aucune** solution : la méthode échoue.

   C'est normal : $(X_n)$ est une suite arithmétique de raison $5$. On a directement :

   $\boxed{X_n = 2 + 5n}$

:::intuition
La bonne constante est le nombre qui ne bouge pas : si un terme valait $6$, tous les suivants vaudraient $6$. La suite $(V_n)$ mesure l'écart à ce nombre.
:::

:::trap
Cette équation sert à **trouver** $c$ ; il faut ensuite démontrer que $(V_n)$ est géométrique.
:::

La même suite, avec la suite auxiliaire donnée : [exercice n°561](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000561).

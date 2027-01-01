---
uid: "0000585"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Pour quelles valeurs de m la suite est-elle arithmétique ?"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-arithmetique", "parametre", "terme-general", "montrer-arithmetique"]
provenance: "own"
dressing: "discussion suivant un paramètre"
rung: 3
batch: "2027-01-01-suites-2sc-variantes-difficiles"
---

Soit $m$ un réel. On considère la suite $(U_n)$ définie sur $\mathbb{N}$ par $U_n = (m^2 - 4)\,n^2 + (m + 1)\,n + 3$.

1. Calculer $U_0$, $U_1$ et $U_2$ en fonction de $m$.

2. Montrer que si $(U_n)$ est arithmétique, alors $m^2 - 4 = 0$.

3. Réciproquement, pour chacune des valeurs de $m$ trouvées, montrer que $(U_n)$ est arithmétique. Préciser la raison, puis calculer $U_{10}$.

4. On prend $m = 3$. Calculer $U_0$, $U_1$ et $U_2$, puis vérifier que la suite n'est pas arithmétique.

---

## Solution

:::property[Trois termes consécutifs]
Si $(U_n)$ est arithmétique, alors $\boxed{U_0 + U_2 = 2U_1}$
:::

1. On remplace $n$ par $0$, $1$ et $2$ :

   $$\displaystyle U_0 = 3$$

   $$\displaystyle U_1 = (m^2 - 4) + (m + 1) + 3 = m^2 + m$$

   $$\displaystyle U_2 = 4(m^2 - 4) + 2(m + 1) + 3 = 4m^2 + 2m - 11$$

2. Si $(U_n)$ est arithmétique, alors $U_0 + U_2 = 2U_1$ :

   $$\displaystyle 3 + 4m^2 + 2m - 11 = 2(m^2 + m)$$

   $$\displaystyle 4m^2 + 2m - 8 = 2m^2 + 2m$$

   $$\displaystyle 2m^2 - 8 = 0$$

   On divise par $2$ :

   $\boxed{m^2 - 4 = 0}$

3. On résout $m^2 = 4$ : $m = 2$ ou $m = -2$.

   Dans les deux cas, le terme en $n^2$ disparaît : $U_n = (m + 1)\,n + 3$.

   Si $m = 2$ :

   $$\displaystyle U_n = 3n + 3$$

   $$\displaystyle U_{n+1} - U_n = 3(n + 1) + 3 - (3n + 3) = 3$$

   $(U_n)$ est arithmétique de raison $3$.

   $\boxed{U_{10} = 30 + 3 = 33}$

   Si $m = -2$ :

   $$\displaystyle U_n = -n + 3$$

   $$\displaystyle U_{n+1} - U_n = -(n + 1) + 3 - (-n + 3) = -1$$

   $(U_n)$ est arithmétique de raison $-1$.

   $\boxed{U_{10} = -10 + 3 = -7}$

4. Pour $m = 3$, on a $U_n = 5n^2 + 4n + 3$ :

   $$\displaystyle U_0 = 3$$

   $$\displaystyle U_1 = 5 + 4 + 3 = 12$$

   $$\displaystyle U_2 = 20 + 8 + 3 = 31$$

   $$\displaystyle U_0 + U_2 = 34 \quad \text{et} \quad 2U_1 = 24$$

   Comme $34 \neq 24$, la suite n'est pas arithmétique.

:::intuition
$U_n = a\,n + b$ est la forme de **toutes** les suites arithmétiques : un terme en $n^2$ est interdit.
:::

:::trap
La question 2 donne seulement les valeurs **possibles** de $m$ ; la question 3 est nécessaire pour vérifier qu'elles conviennent.
:::

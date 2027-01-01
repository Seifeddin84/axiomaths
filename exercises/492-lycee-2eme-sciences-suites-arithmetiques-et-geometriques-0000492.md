---
uid: "0000492"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Nombres triangulaires et somme des cubes"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "nombres-triangulaires", "somme-de-termes", "telescopage"]
provenance: "adapted"
adapted_from: "nombres triangulaires (exercices d'un livre de théorie des nombres, vus sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "nombres-triangulaires"
dressing: "somme des cubes par télescopage"
rung: 3
---

Pour tout entier $n \geq 1$, on pose $t_n = 1 + 2 + \dots + n$, et $t_0 = 0$.

1. En reconnaissant la somme des termes d'une suite arithmétique, montrer que $t_n = \dfrac{n(n+1)}{2}$.

2. La suite $(t_n)$ est-elle arithmétique ? géométrique ?

3. Montrer que, pour tout $n \geq 1$ : $t_n^2 - t_{n-1}^2 = n^3$.

4. En déduire que $1^3 + 2^3 + \dots + n^3 = t_n^2 = \left(\dfrac{n(n+1)}{2}\right)^2$.

5. Calculer $11^3 + 12^3 + \dots + 20^3$.

6. Montrer que, pour tout $n \geq 1$ : $t_n^2 = t_n + t_{n-1}\,t_{n+1}$.

---
## Solution

:::property[Somme des termes d'une suite arithmétique]
$$\boxed{S = (\text{nombre de termes}) \times \dfrac{\text{premier terme} + \text{dernier terme}}{2}}$$
:::

1. $1, 2, \dots, n$ sont les termes d'une suite arithmétique de raison $1$ ; il y en a $n$ :

   $$\displaystyle t_n = n \times \dfrac{1 + n}{2} = \dfrac{n(n+1)}{2}$$

2. $t_1 = 1$, $t_2 = 3$, $t_3 = 6$ : $t_2 - t_1 = 2 \neq t_3 - t_2 = 3$, donc pas arithmétique ; $\dfrac{t_2}{t_1} = 3 \neq \dfrac{t_3}{t_2} = 2$, donc pas géométrique.

3. $t_n - t_{n-1} = n$ et $t_n + t_{n-1} = \dfrac{n(n+1) + (n-1)n}{2} = n^2$. Donc :

   $$\displaystyle t_n^2 - t_{n-1}^2 = (t_n - t_{n-1})(t_n + t_{n-1}) = n \times n^2 = n^3$$

4. On écrit l'égalité de la question 3 pour $k = 1, 2, \dots, n$ et on additionne :

   $$\displaystyle (t_1^2 - t_0^2) + (t_2^2 - t_1^2) + \dots + (t_n^2 - t_{n-1}^2) = 1^3 + 2^3 + \dots + n^3$$

   Les termes intermédiaires s'éliminent (télescopage) : il reste $t_n^2 - t_0^2 = t_n^2$.

   $$\boxed{1^3 + 2^3 + \dots + n^3 = \left(\dfrac{n(n+1)}{2}\right)^2}$$

5. $11^3 + \dots + 20^3 = t_{20}^2 - t_{10}^2 = 210^2 - 55^2 = 44100 - 3025 = \boxed{41075}$.

6. $t_{n-1}\,t_{n+1} = \dfrac{(n-1)n}{2} \times \dfrac{(n+1)(n+2)}{2} = \dfrac{n(n+1)(n-1)(n+2)}{4}$.

   $t_n^2 - t_n = t_n\,(t_n - 1) = \dfrac{n(n+1)}{2} \times \dfrac{n^2 + n - 2}{2} = \dfrac{n(n+1)(n-1)(n+2)}{4}$, car $n^2 + n - 2 = (n-1)(n+2)$.

   Les deux expressions sont égales : $t_n^2 = t_n + t_{n-1}\,t_{n+1}$.

:::intuition
Une différence de deux carrés consécutifs de la suite qui vaut $n^3$ : en additionnant, tout s'élimine sauf le dernier carré.
:::

:::remark[Pour aller plus loin]
Les mêmes nombres, au collège : [exercice n°491](/college/9eme/%D8%A7%D9%84%D8%AC%D8%B0%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%B9%D8%AA%D8%A8%D8%B1%D8%A9-%D9%88%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%AC%D8%A8%D8%B1%D9%8A%D8%A9#ex-0000491) ; une suite d'égalités surprenante : [exercice n°494](/lycee/3eme/mathematiques/suites-reelles#ex-0000494).
:::

Une preuve par une figure : [exercice n°589](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000589).

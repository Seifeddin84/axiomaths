---
uid: "0000468"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 130, Ex. 5.16"
title: "Racines liées par une relation fixe"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "somme-et-produit", "relation-entre-racines"]
provenance: "scan"
idea: "relation-entre-racines"
dressing: "relation fixe utilisée comme filtre"
rung: 3
---

On considère l'équation :

$$(-5m+1)x^2 + (2m-4)x + m = 0$$

1. Trouver l'ensemble des valeurs de $m$ pour que cette équation ait des racines.

2. Trouver une relation indépendante de $m$ entre les racines $x'$ et $x''$ de cette équation.

3. Peut-on trouver $m$ pour que les racines $x'$ et $x''$ vérifient :

   a. $x' + x'' = 10$ et $x'x'' = \dfrac{1}{3}$ ?

   b. $x' + x'' = -4$ et $x'x'' = 4$ ?

   Dans l'affirmative, calculer $x'$ et $x''$.

4. Déterminer $m$ pour que l'on ait $x' + x'' + x'x'' = -5$. Déterminer $x'$ et $x''$ pour la valeur de $m$ trouvée.

---
## Solution

:::property[Signe des racines]
On considère $ax^2 + bx + c = 0$ avec $a \neq 0$ et $\Delta \geq 0$. Ses racines $x'$ et $x''$ vérifient :

$$\boxed{S = x' + x'' = -\dfrac{b}{a}} \qquad \boxed{P = x'x'' = \dfrac{c}{a}}$$

- $P < 0$ : deux racines de **signes contraires** (et alors $\Delta > 0$ automatiquement).
- $P > 0$ et $S > 0$ : deux racines **positives** ; $P > 0$ et $S < 0$ : deux racines **négatives**.
- $P = 0$ : l'une des racines est nulle, l'autre vaut $S$.
:::

1. **Cas $m = \dfrac{1}{5}$.** L'équation devient $-\dfrac{18}{5}x + \dfrac{1}{5} = 0$ : une racine $x = \dfrac{1}{18}$.

   **Cas $m \neq \dfrac{1}{5}$.** Avec $b' = m - 2$ :

   $$\displaystyle \Delta' = (m-2)^2 - m(1 - 5m) = m^2 - 4m + 4 - m + 5m^2 = 6m^2 - 5m + 4$$

   Le discriminant de $6m^2 - 5m + 4$ est $25 - 96 < 0$ : $\Delta' > 0$ pour tout $m$.

   **Conclusion :** l'équation a des racines pour **tout** réel $m$ (deux racines distinctes si $m \neq \dfrac{1}{5}$).

2. Pour $m \neq \dfrac{1}{5}$ :

   $$\displaystyle S = \dfrac{2m-4}{5m-1} \qquad P = -\dfrac{m}{5m-1}$$

   On fait apparaître $5m - 1$ aux numérateurs :

   $$\displaystyle 5S = \dfrac{2(5m-1) - 18}{5m-1} = 2 - \dfrac{18}{5m-1} \qquad 5P = -\dfrac{(5m-1) + 1}{5m-1} = -1 - \dfrac{1}{5m-1}$$

   Donc $5S - 18 \times 5P = 2 + 18 = 20$, et en divisant par $5$ :

   $$\boxed{x' + x'' - 18\,x'x'' = 4}$$

3.
   a. $S = 10$ et $P = \dfrac{1}{3}$ vérifient la relation : $10 - 18 \times \dfrac{1}{3} = 4$. On cherche $m$ :

      $$\displaystyle P = -\dfrac{m}{5m-1} = \dfrac{1}{3} \iff -3m = 5m - 1 \iff m = \dfrac{1}{8}$$

      *Vérification de $S$ :* $\dfrac{2 \times \frac{1}{8} - 4}{\frac{5}{8} - 1} = \dfrac{-15/4}{-3/8} = 10$.

      $x'$ et $x''$ sont les solutions de $X^2 - 10X + \dfrac{1}{3} = 0$, soit $3X^2 - 30X + 1 = 0$ ; $\Delta' = 225 - 3 = 222$ :

      $$\boxed{x' = 5 - \dfrac{\sqrt{222}}{3} \qquad x'' = 5 + \dfrac{\sqrt{222}}{3}}$$

   b. $-4 - 18 \times 4 = -76 \neq 4$ : la relation du 2. n'est pas vérifiée. **Impossible.**

4. On résout le système formé par la condition et la relation du 2. :

   $$\displaystyle \begin{cases} S + P = -5 \\ S - 18P = 4 \end{cases}$$

   En soustrayant : $19P = -9$, donc $P = -\dfrac{9}{19}$ et $S = -5 + \dfrac{9}{19} = -\dfrac{86}{19}$.

   On cherche $m$ :

   $$\displaystyle -\dfrac{m}{5m-1} = -\dfrac{9}{19} \iff 19m = 45m - 9 \iff \boxed{m = \dfrac{9}{26}}$$

   Pour cette valeur, l'équation (multipliée par $-26$) devient $19x^2 + 86x - 9 = 0$ ; $\Delta' = 43^2 + 171 = 2020 = 4 \times 505$ :

   $$\boxed{x' = \dfrac{-43 - 2\sqrt{505}}{19} \qquad x'' = \dfrac{-43 + 2\sqrt{505}}{19}}$$

:::intuition
La relation du 2. est un « filtre » : un couple $(S, P)$ qui ne la vérifie pas ne peut jamais provenir de l'équation, quel que soit $m$.
:::

:::trap
Au 3.a, trouver $m$ avec $P$ seulement et oublier de vérifier $S$.
:::
